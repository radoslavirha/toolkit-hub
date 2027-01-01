/**
 * The packages whose skill would not reach the repositories that use them: npm leaves a folder out that `files` does not name.
 * @param {{ name: string, files?: string[], hasSkills: boolean }[]} packages
 * @returns {string[]}
 */
export const unpublishedSkills = (packages) => packages
    .filter(({ files, hasSkills }) => hasSkills && !files?.includes('skills'))
    .map(({ name }) => name);
