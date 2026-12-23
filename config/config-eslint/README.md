---
type: component
component: '@radoslavirha/config-eslint'
description: Shared ESLint 10 flat configuration for TypeScript projects, with TypeScript ESLint and Stylistic rules.
tags: [build-tooling, eslint]
---

# @radoslavirha/config-eslint

Shared ESLint 10 flat configuration for TypeScript: the recommended rules of TypeScript ESLint, and
formatting through ESLint Stylistic, so no separate formatter is needed. `node_modules`, `dist` and
`coverage` are ignored.

## Installation

```bash
pnpm --filter YOUR_PACKAGE add -D @radoslavirha/config-eslint eslint
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import Config from '@radoslavirha/config-eslint';

export default defineConfig(
    ...Config,
    // Your own ignores, rules and overrides for some files come after it
    { ignores: ['build/**'] },
    {
        files: ['**/*.spec.ts'],
        rules: { '@typescript-eslint/no-explicit-any': 'off' }
    }
);
```

## Nullable modelling rules

Opt-in rules for traps in Ts.ED models that the compiler cannot see and that produce a wrong
schema instead of an error. Enable them in packages that declare `@tsed/schema` models:

```js
import { defineConfig } from 'eslint/config';
import Config from '@radoslavirha/config-eslint';
import Nullable, { storageDtoRules } from '@radoslavirha/config-eslint/nullable';

export default defineConfig(
    ...Config,
    ...Nullable,
    ...storageDtoRules(['src/mongo/**/*.ts'])   // optional: Mongoose storage DTOs
);
```

| Rule (`toolkit-nullable/…`) | Reports | Use instead |
|---|---|---|
| `property-needs-type` | bare `@Property()` on `X \| null` (schema becomes `{type:"object"}`) | `NullableOf`, `NullableEnum`, `NullableDateTime`, `@Nullable(String)` |
| `collection-of-needs-type` | `@CollectionOf(X)` with one argument on `X \| null` | `ArrayOf` / `MapOf` |
| `no-allow-null` | `@Allow(null)` (silently required, `null` missing from enums) | the `Nullable*` decorators |
| `no-nullable-array` | `@Nullable(Array)` (broken schema) | `ArrayOf({ nullable: true })` |
| `no-nullable-scalar` | `@Nullable(String \| Number \| Boolean \| BigInt \| Date)` — only through `storageDtoRules(files)` | plain `@Property(String)`; Mongoose would store `Mixed` |

All are `error`, skip `*.spec.ts`, and are custom rules, so they never replace the options of a
`no-restricted-syntax` entry from `@radoslavirha/utils/eslint`.

## Reuse rules live with the code they describe

Rules that steer toward `@radoslavirha/utils` ship from that package as
`@radoslavirha/utils/eslint`, not from here — every message names one of its methods, so the
rule and the method it recommends are released together:

```js
import { defineConfig } from 'eslint/config';
import Config from '@radoslavirha/config-eslint';
import PreferUtils from '@radoslavirha/utils/eslint';

export default defineConfig(...Config, ...PreferUtils);
```
