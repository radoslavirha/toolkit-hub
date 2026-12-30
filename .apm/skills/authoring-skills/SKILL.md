---
name: authoring-skills
description: Use when adding or editing any SKILL.md in toolkit-hub (package skills, apm-plugins, the maintainer skills in .apm/skills) or an agent prompt in .github/claude, after changing a package's public API so its skill may be stale, when a skill does not trigger, or when adding eval cases for a skill. Says where a skill lives, how it is registered in the marketplace, which rules CI enforces, how to run evals, and how a skill change reaches consumers.
---

# Authoring skills and agent prompts

## Where a skill lives

| Scope | Location |
|---|---|
| One package | `<package>/.apm/skills/using-<package>/`: the skill moves together with the API it describes |
| Several packages, published (adoption, service assembly) | `apm-plugins/<name>/.apm/skills/` |
| Maintaining this repo, never published | root `.apm/skills/` |

The maintainer skills are not a plugin of their own: a local path dependency makes `apm pack` refuse to build the
marketplace from the same manifest ("local dependencies are for development only"), which breaks the release and CI.

A new package plugin needs an `apm.yml` beside its `package.json`, and an entry in the root `apm.yml` under
`marketplace.packages`. Copy both from a neighbour, and keep two things out:

- **No `version:` in the marketplace entry.** It falls back to the package's own `apm.yml`.
- **No `targets:` in the package's `apm.yml`.** That list is a ceiling consumers cannot widen: `[claude, copilot]` locks
  out someone on Cursor.

## Rules for this repo

- **Name:** gerund first and equal to the directory name. **Description:** starts with `Use when …` and names the acts
  that should trigger it. Write `PACKAGE`, not `<pkg>`. `pnpm check:agent-docs` has the exact limits.
- **Every `ts` block of a `SKILL.md` is compiled by CI** against the source of its package. Prefer a complete example; tag a block that
  cannot stand alone with `ts ignore`.
- **Leave out what the type declarations hold:** no method lists, no counts.
- **Point outside the skill by a path that exists for the consumer:** `node_modules/@radoslavirha/<package>/README.md`.
  Another skill may not be installed there.
- **Reference files** lie beside `SKILL.md` and link no further file. One over 100 lines starts with `## Contents`,
  because agents preview files with partial reads. CI checks neither their code nor their links: compile an example
  yourself.
- **Replaced APIs** go into a migration table, as in `using-tsed-mongoose`.
- **Never edit `.claude/` or `.agents/`.** `apm install` generates both.

## Agent prompts

`.github/actions/agent-setup` loads `.github/claude/*.md` from the default branch, so that a pull request cannot rewrite
its own instructions. Keep that property:

- A prompt that needs another one reads it with `git show origin/main:.github/claude/<file>`.
- Rules for every agent go into `.github/actions/agent-setup/shared-rules.md`. One of them: issues and pull
  requests are found with `agent-search` and read with `agent-thread`, never with `gh` itself, so that text
  by strangers does not reach an agent.
- For a convention, name the skill or rule and its path under `.apm/`, because `apm install` is allowed to fail in CI.
- `reviewer.md` answers in the form of `reviewer.schema.json`, and `review-answer.sh` in `agent-setup` drops a verdict that
  does not follow from the answers. Change the three together.
- The scripts in `agent-setup` are the same files in radoslavirha/homelab-apps, and only this repository tests them
  (`scripts/agent-scripts.test.mjs`). Change both.

## Evals

A skill that consumers rely on has at least three cases in `.apm/evals/` beside `.apm/skills/`, where APM does not ship
them. Copy the form of a case in `packages/utils/.apm/evals/`. Write the prompt as a developer would ask, without naming
the skill or the API, and prefer `regex` graders: they are free and stable. Needs Claude Code 2.1.269 or later.

```bash
claude plugin eval packages/utils/.apm --no-publish                  # with and without the skill
claude plugin eval packages/utils/.apm --no-publish --model haiku    # the weakest model in use
```

The runs use your credentials. `skill-fired` fails: fix the description. `Δ` at or below zero: the skill adds nothing for
that case, so fix the body or drop the case.

## Checks

Needs the APM CLI 0.28 or later (`apm --version`). Rerun until all are clean:

```bash
pnpm check:agent-docs
pnpm check:doc-links
pnpm build && pnpm check:doc-snippets
apm marketplace check
apm pack --check-clean
```

After a change under the root `.apm/`, also run `apm install` and commit `apm.lock.yaml`.

## Versions

- **A changed package skill gets a changeset** (see `releasing-packages`). Say in it that no runtime code changed. The
  version in the package's `apm.yml` follows `package.json` by script: never edit it.
- **`apm-plugins/*` have no npm package:** raise the version in their `apm.yml` by hand, then run `apm pack`.
- Consumers follow the default branch, so they get an edited skill as soon as it is on `main`, whatever its version.
