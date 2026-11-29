import React from 'react';

export default function Button({ variant = 'primary', type = 'button', children, ...props }) {
    const variantClass = `button--${variant}`;

    return (
        <button
            type={type}
            className={`button ${variantClass}`}
            {...props}
        >
            {children}
        </button>
    );
}
