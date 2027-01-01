# Development

This document describes the process for running this application on your local computer.

## Prerequisites

- node.js >= 24
- pnpm >= 11.26

## Installation

`pnpm install`

## Checks

The commands are in [AGENTS.md](../AGENTS.md#checks).

Turborepo finds the packages by itself. A new one only needs scripts with the names `build`, `lint` and `test`.

### What a pull request runs

- **Code check** builds, lints and tests each package that the change affects, in a job of its own. That is a package
  with a changed file, and every package that depends on it. A new version in the lock file counts for the packages that
  use it. READMEs, changelogs and files for agents do not count.
- **All packages** are checked when the change could affect any of them: the `package.json` in the root, `turbo.jsonc`,
  a setting in `pnpm-workspace.yaml`, or the workflow `Test` and its setup action.
- **Repository scripts** and **Docs & APM metadata** always run.
- **CI passed** is the only required check. It is red when one of the jobs above is.

A result from the cache counts like a run. It does not notice a container image that changed behind the same tag.
