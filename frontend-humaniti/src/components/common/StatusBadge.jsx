import React from 'react';

export default function StatusBadge({ label }) {
    return <span className={`status ${['Poor', 'Insufficient evidence'].includes(label) ? 'status--review' : ''}`}>{label}</span>;
}
