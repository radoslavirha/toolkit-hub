---
type: component
component: "@radoslavirha/agent-skills"
description: "Brings the agent skills of all installed toolkit packages into a repository: a skill pack for the skills command line tool."
tags: [agent-guidance]
---

# @radoslavirha/agent-skills

Each toolkit package ships a skill that tells a coding agent how to use it. This package makes those skills available in a
repository that installs the packages. Each one is a link into `node_modules`, so it always describes the installed version.

It is a [skill pack](https://github.com/antfu/skills-npm/blob/main/SPEC.md) for the
[`skills`](https://github.com/vercel-labs/skills) command line tool: a list of the packages, without code. It also holds the
two skills that belong to no single package: adopting the packages, and building a Ts.ED service from them.

## Installation

A repository needs it once, as a dev dependency of its root, together with `skills` and two scripts. The steps are in the
skill [adopting-toolkit-hub](skills/adopting-toolkit-hub/SKILL.md#3-link-the-skills), for people as well as for agents.
From then on `pnpm install` links the skill of every toolkit package in the workspace.

## Limits

- **No toolkit package is a dependency or a peer of this one.** It would pull all of them into every repository. So it says
  nothing about versions, and a package that is not installed only causes a warning.
- **pnpm with its default `hoist: true`.** The pack finds the packages in `node_modules/.pnpm/node_modules`, where pnpm keeps
  a copy of every installed package. They need not be dependencies of the root.
