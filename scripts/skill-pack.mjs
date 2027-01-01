// What a repository that uses the packages needs to get their skills: the pack lists every package
// that has one, and the package publishes it.

const PREFIX = 'npm:';

/**
 * @param {{ name: string, files?: string[], hasSkills: boolean }[]} packages All packages but the pack
 * @param {string[]} entries The field `skills` in the package.json of the pack
 * @returns {{ name: string, message: string }[]}
 */
export const skillPackProblems = (packages, entries) => {
    const problems = [];
    const withSkills = packages.filter(({ hasSkills }) => hasSkills);

    for (const { name, files } of withSkills) {
        if (!entries.includes(`${PREFIX}${name}`)) {
            problems.push({ name, message: `has a skill, but the pack does not list "${PREFIX}${name}"` });
        }
        if (!files?.includes('skills')) {
            problems.push({ name, message: 'has a skill, but "files" in its package.json does not name "skills"' });
        }
    }

    const known = new Set(withSkills.map(({ name }) => `${PREFIX}${name}`));
    entries.forEach((entry, i) => {
        if (!known.has(entry)) {
            problems.push({ name: entry, message: 'is in the list of the pack, but no package here has this name and a skill' });
        } else if (entries.indexOf(entry) !== i) {
            problems.push({ name: entry, message: 'is in the list of the pack twice' });
        }
    });

    return problems;
};
