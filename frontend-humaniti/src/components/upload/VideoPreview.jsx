import React from 'react';
import { MAX_DURATION } from '../../constants/assessmentConstants.js';

export default function VideoPreview({ src, onDuration }) {
    if (!src) return null;
    return <video className="video-preview" controls preload="metadata" src={src} onLoadedMetadata={event => onDuration(Number.isFinite(event.currentTarget.duration) && event.currentTarget.duration > MAX_DURATION ? 'Maximum recording length is two hours.' : '')} />;
}
