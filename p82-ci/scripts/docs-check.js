'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const readmePath = path.join(root, 'README.md');
const defaults = JSON.parse(fs.readFileSync(path.join(root, 'config', 'defaults.json'), 'utf8'));
const lines = fs.readFileSync(readmePath, 'utf8').split(/\r?\n/);

let inJson = false;
let failures = 0;
lines.forEach((line, index) => {
    if (/^```json/.test(line)) { inJson = true; return; }
    if (/^```/.test(line)) { inJson = false; return; }
    const match = inJson && line.match(/^\s*"([\w.]+)"\s*:/);
    if (match && !(match[1] in defaults)) {
        failures++;
        const message = `README example references removed config key "${match[1]}" (p82-ci/README.md:${index + 1}); not present in p82-ci/config/defaults.json`;
        console.log(`FAIL ${message}`);
        console.log(`::error file=p82-ci/README.md,line=${index + 1},title=docs-check::${message}`);
    }
});
console.log(failures ? `docs-check failed: ${failures} stale example key(s)` : 'docs-check passed');
process.exitCode = failures ? 1 : 0;
