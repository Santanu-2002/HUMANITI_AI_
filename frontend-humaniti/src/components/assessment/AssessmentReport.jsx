import React from 'react';
import Card from '../common/Card.jsx';
import CriteriaCard from './CriteriaCard.jsx';
import TechnicalMetrics from './TechnicalMetrics.jsx';

export default function AssessmentReport({ report }) {
    if (!report) return null;
    return <section className="report" aria-label="Assessment report"><h2>Assessment breakdown</h2><div className="criteria">{report.criteria.map(criterion => <CriteriaCard key={criterion.name} criterion={criterion} />)}</div><TechnicalMetrics audio={report.audio} video={report.video} /><Card><h2>Limitations</h2><ul>{report.limitations.map(item => <li key={item}>{item}</li>)}</ul></Card></section>;
}
