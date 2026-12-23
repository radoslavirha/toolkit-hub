---
description: "Conventions for README.md and AGENTS.md in toolkit-hub: who reads a package README, the form of the export list that CI checks, compiled examples, install commands, frontmatter. Use when writing or changing one of them, or after changing the exports of a package."
applyTo: "**/{README,AGENTS}.md"
---

# READMEs

The reader of a package README uses the npm package and does not have its source open. Write what the type
declarations do not show: what the package is for, which of several exports to take, and the reasons, traps and limits.
Rules for agents that use the package go into its skill (`<package>/.apm/skills/`), and the two must not contradict
each other.

## List of exports

At most one per package README, and only where it helps to choose: a table `| Export | For |` with each name in
backticks. The skill of the package may send its reader there.

`pnpm check:doc-snippets` imports every name listed

- in a table column headed `Export`, `Exports` or `Key Exports`, or
- behind the label `**Key exports:**`, on that line or in the bullets right below it.

In a table row that links a package (`[@radoslavirha/…]`) the name belongs to that package. Names in prose are not
checked. `config-eslint` and `config-typescript` have no `src/index.ts`, so such a list fails there.

## Examples

- Tag an example that stands alone with `ts check`: CI compiles it against the source of the package. An untagged block
  is never checked, so keep it for a fragment and read it against the code.
- Do not repeat a signature as an example.
- Generic names only: `Item`, `ItemModel`, `ItemMapper`, `Service`. No names from a real domain.
- Install commands name the package they install into: `pnpm --filter YOUR_SERVICE add @radoslavirha/utils`.
- No version numbers for peer dependencies. `package.json` has them.

## Frontmatter

`README.md`, `AGENTS.md` and every package README start with it. Keep it true when the document changes:

- `type`: `repository` (root README), `agent-guide` (`AGENTS.md`), `component` (package README), `reference`, `guide` or
  `proposal`
- `description`: one sentence saying what the document covers today
- `tags`: lowercase kebab-case, capabilities (`observability`) and systems the package works with (`mongodb`). Reuse an
  existing tag before adding one
- `component`: the npm package name, only with `type: component`

## Check

```bash
pnpm build && pnpm check:doc-snippets
pnpm check:doc-links
```
