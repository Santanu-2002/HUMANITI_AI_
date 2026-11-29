import React from 'react';
import useVideoUpload from '../hooks/useVideoUpload.js';
import useAssessment from '../hooks/useAssessment.js';
import VideoUploader from '../components/upload/VideoUploader.jsx';
import AssessmentSummary from '../components/assessment/AssessmentSummary.jsx';
import AssessmentReport from '../components/assessment/AssessmentReport.jsx';

export default function Dashboard() {
    const upload = useVideoUpload();
    const assessment = useAssessment();

    function selectFile(file) {
        upload.selectFile(file);
        assessment.reset();
    }

    return <><section className="intro"><p className="eyebrow">TEACHING QUALITY / ASSESSMENT</p><h1>Better classes begin with better insights.</h1><p>Review classroom recordings with evidence-led analysis of teaching cues, interaction and technical quality.</p></section><div className="layout"><VideoUploader upload={upload} assessment={assessment} onSelect={selectFile} /><AssessmentSummary report={assessment.report} busy={assessment.busy} /></div><AssessmentReport report={assessment.report} /></>;
}
