import React from 'react';

import { formatSize } from '../../utils/formatters.js';

export default function FileDetails({ file }) {
    if (!file) {
        return null;
    }

    return (
        <div className="file-details">
            <strong>{file.name}</strong>
            <span>{formatSize(file.size)}</span>
        </div>
    );
}
