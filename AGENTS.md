---
type: agent-guide
description: Rules for agents working in toolkit-hub, covering the commands that check a change, how the shared agent workflows may change, where each kind of guidance belongs, and where design decisions are kept.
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
| Before a pull request | `pnpm verify`: lint, build, the docs checks and all tests |

Without `--coverage.enabled=false` a run of one test file fails on the coverage threshold although the test passes.

Turborepo runs build, lint and tests. Where neither a package nor anything it depends on changed, it repeats the
earlier result from its cache. To really run them, for example when a test is unstable: `pnpm test --force`, or
`pnpm --filter <package> test`, which goes past Turborepo. What a pull request runs is in
[.github/development.md](.github/development.md#what-a-pull-request-runs).

## Shared agent workflows

The jobs of the CI agents are in `.github/workflows/shared-agent-*.yml`. The files `agent-*.yml` only call them, and other
repositories can do the same. Who names them `@main` gets a change here at the next run, without a release:

- **A new input or secret starts as optional.** Then the callers pass it, and only then may it become required. Removing
  one goes the other way: GitHub refuses a call with a secret or input that the workflow does not declare.
- **The way back:** a caller names the last good commit instead of `main`.
- **Actions of this repository are `$/.github/actions/<name>` there,** taken from the commit of the shared workflow. `./`
  would be the checkout of the caller.
- **Secrets are passed by name,** never with `secrets: inherit`.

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
| How to use one package, for agents | the skill in that package's `skills/`, published with it |
| How to adopt the packages, or combine them into a service | the skills in `packages/agent-skills/skills/` |
| How to use a package, for people | the README of the package |

Recipes and rules for using the packages live in skills because consuming repositories get the skills with the packages and
never see this file. When you change a package, its README and its skill change with it.

- **Never run `apm compile`.** This file is written by hand, and the command would generate it from the rules and
  overwrite it. `apm install` does not touch it.
- **A rule loads when a matching file is read.** Before writing a new file of that kind, read the rule.
- **No counts and no method lists,** here or in a skill or README. The type declarations have them.
