import React from 'react';

import AssessmentReport from '../components/assessment/AssessmentReport.jsx';
import AssessmentSummary from '../components/assessment/AssessmentSummary.jsx';
import VideoUploader from '../components/upload/VideoUploader.jsx';
import useAssessment from '../hooks/useAssessment.js';
import useVideoUpload from '../hooks/useVideoUpload.js';

export default function Dashboard() {
    const upload = useVideoUpload();
    const assessment = useAssessment();

    function handleSelectFile(file) {
        upload.selectFile(file);
        assessment.reset();
    }

    return (
        <>
            <section className="intro">
                <p className="eyebrow">TEACHING QUALITY / ASSESSMENT</p>
                <h1>Better classes begin with better insights.</h1>
                <p>
                    Review classroom recordings with evidence-led analysis of teaching cues,
                    interaction and technical quality.
                </p>
            </section>
            <div className="layout">
                <VideoUploader
                    upload={upload}
                    assessment={assessment}
                    onSelect={handleSelectFile}
                />
                <AssessmentSummary
                    report={assessment.report}
                    busy={assessment.busy}
                />
            </div>
            <AssessmentReport report={assessment.report} />
        </>
    );
}
