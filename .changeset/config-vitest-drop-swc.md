---
"@radoslavirha/config-vitest": minor
---

Drop the SWC plugin: Vite 8's Oxc transform now compiles specs and reads `experimentalDecorators`, `emitDecoratorMetadata` and `useDefineForClassFields` from the package's `tsconfig.json`. `unplugin-swc` is no longer a dependency and `@swc/core` no longer a peer dependency; remove both from consumers. A Ts.ED package must extend `tsconfig.tsed.json` (which now emits decorator metadata), or its specs run without it. A package on `tsconfig.node.json` now gets standard class fields in tests: a declared-but-unset field is an own key holding `undefined`.
