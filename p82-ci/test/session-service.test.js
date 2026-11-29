'use strict';

const path = require('path');
const { run } = require('./harness');
const { refresh } = require('../src/session-service');

const source = path.join(__dirname, '..', 'src', 'session-service.js');

run('session-service', __filename, [
    {
        name: 'refresh rejects expired session',
        source,
        sourceLine: 'function refresh',
        run: () => {
            const status = refresh('expired-session-1').status;
            return { pass: status === 401, expected: 'status 401', received: `status ${status}` };
        }
    },
    {
        name: 'refresh accepts active session',
        source,
        sourceLine: 'function refresh',
        run: () => {
            const status = refresh('active-session-1').status;
            return { pass: status === 200, expected: 'status 200', received: `status ${status}` };
        }
    }
]);
