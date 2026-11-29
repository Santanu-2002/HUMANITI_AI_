import { useRef, useState } from 'react';

import { assessRecording } from '../services/assessmentService.js';

export default function useAssessment() {
    const [busy, setBusy] = useState(false);
    const [report, setReport] = useState(null);
    const [error, setError] = useState('');
    const requestInProgress = useRef(false);

    function reset() {
        setReport(null);
        setError('');
    }

    async function run(file) {
        if (!file || requestInProgress.current) {
            return;
        }

        requestInProgress.current = true;
        setBusy(true);
        reset();

        try {
            setReport(await assessRecording(file));
        } catch (requestError) {
            setError(requestError.message || 'Assessment failed.');
        } finally {
            requestInProgress.current = false;
            setBusy(false);
        }
    }

    return {
        busy,
        report,
        error,
        run,
        reset,
    };
}
