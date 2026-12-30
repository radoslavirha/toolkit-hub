---
name: using-config-vitest
description: Use when adding a vitest.config.ts to a package, changing coverage thresholds, excluding files from coverage, or setting up MongoDB testcontainers in tests. Covers the thin-wrapper pattern, the three coverage presets, the MongoDB 8 global setup, and why the shared base config is never edited.
---

# Using @radoslavirha/config-vitest

Every package gets a **thin wrapper**, never a copied config:

```ts ignore
import { defaultConfig } from '@radoslavirha/config-vitest';
import { defineConfig, mergeConfig } from 'vitest/config';

export default defineConfig(mergeConfig(defaultConfig, {}));
```

`mergeConfig` is what keeps the shared parts shared. Replacing `defaultConfig` with a
hand-written object detaches the package from every future change to the base.

## Coverage presets

`Coverage90`, `Coverage95`, `Coverage100` — all metrics at that percentage. `Coverage95` is
the default choice for a package; `Coverage100` is reasonable for small pure-function
packages.

**Decorators are no reason for a lower branch threshold.** The base leaves the metadata that the
compiler writes for them (`typeof Token === "undefined" ? Object : Token`) out of the report, through
`coverage.ignoreNode`. Every other branch is still reported: cover it. Do not set an `ignoreNode` in
a package, because it replaces the one of the base.

## Package-specific overrides

Add them in the merge object, not the base:

```ts ignore
export default defineConfig(mergeConfig(defaultConfig, {
    test: {
        globalSetup: [import.meta.resolve('@radoslavirha/config-vitest/mongo-setup')],
        coverage: {
            exclude: ['src/models/**', 'src/test/**', 'src/types/**']
        }
    }
}));
```

- Packages with Ts.ED DI models or test helpers exclude `src/models`, `src/test`, `src/types`
  from coverage — decorated declarations have no meaningful branches to cover.
- Packages touching MongoDB add the `@radoslavirha/config-vitest/mongo-setup` `globalSetup`,
  resolved through `import.meta.resolve` so it works from both source and build output. Add
  `@testcontainers/mongodb` as a dev dependency next to it (optional peer of this package).
- That setup starts `mongo:8.2` — the major production runs — and writes the connection
  string to `process.env.MONGO_URL`. `TestContainersMongo` from `@tsed/testcontainers-mongo`
  reads the same variable, so its helpers keep working. `MONGO_TEST_IMAGE=mongo:<tag>`
  overrides the image.
- Never use `@tsed/testcontainers-mongo/vitest/setup` as the `globalSetup`: it starts
  `mongo:6.0.1`, two majors behind production. Keep that package only for its
  `TestContainersMongo` helpers.
- The container needs **Docker running** wherever those tests run — check with `docker info`;
  without it the setup fails before any test starts.

## How TypeScript is compiled

There is no SWC plugin: Vite's Oxc transform compiles specs and reads `experimentalDecorators`,
`emitDecoratorMetadata` and `useDefineForClassFields` from the package's `tsconfig.json`. A
Ts.ED package must extend `tsconfig.tsed.json`, or its specs run without decorator metadata.
A package on `tsconfig.node.json` gets standard class fields: a declared-but-unset field is an
own key holding `undefined`, so assert on values, not on `Object.keys`.

Never edit the shared base config to satisfy one package. If a change genuinely belongs to
every package, change the base deliberately and release it.
