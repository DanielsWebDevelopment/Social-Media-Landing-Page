'use strict';

const fs = require('fs');
const path = require('path');

const EXPIRED_SESSIONS_FILE = path.join(__dirname, 'expired-sessions.json');

function loadExpiredSessions() {
    try {
        return new Set(JSON.parse(fs.readFileSync(EXPIRED_SESSIONS_FILE, 'utf8')));
    } catch {
        return new Set();
    }
}

function refresh(sessionId) {
    if (loadExpiredSessions().has(sessionId)) {
        return { status: 401, reason: 'session expired' };
    }
    return { status: 200, sessionId };
}

module.exports = { refresh, loadExpiredSessions, EXPIRED_SESSIONS_FILE };
