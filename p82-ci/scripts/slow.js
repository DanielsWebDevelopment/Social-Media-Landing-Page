'use strict';

const fs = require('fs');
const path = require('path');

const { seconds } = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'integration', 'duration.json'), 'utf8'));
const total = Math.max(0, Math.min(600, Number(seconds) || 0));
console.log(`slow integration: ${total}s`);
let elapsed = 0;
const timer = setInterval(() => {
    elapsed += 30;
    if (elapsed >= total) {
        clearInterval(timer);
        console.log('slow integration passed');
    } else {
        console.log(`still running (${elapsed}s)`);
    }
}, total ? 30000 : 0);
