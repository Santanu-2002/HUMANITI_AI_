import { request } from './api.js';
import { API_PATH } from '../constants/assessmentConstants.js';

export function assessRecording(file) {
    const body = new FormData();
    body.append('file', file);
    return request(API_PATH, { method: 'POST', body });
}
