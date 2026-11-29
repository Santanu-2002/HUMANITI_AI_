export async function request(path, options) {
    const response = await fetch(path, options);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const message = typeof data?.detail === 'string'
            ? data.detail
            : `Request failed (${response.status}).`;

        throw new Error(message);
    }

    if (!data) {
        throw new Error('The server returned an invalid response.');
    }

    return data;
}
