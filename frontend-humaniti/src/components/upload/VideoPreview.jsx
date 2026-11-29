import React from 'react';

import { MAX_DURATION } from '../../constants/assessmentConstants.js';

export default function VideoPreview({ src, onDuration }) {
    if (!src) {
        return null;
    }

    function handleLoadedMetadata(event) {
        const { duration } = event.currentTarget;
        const exceedsLimit = Number.isFinite(duration) && duration > MAX_DURATION;

        onDuration(exceedsLimit ? 'Maximum recording length is two hours.' : '');
    }

    return (
        <video
            className="video-preview"
            controls
            playsInline
            preload="metadata"
            src={src}
            onLoadedMetadata={handleLoadedMetadata}
        />
    );
}
