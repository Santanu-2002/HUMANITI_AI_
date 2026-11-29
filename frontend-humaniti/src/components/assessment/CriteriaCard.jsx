import React from 'react';

import Card from '../common/Card.jsx';
import ProgressBar from '../common/ProgressBar.jsx';
import EvidenceCard from './EvidenceCard.jsx';

export default function CriteriaCard({ criterion }) {
    const { name, score, weight, observation, evidence, recommendation } = criterion;

    return (
        <Card>
            <div className="criterion">
                <h3>{name}</h3>
                <strong>{score == null ? 'N/A' : `${score}%`}</strong>
            </div>
            <p className="muted">Rubric weight: {weight}%</p>
            <ProgressBar
                value={score}
                label={name}
            />
            <p>{observation}</p>
            {evidence.map((item, index) => (
                <EvidenceCard
                    key={`${item.time}-${index}`}
                    evidence={item}
                />
            ))}
            <p className="recommendation">{recommendation}</p>
        </Card>
    );
}
