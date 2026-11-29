import React from 'react';

export default function ProgressBar({ value, label }) {
    return value == null ? <p className="muted">Score unavailable</p> : <progress aria-label={label} value={value} max={100} />;
}
