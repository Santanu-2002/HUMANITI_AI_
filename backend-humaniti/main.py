import traceback
import os
import re
import shutil
import tempfile
import subprocess
import threading
import wave
from pathlib import Path
import cv2
import numpy as np
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from fastapi.staticfiles import StaticFiles
from faster_whisper import WhisperModel
import secrets

app = FastAPI(title='Humaniti Classroom Assessment')
security = HTTPBasic(auto_error=False)
lock = threading.Lock()
model = None
MAX_BYTES = 1024 * 1024 * 1024

def authorize(credentials: HTTPBasicCredentials = Depends(security)):
    password = os.getenv('HUMANITI_PASSWORD')
    if password and (not credentials or not secrets.compare_digest(credentials.password, password)):
        raise HTTPException(401, 'Authentication required', headers={'WWW-Authenticate':'Basic'})

def transcribe(audio):
    global model
    if model is None:
        model = WhisperModel(os.getenv('WHISPER_MODEL', 'base'), device='cpu', compute_type='int8')
    segments, info = model.transcribe(str(audio), vad_filter=True)
    return [{'start':round(s.start,1),'end':round(s.end,1),'text':s.text.strip()} for s in segments if s.text.strip()], info.language

def timestamp(seconds):
    return f'{int(seconds)//60:02d}:{int(seconds)%60:02d}'

def video_metrics(path):
    cap = cv2.VideoCapture(str(path))
    fps = cap.get(cv2.CAP_PROP_FPS)
    frames = cap.get(cv2.CAP_PROP_FRAME_COUNT)
    duration = frames/fps if fps > 0 else 0
    brightness, sharpness = [], []
    try:
        for second in np.linspace(0, max(0,duration-1), min(120,max(1,int(duration/5)))):
            cap.set(cv2.CAP_PROP_POS_MSEC, float(second)*1000)
            ok, frame = cap.read()
            if ok:
                gray = cv2.cvtColor(cv2.resize(frame,(320,180)),cv2.COLOR_BGR2GRAY)
                brightness.append(float(gray.mean()))
                sharpness.append(float(cv2.Laplacian(gray,cv2.CV_64F).var()))
    finally:
        cap.release()
    return {'duration':round(duration,1),'samples':len(brightness),'dark_fraction':round(float(np.mean(np.array(brightness)<45)),2) if brightness else None,'blur_fraction':round(float(np.mean(np.array(sharpness)<35)),2) if sharpness else None}

def audio_metrics(path):
    with wave.open(str(path),'rb') as f:
        rate=f.getframerate(); data=np.frombuffer(f.readframes(f.getnframes()),dtype=np.int16).astype(np.float32)/32768
    chunks=[data[i:i+rate] for i in range(0,len(data),rate) if len(data[i:i+rate])]
    rms=np.array([np.sqrt(np.mean(x*x)) for x in chunks])
    return {'duration':round(len(data)/rate,1),'quiet_fraction':round(float(np.mean(rms<0.008)),2) if len(rms) else 1,'clipping_fraction':round(float(np.mean(np.abs(data)>0.98)),4) if len(data) else 0}

def assess(segments, video, audio, language):
    duration=audio['duration']; rows=[]
    def criterion(name,weight,patterns,subset,target,advice):
        matches=[s for s in subset if re.search(patterns,s['text'],re.I)]
        score=min(100,round(100*len(matches)/target)) if language=='en' else None
        rows.append({'name':name,'weight':weight,'score':score,'observation':f'{len(matches)} matching transcript segments; these are language cues, not verified teaching behaviours.' if score is not None else 'English rubric unavailable for this language.','evidence':[{'time':timestamp(s['start']),'text':s['text']} for s in matches[:4]],'recommendation':advice})
    opening=[s for s in segments if s['start']<=min(300,duration*.2)]
    ending=[s for s in segments if s['end']>=duration*.8]
    criterion('Introduction and rapport',20,r'\b(hello|welcome|good morning|good evening|how are you|introduce yourself|how was your)\b',opening,2,'Open with a warm greeting and invite introductions.')
    criterion('Interactive questioning',30,r'\?|\b(what do you|can you|tell me|who can|your turn|what is|why do|how do|any questions)\b',segments,max(2,min(12,round(duration/180))),'Invite individual answers and allow time to respond.')
    criterion('Supportive communication',20,r'\b(well done|great job|good job|excellent|thank you|try again|that is correct|very good)\b',segments,max(2,min(8,round(duration/300))),'Use specific encouragement and supportive corrections.')
    criterion('Conclusion and homework',20,r'\b(homework|assignment|practice|next class|today we learned|recap|see you|summary|revise)\b',ending,2,'Summarize learning and provide a clear follow-up task.')
    quality=round(100*(1-.5*video['dark_fraction']-.5*video['blur_fraction'])) if video['samples'] else None
    rows.append({'name':'Frame visibility', 'weight':10,'score':quality,'observation':f"Sampled {video['samples']} whole frames; dark fraction {video['dark_fraction']}, blur proxy {video['blur_fraction']}. Not a teacher-camera measurement.",'evidence':[],'recommendation':'Check lighting, camera and readable shared content.'})
    valid=[r for r in rows if r['score'] is not None]; score=round(sum(r['score']*r['weight'] for r in valid)/sum(r['weight'] for r in valid)) if valid else 0
    usable=language=='en' and len(segments)>=3
    label=('Excellent' if score>=80 else 'Good' if score>=65 else 'Average' if score>=45 else 'Poor') if usable else 'Insufficient evidence'
    return {'label':label,'score':score if usable else None,'criteria':rows,'audio':audio,'video':video,'language':language,'segment_count':len(segments),'limitations':['Uncalibrated heuristic rubric with local AI speech recognition.','No speaker identification, individual participation verification, emotion inference or branded-background verification.','Missing transcript cues do not prove a behaviour was absent. Whole-frame metrics may reflect slides or layout.','Review evidence before relying on classification.']}

@app.post('/api/assess',dependencies=[Depends(authorize)])
def analyze(file: UploadFile=File(...)):
    if Path(file.filename or '').suffix.lower() not in {'.mp4','.mov','.mkv','.webm','.avi'}:
        raise HTTPException(400,'Select a supported video file.')
    if not lock.acquire(blocking=False):
        raise HTTPException(503,'An assessment is already running.')
    try:
        with tempfile.TemporaryDirectory(prefix='humaniti-') as folder:
            path=Path(folder)/('recording'+Path(file.filename).suffix.lower()); audio=Path(folder)/'audio.wav'
            size=0
            with path.open('wb') as out:
                while chunk:=file.file.read(1024*1024):
                    size+=len(chunk)
                    if size>MAX_BYTES: raise HTTPException(413,'File exceeds 1 GB.')
                    out.write(chunk)
            if not size: raise HTTPException(400,'Empty recording.')
            if not shutil.which('ffmpeg'): raise HTTPException(503,'FFmpeg is not installed.')
            result=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',str(path),'-t','7200','-vn','-ac','1','-ar','16000','-c:a','pcm_s16le',str(audio)],capture_output=True,timeout=600)
            if result.returncode: raise HTTPException(422,'Could not decode recording audio.')
            video=video_metrics(path)
            if not video['samples']: raise HTTPException(422,'Could not decode video frames.')
            if video['duration']>7200: raise HTTPException(400,'Maximum recording length is two hours.')
            metrics=audio_metrics(audio); segments,language=transcribe(audio)
            return assess(segments,video,metrics,language)
    
    except HTTPException:
        raise
    except Exception as error:
        traceback.print_exc()
        print(f"Assessment error: {error}", flush=True)
        raise HTTPException(
            status_code=500,
            detail="Processing failed. Check FFmpeg, model availability and system resources."
        )
    finally:
        try:
            file.file.close()
        finally:
            lock.release()

@app.get('/api/health')
def health(): return {'status':'ready','ffmpeg':bool(shutil.which('ffmpeg'))}

dist=Path(__file__).resolve().parent.parent/'frontend-humaniti'/'dist'
if dist.exists(): app.mount('/',StaticFiles(directory=dist,html=True),name='frontend')
