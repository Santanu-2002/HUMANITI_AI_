import { API_PATH } from '../constants/assessmentConstants.js';
import { request } from './api.js';

export function assessRecording(file) {
    const body = new FormData();
    body.append('file', file);

    return request(API_PATH, {
        method: 'POST',
        body,
    });
}
