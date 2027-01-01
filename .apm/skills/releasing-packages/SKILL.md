---
name: releasing-packages
description: Use when releasing toolkit-hub packages, deciding whether a change needs a changeset, writing a changeset file, or reviewing a Version Packages PR. Explains what triggers versioning, what runs during it, and which dependents are released along.
---

# Releasing packages

## The chain

1. **You add a changeset** — a `.changeset/<name>.md` file naming the packages and bump
   types. It travels in the feature PR.
2. **Merge to `main`** → `release.yml` runs `changesets/action` (v2):
   - **Changesets present** → runs `pnpm run version` and opens the **Version Packages** PR with
     the bumped `package.json` files and CHANGELOGs.
   - **No changesets, unpublished versions present** → runs `pnpm changeset publish`:
     publishes to GitHub Packages and pushes tags `@radoslavirha/<pkg>@<version>`.
3. **Merge the Version Packages PR** → the second branch above fires and publishes.

## What needs a changeset

- Any change to a package's code
- **A change to a package's skill** — it is published in the npm package, and consumers get it only
  with a release
- **A new package with a skill** — a `minor` for `@radoslavirha/agent-skills` too, whose list names it
- Not: repo tooling, workflows, root-level docs, `evals/`, the maintainer skills in `.apm/skills/`

A release of `@radoslavirha/agent-skills` makes every repository that uses it check and build all it has,
because the pack is a dependency of their root. So release it only for a changed list or one of its own skills.

## Which dependents come along

The packages name each other with `workspace:^`, so a dependent is released, as a patch, only when
the new version is outside its range. Below 1.0 a minor is outside: a minor of `utils` brings a
patch of every package that uses it, a patch of `utils` brings none.

An app that does not name `utils` itself then gets that patch with its next lock file update. When a
fix has to reach the apps at once, name the packages they do use in the changeset as well: their
new release asks for the fixed version.

## Writing a changeset

`pnpm changeset` is interactive, so an agent cannot drive it. Write the file by hand — one
per change, named after it:

```markdown
---
"@radoslavirha/utils": patch
"@radoslavirha/tsed-mongoose": patch
---

One line describing the change from a consumer's point of view.
```

`patch` for a fix or a skill-only change, `minor` for an additive feature, `major` for a
breaking change. Name the packages you changed, and a dependent only for a fix that cannot wait (see
above).

## Reviewing a Version Packages PR

```
- [ ] CHANGELOG entries describe the change for consumers, not the implementation
- [ ] A package that no changeset names is a dependent whose range the new version left, with a patch
- [ ] CI is green, including the documentation checks
```

## Toolchain facts worth knowing

- Changesets **CLI v3** is required — `changesets/action@v2` validates this and rejects v2.
- The action's inputs are `publish-script` and `version-script` (not `publish` / `version`),
  and the token goes in the `github-token` input — a `GITHUB_TOKEN` env var is ignored. It is a
  token of the agents' GitHub App, so that the checks of the release PR start by themselves. npm auth
  comes from `actions/setup-node` (`registry-url` + `scope`).
- `changeset version` exits 1 when there are no changesets; the action gates on that, so it
  only matters if you run the script by hand.
