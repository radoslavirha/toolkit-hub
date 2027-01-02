import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { unpublishedSkills } from './unpublished-skills.mjs';

const name = '@radoslavirha/utils';

describe('unpublishedSkills', () => {
    it('accepts a package that publishes its skill', () => {
        assert.deepEqual(unpublishedSkills([{ name, files: ['dist', 'skills'], hasSkills: true }]), []);
    });

    it('reports a package that does not publish its skill', () => {
        assert.deepEqual(unpublishedSkills([{ name, files: ['dist'], hasSkills: true }]), [name]);
        assert.deepEqual(unpublishedSkills([{ name, hasSkills: true }]), [name]);
    });

    it('asks nothing of a package without a skill', () => {
        assert.deepEqual(unpublishedSkills([{ name, files: ['dist'], hasSkills: false }]), []);
    });
});
