import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeProvider } from '../src/provider.js';

test('normalizes an HTTPS endpoint', () => {
    assert.deepEqual(normalizeProvider({ endpoint: ' https://example.test/api ' }), { endpoint: 'https://example.test/api' });
});

test('rejects an invalid endpoint with the documented error', () => {
    assert.throws(() => normalizeProvider({ endpoint: 'http://example.test' }), { message: 'An HTTPS endpoint is required.' });
});
