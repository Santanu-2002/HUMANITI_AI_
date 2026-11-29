# Humaniti AI — Classroom Quality Assessment

An AI-assisted web application that evaluates online classroom recordings and produces an evidence-based, provisional teaching-quality assessment.

Built for the Humaniti AI 24-Hour Build Challenge.

The application combines local speech recognition, transcript-based teaching cues and measurable audio/video signals to support human classroom reviewers. It accepts a new recording rather than relying on its filename or a predefined quality label.

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Using the Application](#using-the-application)
- [Assessment Methodology](#assessment-methodology)
- [API Reference](#api-reference)
- [Sample Recording Integration and Validation](#sample-recording-integration-and-validation)
- [Deployment](#deployment)
- [Privacy and Security](#privacy-and-security)
- [Troubleshooting](#troubleshooting)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Development Approach](#development-approach)

---

## Features

- AI-powered classroom quality assessment.
- Drag-and-drop video upload.
- Local video preview and file validation.
- Recording authorization confirmation.
- Local AI transcription using Faster Whisper.
- Voice activity detection and timestamped speech segments.
- Transcript-based teaching quality analysis.
- Introduction and rapport analysis.
- Interactive questioning analysis.
- Supportive communication analysis.
- Conclusion and homework analysis.
- Audio quality measurements.
- Video brightness and sharpness analysis.
- Weighted classroom quality classification.
- Evidence-based observations.
- Actionable improvement recommendations.
- JSON assessment report export.
- Mobile-first responsive interface.
- Reusable React components and custom hooks.
- Centralized CSS with Crimson Red and Magpie Blue gradients.
- Temporary recording processing.
- Optional HTTP Basic authentication.

---

## Technology Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React.js | Component-based user interface |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| CSS3 | Responsive design and styling |
| CSS Custom Properties | Centralized theme management |
| Fetch API | Backend communication |

### Backend

| Technology | Purpose |
| --- | --- |
| Python | Backend and AI processing |
| FastAPI | REST API development |
| Uvicorn | ASGI server |
| Faster Whisper | Local AI speech transcription |
| CTranslate2 | Optimized model inference |
| FFmpeg | Audio extraction |
| PyAV | Audio decoding |
| OpenCV | Video frame analysis |
| NumPy | Numerical and signal processing |
| Python Multipart | Video upload handling |

No database, paid AI API key or Docker installation is required for the baseline local application.

---

## Architecture

```mermaid
flowchart TD
    A[React Dashboard] --> B[Video Upload]
    B --> C[FastAPI Backend]
    C --> D[File Validation]
    D --> E[Temporary Video Storage]
    E --> F[FFmpeg Audio Extraction]
    E --> G[OpenCV Frame Sampling]
    F --> H[Faster Whisper Transcription]
    F --> I[NumPy Audio Metrics]
    H --> J[Assessment Engine]
    I --> J
    G --> J
    J --> K[Weighted Quality Score]
    K --> L[Classification]
    L --> M[Evidence and Recommendations]
    M --> N[Frontend Assessment Report]
```

The backend processes recordings locally on the machine hosting the application.

The speech recognition model weights are downloaded during the first execution if they are not already cached. Recording content is not sent to Hugging Face by this processing pipeline.

---

## Project Structure

```text
classroom-humaniti/
│
├── frontend-humaniti/
│   ├── src/
│   │   ├── components/
│   │   │   ├── assessment/
│   │   │   │   ├── AssessmentReport.jsx
│   │   │   │   ├── AssessmentSummary.jsx
│   │   │   │   ├── CriteriaCard.jsx
│   │   │   │   ├── EvidenceCard.jsx
│   │   │   │   └── TechnicalMetrics.jsx
│   │   │   │
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── ErrorMessage.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   ├── ProgressBar.jsx
│   │   │   │   └── StatusBadge.jsx
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── MainLayout.jsx
│   │   │   │
│   │   │   └── upload/
│   │   │       ├── ConsentCheckbox.jsx
│   │   │       ├── FileDetails.jsx
│   │   │       ├── VideoPreview.jsx
│   │   │       └── VideoUploader.jsx
│   │   │
│   │   ├── constants/
│   │   │   └── assessmentConstants.js
│   │   ├── hooks/
│   │   │   ├── useAssessment.js
│   │   │   └── useVideoUpload.js
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── assessmentService.js
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── utils/
│   │   │   ├── downloadReport.js
│   │   │   ├── fileValidation.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend-humaniti/
│   ├── main.py
│   └── requirements.txt
│
├── docs-humaniti/
│   ├── APPROACH.md
│   └── VALIDATION.md
│
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure the following are installed:

- Git
- Python 3.11 (recommended)
- Node.js 20 or newer
- npm
- FFmpeg
- FFprobe

The application also requires sufficient CPU, RAM and temporary disk space for video processing and local model caching.

Internet access is required for dependency installation and the initial model download.

### Clone the Repository

```bash
git clone https://github.com/Santanu-2002/HUMANITI_AI_.git
```

```bash
cd HUMANITI_AI_
```

### Install FFmpeg

For Windows:

```powershell
winget install --id Gyan.FFmpeg -e
```

Restart the terminal after installation.

Verify the installation:

```bash
ffmpeg -version
```

```bash
ffprobe -version
```

### Backend Setup

Navigate to the backend directory:

```bash
cd backend-humaniti
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\activate
```

For Linux or macOS:

```bash
source .venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Verify dependency compatibility:

```bash
pip check
```

Start the backend server:

```bash
uvicorn main:app --port 8000
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI Swagger documentation:

```text
http://127.0.0.1:8000/docs
```

Health check:

```text
http://127.0.0.1:8000/api/health
```

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend-humaniti
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

The Vite development proxy forwards API requests to the FastAPI backend running on port 8000.

---

## Configuration

| Environment Variable | Default | Description |
| --- | --- | --- |
| WHISPER_MODEL | base | Local speech recognition model |
| HUMANITI_PASSWORD | Unset | Optional assessment API password |

The default speech recognition configuration uses CPU inference with INT8 computation.

A larger Whisper model may provide improved transcription quality but will require more computational resources.

Never commit actual credentials to the repository.

---

## Using the Application

1. Open the classroom assessment dashboard.
2. Upload or drag and drop an authorized classroom recording.
3. Review the local video preview.
4. Confirm authorization to process the recording.
5. Click Analyze Classroom.
6. Allow the backend to process the recording.
7. Review the generated assessment.
8. Examine criterion-level scores and timestamped evidence.
9. Review technical observations and recommendations.
10. Export the JSON assessment report if required.

### Supported Video Formats

- MP4
- MOV
- MKV
- WEBM
- AVI

### Application Limits

| Property | Limit |
| --- | --- |
| Maximum File Size | 1 GB |
| Maximum Video Duration | 2 Hours |
| Concurrent Assessments | One per backend process |
| Processing Mode | Local server-side processing |

Actual deployment limits may vary depending on hosting infrastructure.

Long recordings may require substantial processing time when using CPU-based inference.

Refreshing the browser does not necessarily cancel an active backend assessment.

---

## Assessment Methodology

The assessment engine combines AI-generated speech transcription, transcript-based heuristic analysis and measurable audio/video signals.

The evaluation rubric is inspired by the qualitative classroom feedback provided by the organizer.

The scoring weights and classification thresholds are implementation choices and have not yet been empirically validated.

### Weighted Assessment Criteria

| Criterion | Weight | Assessment Focus |
| --- | --- | --- |
| Introduction and Rapport | 20% | Greetings, introduction and initial interaction |
| Interactive Questioning | 30% | Questions and participation-related cues |
| Supportive Communication | 20% | Encouragement and positive feedback |
| Conclusion and Homework | 20% | Recap, practice and follow-up instructions |
| Frame Visibility | 10% | Frame brightness and sharpness proxies |
| Total | 100% | Overall classroom assessment |

### Speech Analysis

Faster Whisper converts classroom audio into timestamped speech segments.

The transcript is examined for relevant teaching cues, including:

- Greetings and introductions.
- Interactive questions.
- Encouraging phrases.
- Supportive communication.
- Lesson summaries.
- Homework instructions.
- Follow-up activities.

Transcript-based criteria primarily rely on English-language pattern matching.

### Audio Analysis

The audio processing pipeline measures:

- Quiet audio duration.
- Near-clipped audio samples.
- Recording duration.
- Audio quality indicators.

Audio diagnostics are reported separately rather than directly weighted into the overall quality score.

### Video Analysis

OpenCV samples up to 120 frames from the recording.

The sampled frames are analyzed for:

- Frame brightness.
- Dark frame frequency.
- Image sharpness.
- Blur-related indicators.

These measurements describe whole-frame quality and do not specifically identify the teacher's camera.

### Scoring Formula

```text
Overall Score =
Sum of (Criterion Score × Criterion Weight)
/
Sum of Available Criterion Weights
```

Unavailable criteria are excluded from the normalized weighted calculation where applicable.

### Quality Classification

| Score | Classification |
| --- | --- |
| 80 - 100 | Excellent |
| 65 - 79 | Good |
| 45 - 64 | Average |
| 0 - 44 | Poor |
| Not Available | Insufficient Evidence |

The insufficient-evidence state is used when the transcription is non-English or fewer than three speech segments are available.

### Evidence-Based Assessment

Each assessment criterion includes:

- Criterion name.
- Assigned weight.
- Individual score.
- Observations.
- Timestamped transcript evidence.
- Improvement recommendations.

A matched phrase is an observation rather than definitive proof of teacher behavior.

Similarly, missing phrases do not establish that a particular teaching behavior was absent.

Human review is recommended.

---

## API Reference

### Available Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/health | Backend health and FFmpeg availability |
| POST | /api/assess | Classroom recording assessment |
| GET | /docs | Interactive API documentation |

### Health Check

```http
GET /api/health
```

Example response:

```json
{
    "status": "ready",
    "ffmpeg": true
}
```

### Classroom Assessment

```http
POST /api/assess
Content-Type: multipart/form-data
```

Request field:

| Field | Type | Required |
| --- | --- | --- |
| file | Video File | Yes |

The response includes:

- label
- score
- criteria
- audio
- video
- language
- segment_count
- limitations

Criterion objects contain the criterion name, weight, score, observation, timestamped evidence and recommendation.

Scores may be null when sufficient evidence is unavailable.

### Error Handling

The application handles:

- Unsupported file formats.
- Empty recording uploads.
- Oversized files.
- Audio extraction failures.
- Video decoding failures.
- Missing FFmpeg installation.
- AI model processing failures.
- Concurrent assessment requests.
- Backend connectivity errors.

Internal stack traces remain in the backend terminal and are not exposed directly to frontend users.

---

## Frontend Design

The frontend follows a component-based React architecture with a centralized stylesheet.

### Colour Palette

| Colour | Hex Code | Usage |
| --- | --- | --- |
| Crimson Red | #DC143C | Primary accent |
| Deep Crimson | #700B25 | Background gradient |
| Dark Crimson | #390B20 | Background gradient |
| Soft Crimson | #F45B78 | Secondary accent |
| Magpie Blue | #234E70 | Primary interface colour |
| Dark Magpie Blue | #102C46 | Cards and navigation |
| Light Magpie Blue | #467EA8 | Interactive elements |
| Primary Text | #F8FAFC | Main typography |
| Secondary Text | #BFD2E5 | Supporting typography |

### Design Principles

- Mobile-first responsive design.
- Centralized global.css stylesheet.
- Reusable React components.
- Readable multiline JSX.
- Meaningful component responsibilities.
- Custom hooks for application logic.
- Separate API service functions.
- Centralized utility functions.
- Consistent spacing and typography.
- Accessible interactive controls.
- Gradient-based visual styling.

---

## Sample Recording Integration and Validation

The organizer-provided Google Drive recordings are confidential and are not included in this repository.

Direct Google Drive link ingestion is not currently implemented. Recordings are accepted through the video upload interface.

### Integration Process

1. Download authorized sample recordings from the provided Google Drive.
2. Store them in a private directory outside the repository.
3. Organize recordings according to the provided human feedback.
4. Upload recordings individually through the application.
5. Review generated classifications and timestamped evidence.
6. Compare observations against the provided feedback.
7. Identify disagreements and potential rubric improvements.
8. Evaluate the system using held-out recordings.

The Weak category in the organizer's feedback is mapped to Poor for comparison.

### Suggested Validation Strategy

| Category | Calibration | Held-Out Testing |
| --- | --- | --- |
| Excellent | 1 Recording | 1 Recording |
| Good | 1 Recording | 1 Recording |
| Average | 1 Recording | 1 Recording |
| Poor | 1 Recording | 1 Recording |
| Known Quality Issues | Diagnostic Testing | Diagnostic Testing |

This is a proposed validation strategy rather than a completed experiment.

Expected classroom quality labels are not supplied to the assessment engine during processing.

No measured classification accuracy is claimed without completed evaluation.

---

## Deployment

The application can be deployed as a single-origin application, with FastAPI serving the compiled React frontend.

### Build the Frontend

```bash
cd frontend-humaniti
npm install
npm run build
```

The production build is generated inside:

```text
frontend-humaniti/dist/
```

### Start the Backend

Navigate to the backend directory and activate the virtual environment.

```bash
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

The backend serves the built frontend when the frontend-humaniti/dist directory exists.

### Hosting Requirements

- Python runtime.
- FFmpeg and FFprobe.
- Sufficient CPU and RAM.
- Temporary file storage.
- Appropriate upload-size limits.
- Long-running request support.
- HTTPS configuration.
- Restricted reviewer access.
- Organizer-approved recording processing infrastructure.

The optional HUMANITI_PASSWORD protects the assessment endpoint but is not a complete deployment security solution.

A localhost address cannot be used as a public hosted application submission link.

The actual reviewer-facing URL and end-to-end recording assessment must be verified before submission.

---

## Privacy and Security

Classroom recording confidentiality is a core requirement of this project.

- Provided classroom recordings are not included in the repository.
- Recordings are processed temporarily.
- No persistent recording database is used.
- Local model caching stores model artifacts rather than classroom recordings.
- Private transcript excerpts are not intended for public distribution.
- Assessment reports must be handled confidentially.
- Recordings should only be processed on organizer-approved infrastructure.
- Environment variables must not contain publicly committed credentials.
- The authorization checkbox confirms processing intent but does not replace authentication.
- Temporary files are cleaned up during normal completion or handled failures.
- Abrupt process termination may require additional temporary-file cleanup.

### Excluded Files

The repository should exclude:

```gitignore
node_modules/
.venv/
__pycache__/
.env
dist/
*.mp4
*.mov
*.mkv
*.webm
*.avi
*.wav
*.mp3
uploads/
private-data-humaniti/
```

Confidential assessment exports should also remain outside the public repository.

Review staged Git files before committing or pushing.

---

## Troubleshooting

### FFmpeg Not Found

Verify FFmpeg:

```bash
ffmpeg -version
```

Verify Python accessibility:

```bash
python -c "import shutil; print(shutil.which('ffmpeg'))"
```

Restart the terminal after updating the system PATH.

### Faster Whisper Model Loading

Test the model independently:

```bash
python -c "from faster_whisper import WhisperModel; model = WhisperModel('base', device='cpu', compute_type='int8'); print('Model loaded successfully')"
```

The first model execution may require downloading model weights.

Hugging Face cache and symlink warnings do not necessarily indicate processing failure.

### PyAV Compatibility Error

A dependency compatibility issue was encountered during development:

```text
TypeError: open() got an unexpected keyword argument 'metadata_errors'
```

Inspect the installed dependency versions:

```bash
pip show av faster-whisper
```

Install the dependencies specified in requirements.txt:

```bash
pip install -r requirements.txt
```

Verify compatibility:

```bash
pip check
```

### Assessment Already Running

The backend allows one active assessment per process.

Avoid submitting the same recording multiple times.

Refreshing the browser does not necessarily terminate backend processing.

### Port 8000 Already in Use

On Windows:

```powershell
netstat -ano | findstr :8000
```

Verify the active backend process before restarting the application.

If a different backend port is used, update the Vite development proxy accordingly.

### Internal Server Error

Inspect the backend terminal traceback to identify the actual processing error.

Avoid exposing internal error details or confidential information to frontend users.

### Frontend Build Error

```bash
cd frontend-humaniti
npm install
npm run build
```

Review the build output for missing imports or dependency problems.

---

## Limitations

- The application uses AI transcription combined with heuristic scoring rather than a trained classroom-quality classification model.
- Teacher and student speech are not independently identified.
- Speaker diarization is not implemented.
- English-language pattern matching limits multilingual assessment accuracy.
- Individual student participation cannot be reliably determined from keyword counts alone.
- Communication quality and rapport require additional contextual interpretation.
- Whole-frame measurements cannot specifically identify teacher camera quality.
- Branded classroom background detection is not implemented.
- Teacher camera-off events are not independently identified.
- CPU-based transcription can be time-consuming for longer recordings.
- Detailed asynchronous processing progress and cancellation are not implemented.
- Assessment weights require further calibration using organizer-provided recordings.
- Full end-to-end evaluation and hosted deployment must be verified separately.

The application is intended to support human classroom reviewers rather than replace professional judgment.

---

## Future Improvements

- Speaker diarization.
- Teacher and student role identification.
- Multilingual assessment rubrics.
- Context-aware classroom interaction analysis.
- Individual student participation analysis.
- Teacher-specific camera detection.
- Classroom background verification.
- Improved video layout understanding.
- Semantic transcript assessment.
- Asynchronous processing queues.
- Real-time assessment progress.
- Assessment cancellation.
- Improved report visualization.
- Rubric calibration using labeled classroom recordings.
- Privacy-preserving assessment history.
- More comprehensive security and access controls.

---

## Development Approach

The project was developed through an iterative AI-assisted engineering approach.

ChatGPT was used for:

- Requirement analysis.
- Architecture planning.
- Assessment rubric design.
- Implementation assistance.
- Dependency troubleshooting.
- Backend debugging.
- Documentation preparation.

OpenAI Codex was used for:

- Local source code inspection.
- Frontend component refactoring.
- JSX readability improvements.
- JavaScript formatting.
- CSS consolidation.
- Mobile-first design improvements.

During development, FFmpeg accessibility and independent Faster Whisper model loading were verified.

A compatibility issue between Faster Whisper and PyAV was identified through backend traceback analysis and addressed through dependency configuration.

The assessment methodology prioritizes explainable observations, recording confidentiality and practical implementation within the challenge constraints.

Full recording assessment, classification accuracy and hosted deployment require separate verification before claiming successful validation.

---

## Author

**Santanu Kumar Nayak**

GitHub: [Santanu-2002](https://github.com/Santanu-2002)

---

## Project Information

- Challenge: Humaniti AI 24-Hour Build Challenge
- Project: AI-Powered Classroom Quality Assessment
- Application Type: Full Stack AI-Assisted Web Application
- Frontend: React.js
- Backend: Python and FastAPI
- Processing Approach: Local AI Transcription and Multimedia Analysis

---

**Humaniti AI — Classroom Quality Assessment**

Built as an evidence-based classroom assessment prototype.

Human review recommended.
