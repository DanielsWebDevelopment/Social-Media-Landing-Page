'use strict';

const path = require('path');
const { run } = require('./harness');
const { canAccess } = require('../src/auth-guard');

const source = path.join(__dirname, '..', 'src', 'auth-guard.js');
const access = granted => (granted ? 'granted' : 'denied');

run('authorization', __filename, [
    {
        name: 'admin can write settings',
        source,
        sourceLine: 'function canAccess',
        run: () => {
            const granted = canAccess({ role: 'admin' }, 'settings:write');
            return { pass: granted, expected: 'granted', received: access(granted) };
        }
    },
    {
        name: 'viewer cannot write settings',
        source,
        sourceLine: 'function canAccess',
        run: () => {
            const granted = canAccess({ role: 'viewer' }, 'settings:write');
            return { pass: !granted, expected: 'denied', received: access(granted) };
        }
    },
    {
        name: 'unknown role is denied',
        source,
        sourceLine: 'function canAccess',
        run: () => {
            const granted = canAccess({ role: 'guest' }, 'reports:read');
            return { pass: !granted, expected: 'denied', received: access(granted) };
        }
    },
    {
        name: 'auditor can read the settings audit log',
        source,
        sourceLine: 'function canAccess',
        run: () => {
            const granted = canAccess({ role: 'auditor' }, 'settings:audit');
            return { pass: granted, expected: 'granted', received: access(granted) };
        }
    }
]);
