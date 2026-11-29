import React from 'react';

export default function Loader() {
    return (
        <div
            className="loading"
            role="status"
        >
            <span
                className="spinner"
                aria-hidden="true"
            />
            <span>Analyzing recording. Long recordings may take several minutes.</span>
        </div>
    );
}
