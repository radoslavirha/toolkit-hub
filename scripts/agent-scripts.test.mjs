import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

// The scripts the CI agents read issues and pull requests with, run against a fake `gh`. Needs bash and jq.
const SETUP = fileURLToPath(new URL('../.github/actions/agent-setup/', import.meta.url));

const OWNER = { login: 'owner' };
const BOT = { login: 'agent[bot]' };
const STRANGER = { login: 'stranger' };

// Answers `gh api <path>` from GH_RESPONSES, and prints the search query to stderr.
const FAKE_GH = `#!${process.execPath}
const args = process.argv.slice(2);
const path = args.find((arg) => /^(repos|search)\\//.test(arg)).split('?')[0];
const query = args.find((arg) => arg.startsWith('q='));
if (query) console.error(query);
const diff = args.some((arg) => arg.includes('github.diff'));
let answer = JSON.parse(process.env.GH_RESPONSES)[diff ? path + ' diff' : path];
if (answer === undefined) { console.error('No answer for ' + path); process.exit(1); }
if (args.includes('--jq')) for (const key of args[args.indexOf('--jq') + 1].split('.').filter(Boolean)) answer = answer[key];
console.log(typeof answer === 'string' ? answer : JSON.stringify(answer));
`;

let bin;

const run = (script, args, responses) => {
    const { status, stdout, stderr } = spawnSync('bash', [join(SETUP, script), ...args], {
        encoding: 'utf8',
        env: {
            PATH: [bin, process.env.PATH].join(delimiter),
            GITHUB_REPOSITORY: 'owner/repo',
            GITHUB_REPOSITORY_OWNER: OWNER.login,
            AGENT_BOT_NAME: BOT.login,
            GH_RESPONSES: JSON.stringify(responses)
        }
    });
    return { status, stdout, stderr };
};

const item = (number, user, rest = {}) => ({
    number,
    user,
    title: `Title ${number}`,
    body: `Body ${number}`,
    state: 'open',
    labels: [],
    created_at: '2026-01-01T00:00:00Z',
    updated_at: '2026-01-02T00:00:00Z',
    ...rest
});

const pull = (number, user, branch) => ({
    [`repos/owner/repo/issues/${number}`]: item(number, user, { pull_request: { merged_at: null } }),
    [`repos/owner/repo/issues/${number}/comments`]: [],
    [`repos/owner/repo/pulls/${number}`]: { head: { ref: branch } },
    [`repos/owner/repo/pulls/${number}/reviews`]: [],
    [`repos/owner/repo/pulls/${number}/comments`]: [],
    [`repos/owner/repo/pulls/${number} diff`]: `Diff ${number}`
});

before(() => {
    bin = mkdtempSync(join(tmpdir(), 'agent-scripts-'));
    writeFileSync(join(bin, 'gh'), FAKE_GH, { mode: 0o755 });
});

after(() => rmSync(bin, { recursive: true }));

describe('agent-search', () => {
    it('lists only what the owner and the bot opened, whatever the search returns', () => {
        const { status, stdout, stderr } = run('agent-search.sh', ['is:open', 'timeout'], {
            'search/issues': { total_count: 3, items: [item(1, OWNER), item(2, BOT), item(3, STRANGER)] }
        });

        assert.equal(status, 0);
        assert.match(stdout, /#1 issue, open, by owner.*\n {2}Title 1\n#2 issue, open, by agent\[bot\].*\n {2}Title 2\n$/);
        assert.doesNotMatch(stdout, /stranger|Title 3|Body/);
        assert.equal(stderr, 'q=repo:owner/repo author:owner author:app/agent is:open timeout\n');
    });

    it('searches another repository with -R', () => {
        const { stdout, stderr } = run('agent-search.sh', ['-R', 'owner/other', 'timeout'], {
            'search/issues': { total_count: 0, items: [] }
        });

        assert.equal(stdout, 'No hits.\n');
        assert.match(stderr, /^q=repo:owner\/other /);
    });
});

describe('agent-thread', () => {
    it('shows what the owner and the bot wrote and counts the rest', () => {
        const { status, stdout } = run('agent-thread.sh', ['1'], {
            'repos/owner/repo/issues/1': item(1, OWNER),
            'repos/owner/repo/issues/1/comments': [
                { id: 11, user: BOT, body: 'From the bot', created_at: '2026-01-03T00:00:00Z' },
                { id: 12, user: STRANGER, body: 'From a stranger', created_at: '2026-01-04T00:00:00Z' }
            ]
        });

        assert.equal(status, 0);
        assert.match(stdout, /Title 1[^]*Body 1[^]*From the bot[^]*\(1 comments or reviews by others are hidden\.\)/);
        assert.doesNotMatch(stdout, /From a stranger/);
    });

    it('hides title and body of an issue by anyone else', () => {
        const { stdout } = run('agent-thread.sh', ['1'], {
            'repos/owner/repo/issues/1': item(1, STRANGER),
            'repos/owner/repo/issues/1/comments': []
        });

        assert.match(stdout, /\(title hidden\)[^]*\(Body hidden: the author is neither/);
        assert.doesNotMatch(stdout, /Title 1|Body 1/);
    });

    it('hides the body of a Renovate pull request, which runs with the owner\'s account', () => {
        const { stdout } = run('agent-thread.sh', ['1'], pull(1, OWNER, 'renovate/npm-some-package'));

        assert.match(stdout, /Title 1[^]*\(Body hidden: a Renovate pull request/);
        assert.doesNotMatch(stdout, /Body 1/);
    });

    it('shows the body of any other pull request by the owner', () => {
        assert.match(run('agent-thread.sh', ['1'], pull(1, OWNER, 'feat/something')).stdout, /Body 1/);
    });

    for (const user of [OWNER, BOT]) {
        it(`prints the diff of a pull request by ${user.login}`, () => {
            const { status, stdout } = run('agent-thread.sh', ['--diff', '1'], pull(1, user, 'feat/something'));

            assert.equal(status, 0);
            assert.equal(stdout, 'Diff 1\n');
        });
    }

    it('refuses the diff of a pull request by anyone else', () => {
        const { status, stdout, stderr } = run('agent-thread.sh', ['--diff', '1'], pull(1, STRANGER, 'feat/something'));

        assert.equal(status, 1);
        assert.equal(stdout, '');
        assert.match(stderr, /Diff hidden/);
    });
});
