import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { skillPackProblems } from './skill-pack.mjs';

const utils = { name: '@radoslavirha/utils', files: ['dist', 'skills'], hasSkills: true };
const types = { name: '@radoslavirha/types', files: ['src', 'skills'], hasSkills: true };

const names = (packages, entries) => skillPackProblems(packages, entries).map(({ name }) => name);

describe('skillPackProblems', () => {
    it('accepts a list with every package that has a skill', () => {
        assert.deepEqual(skillPackProblems([utils, types], ['npm:@radoslavirha/types', 'npm:@radoslavirha/utils']), []);
    });

    it('reports a package with a skill that the pack does not list', () => {
        const problems = skillPackProblems([utils, types], ['npm:@radoslavirha/utils']);

        assert.equal(problems.length, 1);
        assert.equal(problems[0].name, '@radoslavirha/types');
        assert.match(problems[0].message, /does not list "npm:@radoslavirha\/types"/);
    });

    it('reports a package that does not publish its skill', () => {
        const entries = ['npm:@radoslavirha/utils'];

        for (const files of [['dist'], undefined]) {
            const problems = skillPackProblems([{ ...utils, files }], entries);

            assert.equal(problems.length, 1);
            assert.match(problems[0].message, /"files" in its package\.json does not name "skills"/);
        }
    });

    it('reports an entry without a package, for a package without a skill, and without "npm:"', () => {
        const noSkill = { name: '@radoslavirha/plain', files: ['dist'], hasSkills: false };
        const entries = ['npm:@radoslavirha/utils', 'npm:@radoslavirha/gone', 'npm:@radoslavirha/plain', '@radoslavirha/utils'];

        assert.deepEqual(names([utils, noSkill], entries), [
            'npm:@radoslavirha/gone',
            'npm:@radoslavirha/plain',
            '@radoslavirha/utils'
        ]);
    });

    it('reports an entry that is there twice', () => {
        assert.deepEqual(names([utils], ['npm:@radoslavirha/utils', 'npm:@radoslavirha/utils']), ['npm:@radoslavirha/utils']);
    });

    it('asks nothing of a package without a skill', () => {
        assert.deepEqual(skillPackProblems([{ name: '@radoslavirha/plain', hasSkills: false }], []), []);
    });
});
