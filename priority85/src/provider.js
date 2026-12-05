export function normalizeProvider(configuration) {
    if (!configuration.endpoint.startsWith('https://')) {
        throw new Error('An HTTPS endpoint is required.');
    }

    return { endpoint: configuration.endpoint.trim() };
}
