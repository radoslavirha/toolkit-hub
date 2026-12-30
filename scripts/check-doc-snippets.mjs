#!/usr/bin/env node
// Compile the TypeScript snippets embedded in package docs against the real package, and import
// every name a README lists as an export.
//
// Selected ```ts blocks from a package's README.md and .apm/skills/*/SKILL.md are written to a
// scratch directory (<pkg>/.doccheck/, gitignored, removed afterwards) and type-checked with
// a tsconfig extending the package's own. Imports of the package's own name are rewritten to
// its source entrypoint. Nothing is ever written into src/, so a crashed run cannot leave
// stray .ts files where lint, build or vitest would pick them up.
//
// Which blocks are checked:
//   .apm/skills/*/SKILL.md  every block, unless tagged  ```ts ignore
//   README.md               only blocks tagged          ```ts check
//
// READMEs deliberately contain fragments (placeholder inventories, snippets whose import
// sits in an earlier block), so blanket checking there reports style, not defects.
//
// Which names are imported: see listed-exports.mjs. The root README lists names of other
// packages; each is imported from the package its table row links.
//
// Usage: node scripts/check-doc-snippets.mjs [--verbose]
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { listedExports } from './listed-exports.mjs';

const verbose = process.argv.includes('--verbose');
const roots = ['packages', 'config', 'react', 'tsed'];
const TMP = '.doccheck';
const EXPORTS_FILE = 'listed_exports.ts';

const docsOf = (pkgDir) => {
    const docs = [];
    const readme = join(pkgDir, 'README.md');
    if (existsSync(readme)) docs.push(readme);
    const skills = join(pkgDir, '.apm', 'skills');
    if (existsSync(skills)) {
        for (const skill of readdirSync(skills)) {
            const md = join(skills, skill, 'SKILL.md');
            if (existsSync(md)) docs.push(md);
        }
    }
    return docs;
};

// Skills are small, self-contained and travel to consumers, so every block in a SKILL.md is
// compiled unless tagged `ignore`. READMEs deliberately use fragments — placeholder
// inventories, continuation snippets that import in an earlier block — so there a block
// is only compiled when tagged `check`.
const blocksOf = (file) => {
    const strict = file.includes(`${sep}.apm${sep}skills${sep}`);
    const src = readFileSync(file, 'utf8');
    const out = [];
    const re = /```(ts|typescript)([^\n]*)\n([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(src)) !== null) {
        const tags = m[2];
        const wanted = strict ? !/\bignore\b/.test(tags) : /\bcheck\b/.test(tags);
        if (!wanted) continue;
        out.push({ code: m[3], line: src.slice(0, m.index).split('\n').length });
    }
    return out;
};

let failures = 0;
let checked = 0;
let imported = 0;

const report = (where, message) => {
    failures++;
    console.log(`      ${where}  ${message}`);
};

const packages = roots
    .filter((root) => existsSync(root))
    .flatMap((root) => readdirSync(root).map((name) => join(root, name)))
    .filter((dir) => existsSync(join(dir, 'package.json')))
    .map((dir) => ({ dir, name: JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).name }));

const listed = [{ dir: '.', name: undefined }, ...packages].flatMap(({ dir, name }) => {
    const doc = join(dir, 'README.md');
    if (!existsSync(doc)) return [];
    return listedExports(readFileSync(doc, 'utf8'), name).map((entry) => ({ ...entry, doc }));
});

const importable = new Set(
    packages.filter(({ dir }) => existsSync(join(dir, 'src', 'index.ts'))).map(({ name }) => name)
);
const orphans = listed.filter(({ packageName }) => !importable.has(packageName));
if (orphans.length > 0) console.log('FAIL  listed exports of a package without src/index.ts');
for (const { doc, line, name, packageName } of orphans) {
    report(`${doc}:${line}`, `\`${name}\` cannot be checked: ${packageName ?? 'its row links no package'}`);
}

for (const { dir: pkgDir, name: pkgName } of packages) {
    if (!existsSync(join(pkgDir, 'tsconfig.json'))) continue;

    const tmpDir = join(pkgDir, TMP);
    rmSync(tmpDir, { recursive: true, force: true });

    const written = [];
    for (const doc of docsOf(pkgDir)) {
        blocksOf(doc).forEach((b, i) => {
            mkdirSync(tmpDir, { recursive: true });
            const rel = doc.replace(/[^a-zA-Z0-9]/g, '_');
            const target = join(tmpDir, `${rel}_${i}.ts`);
            const code = b.code
                .replaceAll(`from '${pkgName}'`, "from '../src/index.js'")
                .replaceAll(`from "${pkgName}"`, 'from "../src/index.js"');
            writeFileSync(target, code);
            written.push({ target, doc, line: b.line, file: `${rel}_${i}.ts` });
        });
    }

    // One line per name, so that the line of a tsc error leads back to it. The aliases keep a
    // name that is listed twice from clashing with itself.
    const names = importable.has(pkgName) ? listed.filter((l) => l.packageName === pkgName) : [];
    if (names.length > 0) {
        mkdirSync(tmpDir, { recursive: true });
        writeFileSync(
            join(tmpDir, EXPORTS_FILE),
            names.map(({ name }, i) => `export type { ${name} as Listed${i} } from '../src/index.js';\n`).join('')
        );
    }

    if (written.length === 0 && names.length === 0) continue;
    checked += written.length;
    imported += names.length;

    // The package tsconfig sets rootDir to src/, which would exclude this scratch
    // directory; widening it to the package root covers both the snippets and the
    // sources they import. noEmit means nothing is written regardless.
    writeFileSync(
        join(tmpDir, 'tsconfig.json'),
        JSON.stringify(
            {
                extends: '../tsconfig.json',
                compilerOptions: { rootDir: '..', composite: false, noEmit: true },
                include: ['*.ts']
            },
            null,
            4
        )
    );

    try {
        execFileSync('pnpm', ['exec', 'tsc', '--noEmit', '--project', `${TMP}/tsconfig.json`], {
            cwd: pkgDir,
            stdio: 'pipe'
        });
        if (verbose) console.log(`ok    ${pkgName} (${written.length} snippet(s), ${names.length} listed export(s))`);
    } catch (err) {
        const out = `${err.stdout || ''}${err.stderr || ''}`;
        const lines = out.split('\n').filter((l) => l.includes(TMP));
        console.log(`FAIL  ${pkgName}`);
        for (const l of lines.length ? lines : [out.trim()]) {
            const msg = l.split('):').slice(1).join('):').trim() || l.trim();
            const entry = names[l.match(new RegExp(`${EXPORTS_FILE}\\((\\d+),`))?.[1] - 1];
            if (entry) {
                report(`${entry.doc}:${entry.line}`, `lists \`${entry.name}\` as an export: ${msg}`);
                continue;
            }
            const origin = written.find((w) => l.includes(w.file));
            report(origin ? `${origin.doc}:~${origin.line}` : '(unknown block)', msg);
        }
    } finally {
        rmSync(tmpDir, { recursive: true, force: true });
    }
}

console.log(`\n${checked} snippet(s) and ${imported} listed export(s) checked, ${failures} problem(s)`);
process.exit(failures > 0 ? 1 : 0);
