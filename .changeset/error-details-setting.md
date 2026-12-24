---
"@radoslavirha/tsed-configuration": minor
---

**Breaking:**

- `errorDetails` is a new boolean at the top level of the configuration, `false` by default. `@radoslavirha/tsed-platform` reads it. A `CONFIGURATION.md` rendered from the schema gets a new row, so write it anew with `vitest -u`.
- A validation error names the path and the rule, and no longer the rejected value. This comes with the `ajv` key of `getServerDefaultConfig()`; a service that sets `ajv` itself replaces it.
- `ConfigProvider.isTest` is removed. Add a key to your schema for behaviour that differs.
- `ConfigProvider.server` no longer contains `envs`. Use `ConfigProvider.envs`.
- `@tsed/ajv` is a new peer dependency.
