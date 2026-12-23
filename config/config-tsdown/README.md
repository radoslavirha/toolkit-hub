---
type: component
component: '@radoslavirha/config-tsdown'
description: Shared tsdown build configuration for TypeScript libraries with dual ESM/CJS output and declaration files.
tags: [build-tooling]
---

# @radoslavirha/config-tsdown

Shared tsdown configuration for library packages: ESM and CommonJS output, each with its type
declarations. An app needs no build with it, and neither does a package that only holds
configuration files.

## Installation

```bash
pnpm --filter YOUR_PACKAGE add -D @radoslavirha/config-tsdown tsdown
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

```ts check
// tsdown.config.ts
import { cjsConfig, esmConfig } from '@radoslavirha/config-tsdown';
import { defineConfig } from 'tsdown';

export default defineConfig([cjsConfig, esmConfig]);
```

Both start at `src/index.ts`, clean their own output folder and bundle no dependency. `package.json`
has to point at the files they write:

```json
{
    "type": "module",
    "main": "./dist/cjs/index.cjs",
    "module": "./dist/esm/index.mjs",
    "types": "./dist/esm/index.d.mts",
    "exports": {
        ".": {
            "import": { "types": "./dist/esm/index.d.mts", "default": "./dist/esm/index.mjs" },
            "require": { "types": "./dist/cjs/index.d.cts", "default": "./dist/cjs/index.cjs" }
        }
    },
    "files": ["dist"],
    "scripts": { "build": "tsdown" }
}
```

To change an option, spread the configuration and do it for both formats:

```ts check
import { cjsConfig, esmConfig } from '@radoslavirha/config-tsdown';
import { defineConfig } from 'tsdown';

const entry = { index: 'src/index.ts', cli: 'src/cli.ts' };

export default defineConfig([
    { ...cjsConfig, entry },
    { ...esmConfig, entry }
]);
```
