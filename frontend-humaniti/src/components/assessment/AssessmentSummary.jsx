import React from 'react';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';
import StatusBadge from '../common/StatusBadge.jsx';
import { downloadReport } from '../../utils/downloadReport.js';
import { formatDuration } from '../../utils/formatters.js';

export default function AssessmentSummary({ report, busy }) {
    return <Card><h2>Assessment overview</h2>{!report ? <div className="empty"><span aria-hidden="true">◎</span><h3>{busy ? 'Assessment in progress' : 'Ready for your first review'}</h3><p>Your quality rating, evidence and recommendations will appear here.</p></div> : <><p className="eyebrow">PROVISIONAL QUALITY RATING</p><div className="result"><StatusBadge label={report.label} /><strong>{report.score == null ? '—' : `${report.score}/100`}</strong></div><p>{report.segment_count} speech segments · {report.language} · {formatDuration(report.audio.duration)}</p><Button variant="secondary" onClick={() => downloadReport(report)}>Export private JSON report</Button></>}</Card>;
}
