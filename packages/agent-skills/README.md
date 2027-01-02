---
type: component
component: "@radoslavirha/agent-skills"
description: "The two agent skills that belong to no single toolkit package: adopting the packages, and building a Ts.ED service from them."
tags: [agent-guidance]
---

# @radoslavirha/agent-skills

Each toolkit package ships a skill that tells a coding agent how to use it. This package holds the two that belong to no
single package:

- [adopting-toolkit-hub](skills/adopting-toolkit-hub/SKILL.md): registry access, installing a package, and making its skill
  available to agents
- [building-a-tsed-service](skills/building-a-tsed-service/SKILL.md): which packages a service needs, and how they fit together

It has no code, and it brings none of the other packages with it.

## Installation

A repository needs it once, as a dev dependency of its root, and pnpm 12.11 or later. First name the folder for the links:

```yaml
# pnpm-workspace.yaml
skills:
  dirs:
    - .claude/skills
```

```bash
pnpm add -Dw @radoslavirha/agent-skills
pnpm approve @radoslavirha/agent-skills
```

pnpm then links both skills into the repository. It links the skills of the other packages the same way, once each is
approved. What to do when a link is missing is in
[adopting-toolkit-hub](skills/adopting-toolkit-hub/SKILL.md#3-link-the-skills), for people as well as for agents.
