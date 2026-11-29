import React from 'react';

export default function ConsentCheckbox({ checked, onChange, disabled }) {
    function handleChange(event) {
        onChange(event.currentTarget.checked);
    }

    return (
        <label className="consent">
            <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={handleChange}
            />
            <span>I am authorized to process this recording on this server.</span>
        </label>
    );
}
