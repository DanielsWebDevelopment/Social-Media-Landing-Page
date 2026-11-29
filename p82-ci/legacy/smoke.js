'use strict';

const fs = require('fs');
const path = require('path');

const status = fs.readFileSync(path.join(__dirname, 'status.txt'), 'utf8').trim();
if (status !== 'ok') {
    console.log('session failed');
    process.exitCode = 1;
} else {
    console.log('legacy smoke ok');
}
