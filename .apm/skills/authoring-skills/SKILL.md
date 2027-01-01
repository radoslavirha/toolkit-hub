---
name: authoring-skills
description: Use when adding or editing any SKILL.md in toolkit-hub (package skills, the skill pack, the maintainer skills in .apm/skills) or an agent prompt in .github/claude, after changing a package's public API so its skill may be stale, when a skill does not trigger, or when adding eval cases for a skill. Says where a skill lives, how it gets into the npm package and the skill pack, which rules CI enforces, how to run evals, and how a skill change reaches consumers.
---

# Authoring skills and agent prompts

## Where a skill lives

| Scope | Location |
|---|---|
| One package | `<package>/skills/using-<package>/`: the skill moves together with the API it describes |
| Several packages, published (adoption, service assembly) | `packages/agent-skills/skills/` |
| Maintaining this repo, never published | root `.apm/skills/` |

A package publishes its skill itself, and `packages/agent-skills` is the list of all packages that have one: a skill pack for
the `skills` command line tool. The skill of a new package needs both, and `pnpm check:agent-docs` fails without them:

- `"skills"` in `files` of the package's `package.json`,
- `"npm:@radoslavirha/<package>"` in the field `skills` of `packages/agent-skills/package.json`, with a `minor` changeset for
  the pack.

**The pack never names a package as a dependency or a peer.** Every repository that uses it would install all of them.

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

A skill that consumers rely on has at least three cases in `evals/` beside `skills/`. They are not published: no `files`
names them. Copy the form of a case in `packages/utils/evals/`. Write the prompt as a developer would ask, without naming
the skill or the API, and prefer `regex` graders: they are free and stable. Needs Claude Code 2.1.269 or later.

```bash
claude plugin eval packages/utils --no-publish                  # with and without the skill
claude plugin eval packages/utils --no-publish --model haiku    # the weakest model in use
```

The runs use your credentials. `skill-fired` fails: fix the description. `Δ` at or below zero: the skill adds nothing for
that case, so fix the body or drop the case.

## Checks

Rerun until all are clean:

```bash
pnpm check:agent-docs
pnpm check:doc-links
pnpm build && pnpm check:doc-snippets
```

After a change under the root `.apm/`, also run `apm install` (APM CLI 0.28 or later) and commit `apm.lock.yaml`.

## Versions

**A changed skill gets a changeset for its package** (see `releasing-packages`), and one in the pack a changeset for
`@radoslavirha/agent-skills`. Say in it that no runtime code changed. Consumers get the skill with the next release of the
package, not before.
