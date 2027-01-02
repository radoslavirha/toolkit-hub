---
name: adopting-toolkit-hub
description: Use when adding, updating or removing a @radoslavirha/* toolkit dependency in a pnpm project, when an install fails with 401/404 from GitHub Packages, or when the agent skills of the toolkit packages are missing or outdated in a repository. Covers the prerequisites, registry access, the pnpm install, and how pnpm links the skill of a package once it is approved.
---

# Adopting toolkit-hub packages and their skills

Every toolkit package ships its **agent skill** inside the npm package. pnpm links it into the repository once the package is
approved there, always in the installed version.

Copy this checklist and tick it off:

```
- [ ] 0. Prerequisites pass their checks
- [ ] 1. Registry access configured (once per repo)
- [ ] 2. Package installed - pnpm exits 0
- [ ] 3. Skill approved - .claude/skills has using-PACKAGE
- [ ] 4. package.json, pnpm-workspace.yaml and pnpm-lock.yaml committed
```

## 0. Prerequisites

| Tool | Check | Why |
|---|---|---|
| Node.js 24+ | `node --version` | toolkit packages declare `engines.node >= 24` |
| pnpm 11.26+, for the skills 12.11+ | `pnpm --version` | `engines.pnpm >= 11.26`, and the `registries` setting below is pnpm 11. An older pnpm ignores the settings in step 3 |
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

**Once per repository:** name the folder for the links in `pnpm-workspace.yaml`. Without it pnpm only uses folders that exist
already, and creates one only when a coding agent runs it. So links in your own session do not prove that the setting is there:
a fresh checkout and CI get none.

```yaml
# pnpm-workspace.yaml - committed
skills:
  dirs:
    - .claude/skills
```

Then add the package with the general skills, this one among them:

```bash
pnpm add -Dw @radoslavirha/agent-skills@latest
pnpm approve @radoslavirha/agent-skills
```

**For each toolkit package you add:** approve it by name, and check that the link is there.

```bash
pnpm approve @radoslavirha/utils
ls .claude/skills
```

`pnpm approve` writes the decision to `pnpm-workspace.yaml`, where it also holds for later versions:

```yaml
permissions:
  '@radoslavirha/utils':
    skills: true
```

- **Name only packages that pnpm lists as awaiting approval.** With one in the call that is approved already, the whole call
  fails and none is linked.
- **Never use `--all`.** It approves whatever waits, also skills and build scripts of other authors.
- **Only a direct dependency has a skill here.** A package that comes along with another one is not offered. When code imports
  it, add it to that workspace member, then approve it.
- **pnpm lists its links in `.claude/skills/.gitignore`.** Commit that file, unless the repository ignores the folder anyway.
- **Never edit a linked skill.** It is a file in `node_modules`. Fix the source in `toolkit-hub` instead.

If a skill is missing or old:

| Found | Cause | Fix |
|---|---|---|
| `pnpm install` lists the package under `Packages awaiting approval` | nobody decided yet | `pnpm approve PACKAGE` |
| `ERR_PNPM_APPROVE_NON_INTERACTIVE` for a package you named | nothing waits: it is approved already, no direct dependency, or from before it shipped its skill | `pnpm permissions` lists the approved ones, else add or update the package |
| approved, but no link | no `skills.dirs`, or `pnpm --version` is below 12.11 | the setting above, or a newer pnpm |
| a broken or deleted link | `node_modules` changed without pnpm, or the checkout is a copy | `pnpm install` |
| a link named `pnpm-@radoslavirha+PACKAGE-using-PACKAGE` | something else has the name `using-PACKAGE`, often a copy from another tool | delete that copy, run `pnpm install` |

## 4. Staying current

Nothing to do for the skills: a link leads to the installed version, and pnpm removes it together with the package. Only the
entry in `permissions` stays behind: delete it when no member uses the package any more.
