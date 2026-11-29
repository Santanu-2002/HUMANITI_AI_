import { MAX_FILE_BYTES, VIDEO_EXTENSIONS } from '../constants/assessmentConstants.js';

export function validateFile(file) {
    if (!file) {
        return 'Choose a recording.';
    }

    const extension = file.name.split('.').pop().toLowerCase();

    if (!VIDEO_EXTENSIONS.includes(extension)) {
        return 'Select a supported video format.';
    }

    if (!file.size) {
        return 'The recording is empty.';
    }

    if (file.size > MAX_FILE_BYTES) {
        return 'The recording exceeds 1 GB.';
    }

    return '';
}
