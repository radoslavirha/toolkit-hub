---
type: agent-guide
description: Rules for agents working in toolkit-hub, covering the commands that check a change, where each kind of guidance belongs, and where design decisions are kept.
tags: [agent-guidance, tsed]
---

# Working on toolkit-hub

pnpm monorepo of published npm packages: `config/*` (shared tool configuration), `packages/*` (no framework), `tsed/*`
(extensions of Ts.ED) and `react/*` (React, published as TypeScript source). The [root README](README.md) says what each package is for.

## Checks

| For | Command |
|---|---|
| Install | `pnpm install` |
| Types and build | `pnpm build` (type-checks each package first, there is no separate script) |
| Lint | `pnpm lint` (also runs before every commit) |
| All tests | `pnpm test` (some packages need Docker) |
| One test file | `pnpm --filter @radoslavirha/utils exec vitest run src/GeoUtils.spec.ts --coverage.enabled=false` |
| Docs and skills | `pnpm check:doc-snippets` (after a build), `pnpm check:doc-links`, `pnpm check:agent-docs` |
| Before a pull request | `pnpm verify`: lint, build, the APM version check, the docs checks and all tests |

Without `--coverage.enabled=false` a run of one test file fails on the coverage threshold although the test passes.

Turborepo runs build, lint and tests. Where neither a package nor anything it depends on changed, it repeats the
earlier result from its cache. To really run them, for example when a test is unstable: `pnpm test --force`, or
`pnpm --filter <package> test`, which goes past Turborepo. What a pull request runs is in
[.github/development.md](.github/development.md#what-a-pull-request-runs).

## Design history

Specs, past decisions and the reasons behind non-obvious code live in a private knowledge base, not
in this repo. Use the global `knowledge-base` skill before changing anything that looks odd or
re-proposing a design.

## What goes where

| Kind | Place |
|---|---|
| What holds for any task in this repo | this file |
| What concerns one kind of file | a path-scoped rule in `.apm/instructions/`: `readmes`, `package-source`, `package-relations` |
| A recipe for one task in this repo | a skill in `.apm/skills/` |
| How to use one package, for agents | the skill in that package's `.apm/skills/` |
| How to combine packages into a service | the skill `building-a-tsed-service` in `apm-plugins/tsed-service/` |
| How to use a package, for people | the README of the package |

Recipes and rules for using the packages live in skills because consuming repositories install the skills through APM and
never see this file. When you change a package, its README and its skill change with it.

- **Never run `apm compile`.** This file is written by hand, and the command would generate it from the rules and
  overwrite it. `apm install` does not touch it.
- **A rule loads when a matching file is read.** Before writing a new file of that kind, read the rule.
- **No counts and no method lists,** here or in a skill or README. The type declarations have them.
