export const MAX_FILE_BYTES = 1024 ** 3;
export const MAX_DURATION = 7200;

export const VIDEO_EXTENSIONS = [
    'mp4',
    'mov',
    'mkv',
    'webm',
    'avi',
];

export const ACCEPTED_VIDEO = VIDEO_EXTENSIONS
    .map((extension) => `.${extension}`)
    .join(',');

export const API_PATH = '/api/assess';
