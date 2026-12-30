---
description: "Source conventions for the packages of toolkit-hub: how a package logs, and @radoslavirha/utils before a hand-written guard. Use when writing or reviewing TypeScript under packages/*/src, react/*/src or tsed/*/src."
applyTo: "{packages,react,tsed}/*/src/**/*.{ts,tsx}"
---

# Package source

## Logging

The logger is a pure transport: it does not redact and knows nothing about HTTP. The caller builds the log structure and
removes sensitive fields before it calls the logger.

- **Ts.ED package:** `@Inject(Logger)` from `@radoslavirha/tsed-logger`, then `logger.child('<SCOPE>')`.
- **Package without a framework:** accept a structural `{ child, info, error }` port. Never import a logger: that would
  force every consumer onto it.
- **Payloads, headers or query strings:** build one `RedactionProfile` when the class is constructed, and call
  `collect()` for each log line.
- **Scope names:** `SUBSYSTEM` or `SUBSYSTEM:instance`, such as `HTTP_REQUEST` for inbound requests and
  `HTTP_CLIENT:CATALOG` for one configured provider.

## Guards and helpers

Look in `@radoslavirha/utils` before writing `=== null`, a `typeof` test, `Array.isArray`, a deep clone, a deep merge or a
distance calculation. `packages/utils/README.md` helps to choose.
