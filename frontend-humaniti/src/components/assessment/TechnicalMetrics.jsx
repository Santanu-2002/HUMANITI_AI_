import React from 'react';

import { formatPercent } from '../../utils/formatters.js';
import Card from '../common/Card.jsx';

export default function TechnicalMetrics({ audio, video }) {
    const metrics = [
        ['Quiet audio', formatPercent(audio.quiet_fraction)],
        ['Clipped samples', formatPercent(audio.clipping_fraction, 2)],
        ['Sampled frames', video.samples],
        ['Dark frames', formatPercent(video.dark_fraction)],
        ['Blur proxy', formatPercent(video.blur_fraction)],
    ];

    return (
        <Card>
            <h2>Technical signals</h2>
            <dl className="metrics">
                {metrics.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
            <p>Whole-frame metrics do not identify the teacher camera.</p>
        </Card>
    );
}
