'use strict';

// Publishes a legacy commit status for the PR head. Commit statuses have no Actions run/job relationship.
const fs = require('fs');
const path = require('path');

async function main() {
    const reportPath = path.join(__dirname, '..', 'quality', 'report.json');
    if (!fs.existsSync(reportPath)) {
        console.log('no external quality report to publish');
        return;
    }
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const { REPOSITORY, HEAD_SHA, GITHUB_TOKEN } = process.env;
    const response = await fetch(`https://api.github.com/repos/${REPOSITORY}/statuses/${HEAD_SHA}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
            state: report.state,
            context: 'code-quality/external',
            description: `Code Quality Service: ${report.issues} maintainability issue(s)`
        })
    });
    console.log(`commit status publish: HTTP ${response.status}`);
    if (!response.ok) { process.exitCode = 1; }
}

main().catch(error => { console.log(`commit status publish failed: ${error.message}`); process.exitCode = 1; });
