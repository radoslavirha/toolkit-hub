import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

// The regression check, run in a small workspace with the real git and pnpm, and a fake Vitest. Needs bash and jq.
const SCRIPT = fileURLToPath(new URL('./check-regression-test.sh', import.meta.url));

// One test per run, which passes when the source of the package `rules` holds the fix.
const FAKE_VITEST = `#!${process.execPath}
const { readFileSync, writeFileSync } = require('node:fs');
const status = readFileSync('../rules/index.js', 'utf8').includes('fixed') ? 'passed' : 'failed';
const report = { testResults: [{ name: 'app.spec.ts', status, assertionResults: [{ status, fullName: 'app uses the rule' }] }] };
writeFileSync(process.argv.find((arg) => arg.startsWith('--outputFile=')).split('=')[1], JSON.stringify(report));
`;

describe('check-regression-test', () => {
    let root;

    const write = (path, content, options) => {
        mkdirSync(dirname(join(root, path)), { recursive: true });
        writeFileSync(join(root, path), content, options);
    };

    const git = (...args) => {
        const { status, stderr } = spawnSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.test', '-c', 'commit.gpgsign=false', ...args], {
            cwd: root,
            encoding: 'utf8'
        });
        assert.equal(status, 0, stderr);
    };

    /** Commits the workspace, then changes the source of `rules` and the spec of `app`, and runs the check. */
    const check = (rules, env = {}) => {
        write('packages/rules/package.json', JSON.stringify({ name: 'rules', ...rules }));
        git('init', '--quiet');
        git('add', '.');
        git('commit', '--quiet', '--message', 'base');
        write('packages/rules/index.js', '// fixed\n');
        write('packages/app/app.spec.ts', '// changed\n');

        const { status, stdout } = spawnSync('bash', ['scripts/check-regression-test.sh'], {
            cwd: root,
            encoding: 'utf8',
            env: { ...process.env, PATH: [join(root, 'bin'), process.env.PATH].join(delimiter), BASE: 'HEAD', GITHUB_STEP_SUMMARY: '', ...env }
        });
        return { status, stdout };
    };

    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), 'regression-check-'));
        cpSync(SCRIPT, join(root, 'scripts/check-regression-test.sh'));
        write('bin/vitest', FAKE_VITEST, { mode: 0o755 });
        write('package.json', JSON.stringify({ name: 'root', private: true }));
        write('pnpm-workspace.yaml', 'packages: ["packages/*"]\nverifyDepsBeforeRun: false\n');
        write('packages/app/package.json', JSON.stringify({ name: 'app' }));
        write('packages/app/app.spec.ts', '');
        write('packages/rules/index.js', '// broken\n');
    });

    afterEach(() => rmSync(root, { recursive: true }));

    it('gives a verdict when a changed package has no build script', () => {
        const { status, stdout } = check({});

        assert.match(stdout, /✅ The regression test detects the change\. Failing without it:\n- app uses the rule\n$/);
        assert.equal(status, 0);
    });

    it('asks for no proof when none is due, also with a changed spec', () => {
        write('bin/vitest', '#!/bin/sh\nexit 1\n', { mode: 0o755 });

        const { status, stdout } = check({}, { ALLOW_NO_TEST: '1' });

        assert.match(stdout, /⏭️ No proof is due: the pull request has the label `no-regression-test`\.\n$/);
        assert.equal(status, 0);
    });

    it('says which package does not build without the change', () => {
        const { status, stdout } = check({ scripts: { build: 'grep fixed index.js || { echo no rule; exit 1; }' } });

        assert.match(stdout, /`packages\/rules` doesn't build without the change:\n```\n[^]*no rule\n[^]*```\n\n❌ Couldn't run the specs\.\n$/);
        assert.equal(status, 1);
        assert.equal(readFileSync(join(root, 'packages/rules/index.js'), 'utf8'), '// fixed\n');
    });
});
