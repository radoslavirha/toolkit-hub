---
type: component
component: '@radoslavirha/config-vitest'
description: Shared Vitest configuration with coverage thresholds, decorator support for Ts.ED applications, and a MongoDB 8 testcontainers global setup.
tags: [testing, vitest, mongodb]
---

# @radoslavirha/config-vitest

Shared Vitest configuration: global test functions, V8 coverage with a threshold of 95 %, and a global
setup that starts MongoDB in a container.

## Installation

```bash
pnpm --filter YOUR_PACKAGE add -D @radoslavirha/config-vitest vitest @vitest/coverage-v8
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

```ts check
// vitest.config.ts
import { Coverage90, defaultConfig } from '@radoslavirha/config-vitest';
import { defineConfig, mergeConfig } from 'vitest/config';

// Without changes: defineConfig(defaultConfig)
export default defineConfig(mergeConfig(defaultConfig, {
    test: { coverage: { thresholds: Coverage90 } }
}));
```

- `Coverage90`, `Coverage95` and `Coverage100` go under `coverage.thresholds`, not under `coverage`.
- Tests are looked for in `src`. Set `test.dir` when yours are elsewhere.
- Coverage is always on, so a run of one test file fails on the threshold although the test passes. Add
  `--coverage.enabled=false` to such a run.

**Decorators** need no plugin. Vite's Oxc transform compiles TypeScript and reads
`experimentalDecorators`, `emitDecoratorMetadata` and `useDefineForClassFields` from the `tsconfig.json`
of your package, so tests compile like the build. For Ts.ED extend
[`tsconfig.tsed.json`](../config-typescript/README.md).

**Coverage of decorated code:** for the type of a decorated member the compiler writes
`typeof Token === "undefined" ? Object : Token`, and no test can take `Object`. The configuration leaves
exactly this expression out of the report, through Vitest's `coverage.ignoreNode`. Every other branch is
still reported. An `ignoreNode` of your own replaces the one from here.

## MongoDB global setup

`@radoslavirha/config-vitest/mongo-setup` starts one MongoDB container through
[testcontainers](https://node.testcontainers.org/) before the first test, writes its connection string to
`process.env.MONGO_URL`, and stops it after the run. Docker must be running.

```bash
pnpm --filter YOUR_PACKAGE add -D @testcontainers/mongodb
```

```ts check
import { defaultConfig } from '@radoslavirha/config-vitest';
import { defineConfig, mergeConfig } from 'vitest/config';

export default defineConfig(mergeConfig(defaultConfig, {
    test: {
        globalSetup: [import.meta.resolve('@radoslavirha/config-vitest/mongo-setup')]
    }
}));
```

`@tsed/testcontainers-mongo` reads the same variable, so its `TestContainersMongo` helpers work
unchanged. Use this setup instead of `@tsed/testcontainers-mongo/vitest/setup`, which starts
`mongo:6.0.1`. This one starts `mongo:8.2`; set `MONGO_TEST_IMAGE` for another image.
