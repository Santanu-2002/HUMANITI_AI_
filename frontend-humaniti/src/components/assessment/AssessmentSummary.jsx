import React from 'react';

import { downloadReport } from '../../utils/downloadReport.js';
import { formatDuration } from '../../utils/formatters.js';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import StatusBadge from '../common/StatusBadge.jsx';

export default function AssessmentSummary({ report, busy }) {
    function handleExportReport() {
        downloadReport(report);
    }

    return (
        <Card>
            <h2>Assessment overview</h2>
            {report ? (
                <>
                    <p className="eyebrow">PROVISIONAL QUALITY RATING</p>
                    <div className="result">
                        <StatusBadge label={report.label} />
                        <strong>{report.score == null ? '—' : `${report.score}/100`}</strong>
                    </div>
                    <p>
                        {report.segment_count} speech segments · {report.language} · {formatDuration(report.audio.duration)}
                    </p>
                    <Button
                        variant="secondary"
                        onClick={handleExportReport}
                    >
                        Export private JSON report
                    </Button>
                </>
            ) : (
                <div className="empty">
                    <span aria-hidden="true">◎</span>
                    <h3>{busy ? 'Assessment in progress' : 'Ready for your first review'}</h3>
                    <p>Your quality rating, evidence and recommendations will appear here.</p>
                </div>
            )}
        </Card>
    );
}
