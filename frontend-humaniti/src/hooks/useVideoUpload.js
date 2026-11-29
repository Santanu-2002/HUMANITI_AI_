import { useEffect, useState } from 'react';
import { validateFile } from '../utils/fileValidation.js';

export default function useVideoUpload() {
    const [file, setFile] = useState(null);
    const [error, setError] = useState('');
    const [preview, setPreview] = useState('');
    const [consent, setConsent] = useState(false);

    useEffect(() => {
        if (!file) { setPreview(''); return; }
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    function selectFile(next) {
        const message = next ? validateFile(next) : '';
        setError(message);
        setFile(message ? null : next);
        setConsent(false);
    }

    return { file, error, preview, consent, setConsent, selectFile, setError };
}
