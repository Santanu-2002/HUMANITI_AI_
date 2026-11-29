export function formatSize(bytes) {
    const megabytes = bytes / 1024 ** 2;

    return `${megabytes.toFixed(1)} MB`;
}

export function formatDuration(seconds) {
    if (!Number.isFinite(seconds)) {
        return 'Unavailable';
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}m ${remainingSeconds}s`;
}

export function formatPercent(value, digits = 0) {
    if (!Number.isFinite(value)) {
        return 'Unavailable';
    }

    return `${(value * 100).toFixed(digits)}%`;
}
