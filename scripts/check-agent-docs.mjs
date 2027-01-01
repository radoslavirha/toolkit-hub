#!/usr/bin/env node
// Enforce the structural rules from the authoring-skills skill, so they are checked rather
// than remembered.
//
// SKILL.md (root .apm/skills and every package):
//   - `name`: lowercase letters, digits and hyphens, at most 64 characters, equal to its
//     directory name, gerund-first (`using-utils`, `writing-tests`), no reserved words
//   - `description`: non-empty, at most 1024 characters, no XML-like tags such as `<pkg>`
//   - body: at most 500 lines
//
// Skill pack (packages/agent-skills): see skill-pack.mjs.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import { skillPackProblems } from './skill-pack.mjs';

// Limits from Anthropic's skill authoring guidance; see the authoring-skills skill.
const NAME_MAX = 64;
const DESCRIPTION_MAX = 1024;
const SKILL_BODY_MAX_LINES = 500;

const ROOTS = ['packages', 'config', 'react', 'tsed'];
const PACK = join('packages', 'agent-skills');

const skills = [];
const collectSkills = (dir) => {
    if (!existsSync(dir)) return;
    for (const name of readdirSync(dir)) {
        const file = join(dir, name, 'SKILL.md');
        if (existsSync(file)) skills.push(file);
    }
};
collectSkills('.apm/skills');
const packageDirs = ROOTS.filter((root) => existsSync(root))
    .flatMap((root) => readdirSync(root).map((name) => join(root, name)))
    .filter((dir) => existsSync(join(dir, 'package.json')));
for (const dir of packageDirs) collectSkills(join(dir, 'skills'));

let problems = 0;
const report = (where, message) => {
    console.log(`${where}  ${message}`);
    problems++;
};

// --- SKILL.md -------------------------------------------------------------------------------

for (const file of skills) {
    const text = readFileSync(file, 'utf8');
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!fm) {
        report(file, 'no YAML frontmatter (expected --- name/description --- at the top)');
        continue;
    }
    const field = (key) => fm[1].match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1].trim() ?? '';
    const name = field('name');
    const description = field('description');
    const dir = basename(dirname(file));

    if (!/^[a-z0-9-]+$/.test(name) || name.length > NAME_MAX) {
        report(file, `name "${name}" must be lowercase letters, digits and hyphens, at most ${NAME_MAX} characters`);
    }
    if (name !== dir) {
        report(file, `name "${name}" must equal its directory name "${dir}"`);
    }
    if (!/^[a-z]+ing-/.test(name)) {
        report(file, `name "${name}" must start with a gerund, e.g. "using-<package>" or "writing-<thing>"`);
    }
    if (/anthropic|claude/.test(name)) {
        report(file, `name "${name}" contains a reserved word ("anthropic" or "claude")`);
    }
    if (description === '') {
        report(file, 'description is empty');
    } else if (description.length > DESCRIPTION_MAX) {
        report(file, `description is ${description.length} characters, the limit is ${DESCRIPTION_MAX}`);
    }
    const tags = description.match(/<\/?[A-Za-z][^>]*>/g);
    if (tags) {
        report(file, `description contains XML-like tags ${tags.join(', ')} - write PACKAGE instead of <pkg>`);
    }
    const bodyLines = text.slice(fm[0].length).split('\n').length;
    if (bodyLines > SKILL_BODY_MAX_LINES) {
        report(file, `body is ${bodyLines} lines, the limit is ${SKILL_BODY_MAX_LINES} - move detail into a reference file one level below SKILL.md`);
    }
}

// --- Skill pack -----------------------------------------------------------------------------

const manifest = (dir) => JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
const packages = packageDirs
    .filter((dir) => dir !== PACK)
    .map((dir) => ({ name: manifest(dir).name, files: manifest(dir).files, hasSkills: existsSync(join(dir, 'skills')) }));
for (const { name, message } of skillPackProblems(packages, manifest(PACK).skills)) {
    report(name, message);
}

console.log(`\n${skills.length} skill(s) checked, ${problems} problem(s)`);
process.exit(problems > 0 ? 1 : 0);
