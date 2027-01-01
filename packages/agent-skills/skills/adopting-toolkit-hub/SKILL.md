---
name: adopting-toolkit-hub
description: Use when adding, updating or removing a @radoslavirha/* toolkit dependency in a pnpm project, when an install fails with 401/404 from GitHub Packages, or when the agent skills of the toolkit packages are missing or outdated in a repository. Covers the prerequisites, registry access, the pnpm install, and the one-time setup that links the skill of every installed toolkit package.
---

# Adopting toolkit-hub packages and their skills

Every toolkit package ships its **agent skill** inside the npm package. Once a repository has the skill pack
`@radoslavirha/agent-skills`, `pnpm install` links the skill of each installed package, always in the version of the package.

Copy this checklist and tick it off:

```
- [ ] 0. Prerequisites pass their checks
- [ ] 1. Registry access configured (once per repo)
- [ ] 2. Package installed - pnpm exits 0
- [ ] 3. Skills linked (set up once per repo) - .claude/skills has using-PACKAGE
- [ ] 4. package.json, pnpm-workspace.yaml, pnpm-lock.yaml and .gitignore committed
```

## 0. Prerequisites

| Tool | Check | Why |
|---|---|---|
| Node.js 24+ | `node --version` | toolkit packages declare `engines.node >= 24` |
| pnpm 11.26+ | `pnpm --version` | `engines.pnpm >= 11.26`, and the `registries` setting below is pnpm 11 |
| A GitHub token with `read:packages` | `pnpm view @radoslavirha/utils version`, after step 1 | GitHub Packages refuses anonymous installs |

Fix whatever is missing before continuing.

## 1. Registry access (once per repo)

Toolkit packages are published to **GitHub Packages**, not npmjs.org. Installs fail with
`404 Not Found` without the scope mapping and `401 Unauthorized` without the token. pnpm 11
splits the two: the mapping lives in `pnpm-workspace.yaml`, and the token lives in a
user-level INI file. The project needs no `.npmrc`.

```yaml
# pnpm-workspace.yaml - committed
registries:
  '@radoslavirha': https://npm.pkg.github.com/
```

```ini
# ~/.config/pnpm/auth.ini (or ~/.npmrc) - user-level, never in the repo
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

The token must stay user-level: pnpm ignores `${...}` in a project-level `.npmrc` (and warns),
because a checked-out repo could otherwise send your environment's secrets to a registry it
names.

In GitHub Actions, `secrets.GITHUB_TOKEN` is enough: `actions/setup-node` with
`registry-url: https://npm.pkg.github.com/` writes a user-level config that reads it from
`NODE_AUTH_TOKEN`.

## 2. Install the package

Always install the latest published version; do not hand-pick an older one. Everything in
this toolkit is developed against its own newest release.

```bash
# In a pnpm workspace, install into the workspace member that needs it
pnpm --filter YOUR_SERVICE add @radoslavirha/utils@latest

# Root-level tooling (configs) goes to the root as a dev dependency
pnpm add -Dw @radoslavirha/config-eslint@latest
```

If it fails, match the status and rerun until it succeeds:

| Error | Cause | Fix |
|---|---|---|
| `404 Not Found` | no scope mapping | add the `registries` entry from step 1 |
| `401 Unauthorized` | no token, or token lacks `read:packages` | fix the user-level auth file from step 1 |
| `Unsupported engine` warning or `ERR_PNPM_UNSUPPORTED_ENGINE` | Node or pnpm too old | see step 0 |

If the repo uses a pnpm catalog, add the version to the catalog in `pnpm-workspace.yaml`
and reference `catalog:` from the member instead of pinning per package.

To see what versions exist:

```bash
pnpm view @radoslavirha/utils versions
```

## 3. Link the skills

Look whether the repository is set up: its root `package.json` has `@radoslavirha/agent-skills` and a script
`link-skills`. If not, do it once:

```bash
pnpm add -Dw @radoslavirha/agent-skills@latest
pnpm add -DwE skills@latest
```

Add the two scripts to the root `package.json`. What `prepare` does already stays in front, as in `husky && (pnpm …)`. The
parentheses keep a failure there visible, while a failed link only prints a line:

```json
{
    "scripts": {
        "link-skills": "DISABLE_TELEMETRY=1 skills sync -a claude-code -y --no-frozen-lockfile",
        "prepare": "(pnpm --silent link-skills > /dev/null 2>&1 || echo 'Skills of the toolkit packages not linked. See why: pnpm link-skills')"
    }
}
```

The links are generated, so ignore them. Leave a folder out that holds skills of the repository's own; `skills` then
lists its links in `.gitignore` itself:

```gitignore
.agents/skills/
.claude/skills/
skills-lock.json
```

Link the skills now, and check that they are there. From then on `pnpm install` does it:

```bash
pnpm link-skills
ls .claude/skills
```

- **A warning for a toolkit package that is not installed is normal.** A warning with `Skipped` is not: it names a skill that
  could not be linked, and why.
- **`pnpm install` repairs no links when the packages have not changed.** pnpm then skips `prepare`. Run
  `pnpm link-skills` instead.
- **Do not add toolkit packages to the root for their skills.** The pack finds every package that any member of the
  workspace installs, also one that comes along with another.
- **Never edit a linked skill.** It is a file in `node_modules`. Fix the source in `toolkit-hub` instead.

If a skill is missing or old:

| Found | Cause | Fix |
|---|---|---|
| no link for an installed package | the package is from before it shipped its skill, or the pack is older than the package | update both |
| a folder in `.claude/skills/`, not a link | a copy from another tool; `skills` never replaces a folder it did not create. Only `pnpm link-skills` reports it, as `Skipped` | delete the folder, run `pnpm link-skills` |
| a broken link | the package was removed from the root, or `node_modules` changed without `prepare` | `pnpm link-skills` |
| no links at all | `pnpm install` ran with `--ignore-scripts`, or `link-skills` failed | `pnpm link-skills` shows why |
| only the two skills of the pack | `hoist: false` in `pnpm-workspace.yaml` | the pack needs the default, `hoist: true` |

## 4. Staying current

Nothing to do for the skills: adding or updating a package with pnpm links its skill, and the version in `pnpm-lock.yaml`
decides for both. One exception: pnpm does not run `prepare` after `pnpm remove -w`, so run `pnpm link-skills` to remove the
link of that package.
