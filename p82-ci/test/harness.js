'use strict';

const fs = require('fs');
const path = require('path');

const repositoryRoot = path.resolve(__dirname, '..', '..');

function relative(file) {
    return path.relative(repositoryRoot, file).split(path.sep).join('/');
}

function lineOf(file, text) {
    const index = fs.readFileSync(file, 'utf8').split(/\r?\n/).findIndex(line => line.includes(text));
    return index < 0 ? 1 : index + 1;
}

function run(suite, testFile, tests) {
    console.log(`${suite} on ${process.platform} (${process.arch}), Node.js version ${process.version}`);
    let failed = 0;
    for (const test of tests) {
        const result = test.run();
        if (result.pass) {
            console.log(`PASS ${test.name}`);
            continue;
        }
        failed++;
        const location = `${relative(test.source)}:${lineOf(test.source, test.sourceLine)}`;
        const message = `AssertionError: ${test.name}: expected ${result.expected}, received ${result.received} (${location})`;
        console.log(`FAIL ${test.name}`);
        console.log(`  ${message}`);
        console.log(`::error file=${relative(testFile)},line=${lineOf(testFile, test.name)},title=${test.name}::${message}`);
    }
    console.log(`${tests.length - failed} passed, ${failed} failed`);
    process.exitCode = failed ? 1 : 0;
}

module.exports = { run };
