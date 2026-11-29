'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const files = ['src', 'test', 'scripts', 'legacy']
    .flatMap(folder => fs.readdirSync(path.join(root, folder)).filter(name => name.endsWith('.js')).map(name => path.join(root, folder, name)));
let failed = 0;
for (const file of files) {
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    if (result.status !== 0) { failed++; console.log(result.stderr); }
}
console.log(`checked ${files.length} files, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
