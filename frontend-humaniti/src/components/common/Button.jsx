import React from 'react';

export default function Button({ variant = 'primary', type = 'button', children, ...props }) {
    return <button type={type} className={`button button--${variant}`} {...props}>{children}</button>;
}
