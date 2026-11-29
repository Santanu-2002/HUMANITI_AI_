import React, { useRef } from 'react';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';
import ErrorMessage from '../common/ErrorMessage.jsx';
import Loader from '../common/Loader.jsx';
import FileDetails from './FileDetails.jsx';
import VideoPreview from './VideoPreview.jsx';
import ConsentCheckbox from './ConsentCheckbox.jsx';
import { ACCEPTED_VIDEO } from '../../constants/assessmentConstants.js';

export default function VideoUploader({ upload, assessment, onSelect }) {
    const inputRef = useRef(null);
    const { file, preview, error, consent, setConsent, setError } = upload;
    const { busy, run } = assessment;

    function submit(event) {
        event.preventDefault();
        if (file && consent && !error && !busy) run(file);
    }

    return (
        <Card>
            <h2>New assessment</h2>
            <p>Upload an authorized classroom recording.</p>
            <form onSubmit={submit}>
                <label className="upload" onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); if (!busy) { inputRef.current.value = ''; onSelect(event.dataTransfer.files[0] || null); } }}>
                    <strong>Choose or drop a recording</strong>
                    <input ref={inputRef} type="file" accept={ACCEPTED_VIDEO} disabled={busy} onChange={event => onSelect(event.target.files[0] || null)} />
                    <small>MP4, MOV, MKV, WEBM, AVI · Up to 1 GB · 2 hours</small>
                </label>
                <FileDetails file={file} />
                <VideoPreview key={preview} src={preview} onDuration={setError} />
                {file && <Button variant="secondary" disabled={busy} onClick={() => { inputRef.current.value = ''; onSelect(null); }}>Remove recording</Button>}
                <ConsentCheckbox checked={consent} onChange={setConsent} disabled={busy} />
                <ErrorMessage message={error} />
                <Button type="submit" disabled={!file || !consent || !!error || busy}>{busy ? 'Analyzing recording…' : 'Analyze classroom'}</Button>
            </form>
            {busy && <Loader />}
            <ErrorMessage message={assessment.error} />
            <p className="note">Recordings are processed temporarily. Reports may contain confidential transcript excerpts.</p>
        </Card>
    );
}
