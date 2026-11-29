import React from 'react';

export default function ConsentCheckbox({ checked, onChange, disabled }) {
    return <label className="consent"><input type="checkbox" checked={checked} disabled={disabled} onChange={event => onChange(event.target.checked)} /><span>I am authorized to process this recording on this server.</span></label>;
}
