import React, { useRef } from 'react';

import { ACCEPTED_VIDEO } from '../../constants/assessmentConstants.js';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import ErrorMessage from '../common/ErrorMessage.jsx';
import Loader from '../common/Loader.jsx';
import ConsentCheckbox from './ConsentCheckbox.jsx';
import FileDetails from './FileDetails.jsx';
import VideoPreview from './VideoPreview.jsx';

export default function VideoUploader({ upload, assessment, onSelect }) {
    const inputRef = useRef(null);

    const { file, preview, error, consent, setConsent, setError } = upload;
    const { busy, run } = assessment;
    const canSubmit = Boolean(file && consent && !error && !busy);

    function handleSubmit(event) {
        event.preventDefault();

        if (canSubmit) {
            run(file);
        }
    }

    function handleDragOver(event) {
        event.preventDefault();
    }

    function handleDrop(event) {
        event.preventDefault();

        if (!busy) {
            inputRef.current.value = '';
            onSelect(event.dataTransfer.files[0] || null);
        }
    }

    function handleFileChange(event) {
        onSelect(event.currentTarget.files[0] || null);
    }

    function handleRemoveRecording() {
        inputRef.current.value = '';
        onSelect(null);
    }

    return (
        <Card>
            <h2>New assessment</h2>
            <p>Upload an authorized classroom recording.</p>
            <form onSubmit={handleSubmit}>
                <label
                    className="upload"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <strong>Choose or drop a recording</strong>
                    <input
                        ref={inputRef}
                        type="file"
                        accept={ACCEPTED_VIDEO}
                        disabled={busy}
                        onChange={handleFileChange}
                    />
                    <small>MP4, MOV, MKV, WEBM, AVI · Up to 1 GB · 2 hours</small>
                </label>
                <FileDetails file={file} />
                <VideoPreview
                    key={preview}
                    src={preview}
                    onDuration={setError}
                />

                {file && (
                    <Button
                        variant="secondary"
                        disabled={busy}
                        onClick={handleRemoveRecording}
                    >
                        Remove recording
                    </Button>
                )}

                <ConsentCheckbox
                    checked={consent}
                    onChange={setConsent}
                    disabled={busy}
                />
                <ErrorMessage message={error} />
                <Button
                    type="submit"
                    disabled={!canSubmit}
                >
                    {busy ? 'Analyzing recording…' : 'Analyze classroom'}
                </Button>
            </form>

            {busy && <Loader />}

            <ErrorMessage message={assessment.error} />
            <p className="note">
                Recordings are processed temporarily. Reports may contain confidential transcript excerpts.
            </p>
        </Card>
    );
}
