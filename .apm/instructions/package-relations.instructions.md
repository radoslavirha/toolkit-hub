---
description: "How the packages of toolkit-hub may depend on each other: direction, re-exports, peers, build tools, workspace ranges. Use when adding or changing a dependency, an import or an export of a package, or a package.json."
applyTo: "{config,packages,tsed,react}/*/package.json,{packages,tsed,react}/*/src/**/*.{ts,tsx}"
---

# Relations between packages

1. **One direction:** app → `tsed-x` → its core `x`. A core never imports a `tsed-` package. An app may use a core
   directly.
2. **Depend on a package only for what it does.** For a name, a type or a state, the owner answers the question, or the app
   passes the value in.
3. **No re-export of what another package owns.** Only `tsed-x` re-exports its own core, and a wrapper the few names
   by which a caller recognises an outcome, as `resilience` does with the errors of `cockatiel`.
4. **What must exist once in a process is a peer, never also a dependency:** Ts.ED, React, the logger, `@opentelemetry/api`.
   This is about packages: an app lists them as dependencies.
5. **Build tools are `devDependencies`.**
6. **`workspace:^` in `dependencies` and `peerDependencies`, `workspace:*` in `devDependencies`.** pnpm writes the first into
   the published package as a range. An exact version there gives an app a second copy.
