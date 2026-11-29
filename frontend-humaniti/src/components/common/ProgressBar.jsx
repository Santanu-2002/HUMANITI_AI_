import React from 'react';

export default function ProgressBar({ value, label }) {
    if (value == null) {
        return (
            <p className="muted">Score unavailable</p>
        );
    }

    return (
        <progress
            aria-label={label}
            value={value}
            max={100}
        />
    );
}
