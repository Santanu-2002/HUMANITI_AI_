import React from 'react';

export default function StatusBadge({ label }) {
    const needsReview = ['Poor', 'Insufficient evidence'].includes(label);
    const className = needsReview ? 'status status--review' : 'status';

    return (
        <span className={className}>{label}</span>
    );
}
