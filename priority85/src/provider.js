export function normalizeProvider(configuration) {
    const endpoint = configuration.endpoint.trim();

    if (!endpoint.startsWith('https://')) {
        throw new Error('An HTTPS endpoint is required.');
    }

    return { endpoint };
}
