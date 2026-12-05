'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const dependencies = path.join(__dirname, '..', 'deps');
if (!fs.existsSync(path.join(dependencies, 'package.json'))) {
    console.log('no fixture dependencies to install');
} else {
    const result = spawnSync('npm', ['install', '--no-audit', '--no-fund'], { cwd: dependencies, stdio: 'inherit', shell: process.platform === 'win32' });
    process.exitCode = result.status === null ? 1 : result.status;
}
