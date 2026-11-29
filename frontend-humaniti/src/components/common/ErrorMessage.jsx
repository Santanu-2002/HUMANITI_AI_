import React from 'react';

export default function ErrorMessage({ message }) {
    return message ? <p className="error" role="alert">{message}</p> : null;
}
