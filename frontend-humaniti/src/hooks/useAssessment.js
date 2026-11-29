import { useRef, useState } from 'react';
import { assessRecording } from '../services/assessmentService.js';

export default function useAssessment() {
    const [busy, setBusy] = useState(false);
    const [report, setReport] = useState(null);
    const [error, setError] = useState('');
    const active = useRef(false);

    function reset() { setReport(null); setError(''); }

    async function run(file) {
        if (!file || active.current) return;
        active.current = true;
        setBusy(true);
        reset();
        try { setReport(await assessRecording(file)); }
        catch (err) { setError(err.message || 'Assessment failed.'); }
        finally { active.current = false; setBusy(false); }
    }

    return { busy, report, error, run, reset };
}
