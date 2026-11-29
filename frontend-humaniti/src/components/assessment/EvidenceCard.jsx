import React from 'react';

export default function EvidenceCard({ evidence }) {
    return (
        <blockquote>
            <strong>{evidence.time}</strong> {evidence.text}
        </blockquote>
    );
}
