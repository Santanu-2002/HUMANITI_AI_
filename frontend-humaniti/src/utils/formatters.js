export function formatSize(bytes) {
    return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

export function formatDuration(seconds) {
    if (!Number.isFinite(seconds)) return 'Unavailable';
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m ${Math.floor(seconds % 60)}s`;
}

export function formatPercent(value, digits = 0) {
    return Number.isFinite(value) ? `${(value * 100).toFixed(digits)}%` : 'Unavailable';
}
