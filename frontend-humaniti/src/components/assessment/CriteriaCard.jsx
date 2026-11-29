import React from 'react';
import Card from '../common/Card.jsx';
import ProgressBar from '../common/ProgressBar.jsx';
import EvidenceCard from './EvidenceCard.jsx';

export default function CriteriaCard({ criterion }) {
    return <Card><div className="criterion"><h3>{criterion.name}</h3><strong>{criterion.score == null ? 'N/A' : `${criterion.score}%`}</strong></div><p className="muted">Rubric weight: {criterion.weight}%</p><ProgressBar value={criterion.score} label={criterion.name} /><p>{criterion.observation}</p>{criterion.evidence.map((item, index) => <EvidenceCard key={`${item.time}-${index}`} evidence={item} />)}<p className="recommendation">{criterion.recommendation}</p></Card>;
}
