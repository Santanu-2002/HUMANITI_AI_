import { useEffect, useState } from 'react';

import { validateFile } from '../utils/fileValidation.js';

export default function useVideoUpload() {
    const [file, setFile] = useState(null);
    const [error, setError] = useState('');
    const [preview, setPreview] = useState('');
    const [consent, setConsent] = useState(false);

    useEffect(() => {
        if (!file) {
            setPreview('');
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setPreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [file]);

    function selectFile(selectedFile) {
        const validationMessage = selectedFile ? validateFile(selectedFile) : '';

        setError(validationMessage);
        setFile(validationMessage ? null : selectedFile);
        setConsent(false);
    }

    return {
        file,
        error,
        preview,
        consent,
        setConsent,
        selectFile,
        setError,
    };
}
