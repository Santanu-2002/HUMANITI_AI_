import React from 'react';

import Card from '../common/Card.jsx';
import CriteriaCard from './CriteriaCard.jsx';
import TechnicalMetrics from './TechnicalMetrics.jsx';

export default function AssessmentReport({ report }) {
    if (!report) {
        return null;
    }

    return (
        <section
            className="report"
            aria-labelledby="assessment-breakdown"
        >
            <h2 id="assessment-breakdown">Assessment breakdown</h2>
            <div className="criteria">
                {report.criteria.map((criterion) => (
                    <CriteriaCard
                        key={criterion.name}
                        criterion={criterion}
                    />
                ))}
            </div>
            <TechnicalMetrics
                audio={report.audio}
                video={report.video}
            />
            <Card>
                <h2>Limitations</h2>
                <ul>
                    {report.limitations.map((limitation) => (
                        <li key={limitation}>{limitation}</li>
                    ))}
                </ul>
            </Card>
        </section>
    );
}
