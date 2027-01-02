# @radoslavirha/tsed-configuration

## 0.12.4

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/tsed-common@0.7.10
  - @radoslavirha/utils@0.12.2

## 0.12.3

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/utils@0.12.1
  - @radoslavirha/tsed-common@0.7.9

## 0.12.2

### Patch Changes

- [#536](https://github.com/radoslavirha/toolkit-hub/pull/536) [`a4f5486`](https://github.com/radoslavirha/toolkit-hub/commit/a4f548609a29706c32d14cd9facac9ac6d90f7ff) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - The schema now receives the merged configuration files as a plain object, so a root-level `z.preprocess` that guards on a plain object, or a root `z.record`, is no longer skipped or rejected.
- Updated dependencies []:
  - @radoslavirha/utils@0.12.0
  - @radoslavirha/tsed-common@0.7.8

## 0.12.1

### Patch Changes

- [#516](https://github.com/radoslavirha/toolkit-hub/pull/516) [`dd6a8e2`](https://github.com/radoslavirha/toolkit-hub/commit/dd6a8e23e8dc7617716e4e577b82dc5e41567748) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The description of `errorDetails` says what an unexpected error answers with when the setting is off: name and message of
  its HTTP status. A generated document that repeats the description changes with it.

- [#520](https://github.com/radoslavirha/toolkit-hub/pull/520) [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.5. Path parameters taken as a model (`@PathParams() params: Model`) are now validated: a value that
  does not match the model answers 400 instead of 500.

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/tsed-common@0.7.8
  - @radoslavirha/utils@0.12.0

## 0.12.0

### Minor Changes

- [#505](https://github.com/radoslavirha/toolkit-hub/pull/505) [`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - **Breaking:**
  
  - `errorDetails` is a new boolean at the top level of the configuration, `false` by default. `@radoslavirha/tsed-platform` reads it. A `CONFIGURATION.md` rendered from the schema gets a new row, so write it anew with `vitest -u`.
  - A validation error names the path and the rule, and no longer the rejected value. This comes with the `ajv` key of `getServerDefaultConfig()`; a service that sets `ajv` itself replaces it.
  - `ConfigProvider.isTest` is removed. Add a key to your schema for behaviour that differs.
  - `ConfigProvider.server` no longer contains `envs`. Use `ConfigProvider.envs`.
  - `@tsed/ajv` is a new peer dependency.

- [#505](https://github.com/radoslavirha/toolkit-hub/pull/505) [`33d2039`](https://github.com/radoslavirha/toolkit-hub/commit/33d203986d7b93292f5dd756f1e3b23e9d186288) Thanks [@radoslavirha](https://github.com/radoslavirha)! - **Breaking:** `getHelmetDefaultDirectives` allows scripts from the own origin and inline scripts, no longer from every `https:` address, and images no longer from `validator.swagger.io`. Add the hosts your pages load from.

### Patch Changes

- Updated dependencies [[`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/utils@0.11.1
  - @radoslavirha/tsed-common@0.7.7

## 0.11.8

### Patch Changes

- [#498](https://github.com/radoslavirha/toolkit-hub/pull/498) [`c1f45b7`](https://github.com/radoslavirha/toolkit-hub/commit/c1f45b779b97f07012fc7aeaa5b8d750217a4a59) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The skill says that `NODE_ENV` only picks the configuration file, and no longer suggests branching on `isTest`. No runtime code changed.
- Updated dependencies []:
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/tsed-common@0.7.6

## 0.11.7

### Patch Changes

- [#493](https://github.com/radoslavirha/toolkit-hub/pull/493) [`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.53.2, mongoose 9.13.6 (security), eslint 10.17.0, typescript-eslint 8.77.0, @stylistic/eslint-plugin 6.1.0, vitest and @vitest/coverage-v8 5.1.2, @testcontainers/mongodb 12.2.3, tsdown 0.23.11.
  
  `@stylistic/eslint-plugin` 6 is stricter: `indent` now also checks the indentation of property values, so `eslint --fix` may be needed after the update.
- Updated dependencies [[`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2)]:
  - @radoslavirha/tsed-common@0.7.6
  - @radoslavirha/utils@0.11.0

## 0.11.6

### Patch Changes

- [#488](https://github.com/radoslavirha/toolkit-hub/pull/488) [`38bbd2d`](https://github.com/radoslavirha/toolkit-hub/commit/38bbd2d680f2fe2139f2b6f09d5adde3b025fe6d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.0.
- Updated dependencies [[`38bbd2d`](https://github.com/radoslavirha/toolkit-hub/commit/38bbd2d680f2fe2139f2b6f09d5adde3b025fe6d)]:
  - @radoslavirha/tsed-common@0.7.5

## 0.11.5

### Patch Changes

- [#460](https://github.com/radoslavirha/toolkit-hub/pull/460) [`39d1e11`](https://github.com/radoslavirha/toolkit-hub/commit/39d1e11b9ade5f5274e8cfe2cf6dcfb0ad6c4037) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - ConfigDocs no longer marks an `enabled` toggle as required when its `false` variant leaves it optional.

## 0.11.4

### Patch Changes

- [#471](https://github.com/radoslavirha/toolkit-hub/pull/471) [`7c9fbe5`](https://github.com/radoslavirha/toolkit-hub/commit/7c9fbe5558e1ba4522260e1926d5b2346eb0af9a) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - ConfigDocs keeps an intersection member's description when a later member has none.
- Updated dependencies []:
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/tsed-common@0.7.4

## 0.11.3

### Patch Changes

- [#448](https://github.com/radoslavirha/toolkit-hub/pull/448) [`b9aacf7`](https://github.com/radoslavirha/toolkit-hub/commit/b9aacf75a3dd1898588a42e668fe52d620020127) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - ConfigDocs now HTML-escapes description text outside code spans, so placeholders like `api.<domain>` are no longer stripped as HTML tags when rendered.

- [#450](https://github.com/radoslavirha/toolkit-hub/pull/450) [`13d912b`](https://github.com/radoslavirha/toolkit-hub/commit/13d912b30637d6036662ded02510670f0360e03d) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - ConfigDocs prints a union of scalars and arrays of scalars inline, and renders the item keys of an array-of-objects union variant instead of saying "see below" with nothing below.

- [#454](https://github.com/radoslavirha/toolkit-hub/pull/454) [`0570ad5`](https://github.com/radoslavirha/toolkit-hub/commit/0570ad506eea2ef455bd4d2712f11c1e2f0ca6cf) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - ConfigDocs: the minimal example of a collapsed `enabled` toggle now uses `true`, matching the keys it lists, instead of `false`.

- [#461](https://github.com/radoslavirha/toolkit-hub/pull/461) [`cbc4162`](https://github.com/radoslavirha/toolkit-hub/commit/cbc4162e3fdee8c9d5e5be4811e4bc7f98d0a5c7) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - ConfigDocs keeps the description set on an intersection instead of replacing it with a member's description.

## 0.11.2

### Patch Changes

- [#464](https://github.com/radoslavirha/toolkit-hub/pull/464) [`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Builds now emit decorator metadata (`design:type`, `design:paramtypes`), matching what the specs already compiled with. The unused `@swc/helpers` dependency is removed from `tsed-common`, `tsed-mongoose` and `tsed-swagger`.
- Updated dependencies [[`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b)]:
  - @radoslavirha/tsed-common@0.7.4
  - @radoslavirha/utils@0.11.0

## 0.11.1

### Patch Changes

- [#445](https://github.com/radoslavirha/toolkit-hub/pull/445) [`ca33503`](https://github.com/radoslavirha/toolkit-hub/commit/ca33503753b7264606f9197ca168ad4ec31d3808) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `ConfigDocs.render` collapses at every depth instead of only the direct children of a section, with one rule and no size limit: every object-like child (a plain object, or the items of an array or map) gets its own closed `<details>` block, and the parent table keeps the child's own row. A union of objects is a closed `<details>` block summarised as `<key>: one of N`, and each of its variants is a closed block of its own. A union is printed in full wherever it occurs; the "same shapes as described above" back-reference is gone. A section's own table is never collapsed. Each `<details>` body is wrapped in a `<blockquote>`, which indents nested levels. A `CONFIGURATION.md` pinned by a file snapshot must be regenerated with `vitest -u`.

## 0.11.0

### Minor Changes

- [#443](https://github.com/radoslavirha/toolkit-hub/pull/443) [`8f90d8f`](https://github.com/radoslavirha/toolkit-hub/commit/8f90d8f31a0aa50542376fe607fa1bd35b2b87b8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `ConfigDocs.render` output is now collapsible on GitHub. Each variant of a union is a closed `<details>` block instead of a heading; the `one of N` union heading stays visible. When two or more direct children of a top-level section expand into keys of their own (an object, a map or an array of objects), each child gets its own closed block holding its table and its unions, instead of one long section table with every union after it. New option `collapseSections` (default `false`) also folds every top-level section's body. A `CONFIGURATION.md` pinned by a file snapshot must be regenerated with `vitest -u`.

## 0.10.1

### Patch Changes

- [#441](https://github.com/radoslavirha/toolkit-hub/pull/441) [`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.46.2, eslint 10.14.0, typescript-eslint 8.72.1, vitest and @vitest/coverage-v8 5.1.0, @swc/core 1.16.22, @swc/helpers 0.5.24, tsdown 0.23.7, tslib 2.9.1, mongoose 9.12.0, body-parser 2.4.0.
- Updated dependencies [[`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388)]:
  - @radoslavirha/tsed-common@0.7.3
  - @radoslavirha/utils@0.11.0

## 0.10.0

### Minor Changes

- [#438](https://github.com/radoslavirha/toolkit-hub/pull/438) [`f06ba60`](https://github.com/radoslavirha/toolkit-hub/commit/f06ba604d264b1daecc7a1c853e150ee2b8a1411) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Add `ConfigDocs.render(schema, { title })`, which turns a configuration schema into a human-readable Markdown reference, and describe the `BaseConfig` and `ServerConfig` fields with `.describe()` so they appear in it.

### Patch Changes

- Updated dependencies [[`28ac521`](https://github.com/radoslavirha/toolkit-hub/commit/28ac521269f5897e5a8f2a7c2f7c088e43f21a4d), [`9b3cbcf`](https://github.com/radoslavirha/toolkit-hub/commit/9b3cbcf7e28b38dbef725b71de9049032af9aa32), [`8c3d5e2`](https://github.com/radoslavirha/toolkit-hub/commit/8c3d5e268fe0dd709b2ca3a820c32b85578337a1), [`28ac521`](https://github.com/radoslavirha/toolkit-hub/commit/28ac521269f5897e5a8f2a7c2f7c088e43f21a4d)]:
  - @radoslavirha/tsed-common@0.7.2
  - @radoslavirha/utils@0.11.0

## 0.9.4

### Patch Changes

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`435b661`](https://github.com/radoslavirha/toolkit-hub/commit/435b6610f5cfac388939a9f7c13a1b2c3b44658d), [`7b17683`](https://github.com/radoslavirha/toolkit-hub/commit/7b176837702cc0288d20756587fc268aa74c8388), [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1)]:
  - @radoslavirha/utils@0.10.1
  - @radoslavirha/tsed-common@0.7.1

## 0.9.3

### Patch Changes

- [#307](https://github.com/radoslavirha/toolkit-hub/pull/307) [`84749f1`](https://github.com/radoslavirha/toolkit-hub/commit/84749f14611b1a947521da7943491dcc9714e864) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `ServerConfig` now accepts `httpPort` supplied as a numeric string, so mapping `PORT` through `custom-environment-variables.json` no longer fails validation at startup.
- Updated dependencies [[`b6d77ac`](https://github.com/radoslavirha/toolkit-hub/commit/b6d77acb9b673e86ad0c26bd63603877d925d41c), [`49d9a1e`](https://github.com/radoslavirha/toolkit-hub/commit/49d9a1e953f92612dcd1d44908811f4945696675), [`9d2a763`](https://github.com/radoslavirha/toolkit-hub/commit/9d2a76339474e8842a743651cd474be164d10b72), [`18615e6`](https://github.com/radoslavirha/toolkit-hub/commit/18615e60439f1a35b3b01fc6c9b3174d92a77d18), [`126c4b7`](https://github.com/radoslavirha/toolkit-hub/commit/126c4b7fb387cd4e811c6a5581ec5a1e31461c71), [`f753994`](https://github.com/radoslavirha/toolkit-hub/commit/f753994504a9f402891b39622b8c93b398ed8f81), [`b30fdb9`](https://github.com/radoslavirha/toolkit-hub/commit/b30fdb9778c20591e5b938345e11294015b3efde), [`bb790e0`](https://github.com/radoslavirha/toolkit-hub/commit/bb790e031412a8d1bcbc88065ae774c4e6821b8e), [`6f4848f`](https://github.com/radoslavirha/toolkit-hub/commit/6f4848f3b7de68ce3786b79a16f35808f680ac32), [`587cfcd`](https://github.com/radoslavirha/toolkit-hub/commit/587cfcd38efce491c81b1cc2fccb5a93459a6b23), [`950976d`](https://github.com/radoslavirha/toolkit-hub/commit/950976d5c15a9bfeb307e95919798852c871c7c8), [`5b9fff3`](https://github.com/radoslavirha/toolkit-hub/commit/5b9fff36bbc453947bc3fdab6322f8e68d5179f2), [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42)]:
  - @radoslavirha/tsed-common@0.7.0
  - @radoslavirha/utils@0.10.0

## 0.9.2

### Patch Changes

- [#277](https://github.com/radoslavirha/toolkit-hub/pull/277) [`5ca942c`](https://github.com/radoslavirha/toolkit-hub/commit/5ca942cfe04b8f7c07983e75f98f106cbd5c0d7a) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - The `using-tsed-configuration` skill no longer claims `BaseConfig` carries `version` and `description`; they come from `package.json`.

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`2b5679a`](https://github.com/radoslavirha/toolkit-hub/commit/2b5679a3d30ee4dfa9db9d0ea4da73241a12ba46), [`c15879b`](https://github.com/radoslavirha/toolkit-hub/commit/c15879b40409decebf6ce44638151ef6ca3b8778), [`14f4409`](https://github.com/radoslavirha/toolkit-hub/commit/14f4409812be67337859b9389438a3b6c1c5493b), [`5d8ff50`](https://github.com/radoslavirha/toolkit-hub/commit/5d8ff5039f3fd492a2be2f931f96d4789970e16c), [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb)]:
  - @radoslavirha/utils@0.9.5
  - @radoslavirha/tsed-common@0.6.1

## 0.9.1

### Patch Changes

- Updated dependencies [[`eee3673`](https://github.com/radoslavirha/toolkit-hub/commit/eee3673b6486ce94e4d2e44a5c12f0c4c2321bb0), [`c5b57c6`](https://github.com/radoslavirha/toolkit-hub/commit/c5b57c627321ba0b10c11a5004a405f91c6a4d99), [`83d64e2`](https://github.com/radoslavirha/toolkit-hub/commit/83d64e2b42a14c34146dab90b686c11f92dc9aeb)]:
  - @radoslavirha/utils@0.9.4
  - @radoslavirha/tsed-common@0.6.0

## 0.9.0

### Minor Changes

- [#230](https://github.com/radoslavirha/toolkit-hub/pull/230) [`0a40938`](https://github.com/radoslavirha/toolkit-hub/commit/0a40938caf4ea5291fd7fc8279a9f76cfac45735) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `.env` files are no longer loaded. Environment variables come from `process.env` only, so `envs` and `config` (`NODE_ENV`, `custom-environment-variables.json`) always agree. Set variables in whatever starts the process instead of a `.env` file.

### Patch Changes

- Updated dependencies [[`13ca524`](https://github.com/radoslavirha/toolkit-hub/commit/13ca52450814163eb5f694f1cc9b7b4d98f4f6c8), [`ad3a682`](https://github.com/radoslavirha/toolkit-hub/commit/ad3a682a226c392fe7b649306971bf8185c07520), [`c033bdb`](https://github.com/radoslavirha/toolkit-hub/commit/c033bdbc0664285f0a9b578787727625e616744b)]:
  - @radoslavirha/utils@0.9.3
  - @radoslavirha/tsed-common@0.5.11

## 0.8.7

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm
- Updated dependencies [[`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad)]:
  - @radoslavirha/tsed-common@0.5.10
  - @radoslavirha/utils@0.9.2

## 0.8.6

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686)]:
  - @radoslavirha/tsed-common@0.5.9
  - @radoslavirha/utils@0.9.1

## 0.8.5

### Patch Changes

- [#178](https://github.com/radoslavirha/toolkit-hub/pull/178) [`9be3b74`](https://github.com/radoslavirha/toolkit-hub/commit/9be3b74e90b7124a0812e0191b0b0f084dbbe6cc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Move the Ts.ED catalog to 8.38.2 and stop routing `Platform.bootstrap` through `PlatformExpress.bootstrap(settings)`.
  
  Ts.ED 8.38.2 funnels both `bootstrap()` overloads through `PlatformBuilder.options()`, which tells a root module from a settings object with `isClass()`. That helper returns `true` for plain objects — it only rejects `Object` itself — so a settings-only call is read as a root module and every key, `rootModule` included, is discarded. `Platform.bootstrap` now builds the `PlatformBuilder` directly, which is what the adapter did up to 8.38.0.
- Updated dependencies [[`9be3b74`](https://github.com/radoslavirha/toolkit-hub/commit/9be3b74e90b7124a0812e0191b0b0f084dbbe6cc)]:
  - @radoslavirha/tsed-common@0.5.8
  - @radoslavirha/utils@0.9.0

## 0.8.4

### Patch Changes

- [`6905e0c`](https://github.com/radoslavirha/toolkit-hub/commit/6905e0c9f25b10bf534d105b0114600eea9f0e92) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Align `Platform.bootstrap` with the Ts.ED 8.38 `rootModule` API
  
  **Breaking:** `Platform.bootstrap` now takes settings only — pass the server class as `rootModule` inside `ServerConfiguration`, the shape Ts.ED 8.38 documents:
  
  ```ts
  // before
  const platform = await Platform.bootstrap(Server, configuration);
  
  // after
  const platform = await Platform.bootstrap({ rootModule: Server, ...configuration });
  ```
  
  **Breaking:** `Platform` no longer extends `PlatformExpress`. It never used the inheritance — the adapter comes from the settings — and the single-argument signature is incompatible with the base class static side. Inherited members such as `Platform.create()` are gone; use `PlatformExpress` directly if you need them.
  
  `@tsed/platform-express@8.38.0` added a `bootstrap(settings)` overload, which made the previous two-argument override an invalid static-side override (`TS2417`).
  
  Also bumps `config` to 5.0.1, `typescript-eslint` to 8.67.0 and `unplugin-swc` to 1.5.11.
- Updated dependencies []:
  - @radoslavirha/utils@0.9.0
  - @radoslavirha/tsed-common@0.5.7

## 0.8.3

### Patch Changes

- Updated dependencies [[`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a)]:
  - @radoslavirha/utils@0.9.0
  - @radoslavirha/tsed-common@0.5.7

## 0.8.2

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`5d796c2`](https://github.com/radoslavirha/toolkit-hub/commit/5d796c25881ac3aa34a962a8fc50f955307f0a90) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Document where configuration values come from in the `using-tsed-configuration` skill: the `config/` file layout and the `default.json` → `{NODE_ENV}.json` → environment variable load order, with guidance on which layer a value belongs in.

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`92ff78d`](https://github.com/radoslavirha/toolkit-hub/commit/92ff78d0b6f78d17a172871f2353f523040b51aa) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-tsed-configuration` covers extending the `BaseConfig` Zod schema, deriving the type with `z.infer` rather than hand-writing it, the `ConfigProvider` subclass and its typed accessors, and why configuration is resolved through the injector instead of constructed.
  
  `using-tsed-common` covers `BaseModel`, the `Serializer` wrapper that makes the target type a required argument, and choosing between `JSONSchemaValidator` and `ZodValidator`.
  
  Also corrects `ConfigProvider`'s JSDoc example, which imported and extended a `BaseConfigSchema` export that does not exist — the schema is exported as `BaseConfig`.
- Updated dependencies [[`92ff78d`](https://github.com/radoslavirha/toolkit-hub/commit/92ff78d0b6f78d17a172871f2353f523040b51aa)]:
  - @radoslavirha/tsed-common@0.5.6
  - @radoslavirha/utils@0.8.6

## 0.8.1

### Patch Changes

- Updated dependencies [[`086e150`](https://github.com/radoslavirha/toolkit-hub/commit/086e150cb25fe2aa84cb097a212547014f36acc8)]:
  - @radoslavirha/utils@0.8.5
  - @radoslavirha/tsed-common@0.5.5

## 0.8.0

### Minor Changes

- [`f7431d9`](https://github.com/radoslavirha/toolkit-hub/commit/f7431d9ed18e3dbb90d59709c3ea3a95c5dd7a28) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `getServerDefaultConfig()` now defaults `logger.ignoreUrlPatterns` to
  `['^/health(/|$)', '^/healthz$']`, suppressing `@tsed/platform-log-request`'s `request.end`
  line for Kubernetes probe endpoints. The `@radoslavirha/tsed-logger` emitter is a separate
  one, suppressed for the same paths by its `logger.requests.ignorePaths` default.

  An app that sets its own `logger` key in `@Configuration` overrides this wholesale, as with
  every other key returned by this helper.

## 0.7.4

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

- Updated dependencies [[`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316)]:
  - @radoslavirha/utils@0.8.4
  - @radoslavirha/tsed-common@0.5.4

## 0.7.3

### Patch Changes

- Updated dependencies [[`57a17b4`](https://github.com/radoslavirha/toolkit-hub/commit/57a17b4381c427fd71b22a8aceaedc33568f8f1f)]:
  - @radoslavirha/utils@0.8.3
  - @radoslavirha/tsed-common@0.5.3

## 0.7.2

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7), [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255)]:
  - @radoslavirha/utils@0.8.2
  - @radoslavirha/tsed-common@0.5.2

## 0.7.1

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

- Updated dependencies [[`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c)]:
  - @radoslavirha/utils@0.8.1
  - @radoslavirha/tsed-common@0.5.1

## 0.7.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

### Patch Changes

- Updated dependencies [[`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677)]:
  - @radoslavirha/utils@0.8.0
  - @radoslavirha/tsed-common@0.5.0

## 0.6.5

### Patch Changes

- [`f28bff1`](https://github.com/radoslavirha/toolkit-hub/commit/f28bff1f0d07877dde6cef04ef115f1dfe0f6599) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Build fixes

- Updated dependencies [[`f28bff1`](https://github.com/radoslavirha/toolkit-hub/commit/f28bff1f0d07877dde6cef04ef115f1dfe0f6599)]:
  - @radoslavirha/tsed-common@0.4.15
  - @radoslavirha/utils@0.7.7

## 0.6.4

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

- Updated dependencies [[`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b)]:
  - @radoslavirha/utils@0.7.7
  - @radoslavirha/tsed-common@0.4.14

## 0.6.3

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0)]:
  - @radoslavirha/utils@0.7.6
  - @radoslavirha/tsed-common@0.4.13

## 0.6.2

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

- Updated dependencies [[`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e)]:
  - @radoslavirha/utils@0.7.5
  - @radoslavirha/tsed-common@0.4.12

## 0.6.1

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`6cc8552`](https://github.com/radoslavirha/toolkit-hub/commit/6cc85522c56030ceb55c03bb29e378143e0f836c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger improvements

- Updated dependencies [[`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962)]:
  - @radoslavirha/utils@0.7.4
  - @radoslavirha/tsed-common@0.4.11

## 0.6.0

### Minor Changes

- [`8d9b7b5`](https://github.com/radoslavirha/toolkit-hub/commit/8d9b7b5f39ec183afa10a734b6d7d27e3deb9b40) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger implementation

## 0.5.9

### Patch Changes

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7)]:
  - @radoslavirha/utils@0.7.3
  - @radoslavirha/tsed-common@0.4.10

## 0.5.8

### Patch Changes

- [`bf371d2`](https://github.com/radoslavirha/toolkit-hub/commit/bf371d2c3e01bf186d628703bb346375607af118) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

- Updated dependencies []:
  - @radoslavirha/utils@0.7.2
  - @radoslavirha/tsed-common@0.4.9

## 0.5.7

### Patch Changes

- [`25c009f`](https://github.com/radoslavirha/toolkit-hub/commit/25c009f103ddb8b1745b52294e94704c45ae5aab) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix vitest config

- Updated dependencies [[`25c009f`](https://github.com/radoslavirha/toolkit-hub/commit/25c009f103ddb8b1745b52294e94704c45ae5aab)]:
  - @radoslavirha/utils@0.7.2
  - @radoslavirha/tsed-common@0.4.9

## 0.5.6

### Patch Changes

- [`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`bb3373a`](https://github.com/radoslavirha/toolkit-hub/commit/bb3373a6fd9fbeceb4fb44dd4a3dad3cc5d28f7e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve build

- Updated dependencies [[`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0), [`bb3373a`](https://github.com/radoslavirha/toolkit-hub/commit/bb3373a6fd9fbeceb4fb44dd4a3dad3cc5d28f7e)]:
  - @radoslavirha/utils@0.7.1
  - @radoslavirha/tsed-common@0.4.8

## 0.5.5

### Patch Changes

- Updated dependencies [[`0a541ba`](https://github.com/radoslavirha/toolkit-hub/commit/0a541ba997c106955e01146bf59cb37f5d06b0b7)]:
  - @radoslavirha/utils@0.7.0
  - @radoslavirha/tsed-common@0.4.7

## 0.5.4

### Patch Changes

- [`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c)]:
  - @radoslavirha/utils@0.6.1
  - @radoslavirha/tsed-common@0.4.6

## 0.5.3

### Patch Changes

- Updated dependencies [[`fff3c81`](https://github.com/radoslavirha/toolkit-hub/commit/fff3c81c691014fdd2366f40be97e8cd5f9c695e)]:
  - @radoslavirha/utils@0.6.0
  - @radoslavirha/tsed-common@0.4.5

## 0.5.2

### Patch Changes

- [`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update docs, dependencies

- Updated dependencies [[`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3)]:
  - @radoslavirha/utils@0.5.2
  - @radoslavirha/tsed-common@0.4.4

## 0.5.1

### Patch Changes

- [`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932)]:
  - @radoslavirha/utils@0.5.1
  - @radoslavirha/tsed-common@0.4.3

## 0.5.0

### Minor Changes

- [`80701b9`](https://github.com/radoslavirha/toolkit-hub/commit/80701b952c214527123b8299b949107fedaa20c8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Use Zod validator

### Patch Changes

- Updated dependencies [[`b97d4d8`](https://github.com/radoslavirha/toolkit-hub/commit/b97d4d847c06dfbdff38aea739a224c36ebc7ff5)]:
  - @radoslavirha/tsed-common@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [[`b9a6fe2`](https://github.com/radoslavirha/toolkit-hub/commit/b9a6fe200a0452ee6cffa1619f876dd95c3044ba)]:
  - @radoslavirha/utils@0.5.0
  - @radoslavirha/tsed-common@0.4.1

## 0.4.0

### Minor Changes

- [`5253d54`](https://github.com/radoslavirha/toolkit-hub/commit/5253d547d88584bab2565121cefd407cdcf0cac1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New JSONSchemaValidator in @radoslavirha/tsed-common

### Patch Changes

- Updated dependencies [[`1e72ddf`](https://github.com/radoslavirha/toolkit-hub/commit/1e72ddf56b4d95d06d60519f1cfb52a6f1a9a898), [`5253d54`](https://github.com/radoslavirha/toolkit-hub/commit/5253d547d88584bab2565121cefd407cdcf0cac1)]:
  - @radoslavirha/utils@0.4.0
  - @radoslavirha/tsed-common@0.4.0

## 0.3.0

### Minor Changes

- [`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements, documentation

### Patch Changes

- Updated dependencies [[`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef)]:
  - @radoslavirha/utils@0.3.0

## 0.2.2

### Patch Changes

- [`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4) Thanks [@radoslavirha](https://github.com/radoslavirha)! - CI fixes

- Updated dependencies [[`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4)]:
  - @radoslavirha/utils@0.2.2

## 0.2.1

### Patch Changes

- [`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

- Updated dependencies [[`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b)]:
  - @radoslavirha/utils@0.2.1

## 0.2.0

### Minor Changes

- [`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

### Patch Changes

- Updated dependencies [[`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06)]:
  - @radoslavirha/utils@0.2.0

## 0.1.7

### Patch Changes

- [`64895df`](https://github.com/radoslavirha/toolkit-hub/commit/64895dfde44d470cc82604a5a60d29e61d8e297e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements

## 0.1.6

### Patch Changes

- [`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated vulnerable libraries

- Updated dependencies [[`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc)]:
  - @radoslavirha/utils@0.1.4

## 0.1.5

### Patch Changes

- [`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peerDependencies

- Updated dependencies [[`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af)]:
  - @radoslavirha/utils@0.1.3

## 0.1.4

### Patch Changes

- [`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update libraries

- Updated dependencies [[`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038)]:
  - @radoslavirha/utils@0.1.2

## 0.1.3

### Patch Changes

- [`72c38aa`](https://github.com/radoslavirha/toolkit-hub/commit/72c38aaa16e0d47f8d307b9b36bf07f56395507d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Make ConfigProvider injectable

## 0.1.2

### Patch Changes

- [`a4dfc8e`](https://github.com/radoslavirha/toolkit-hub/commit/a4dfc8e4be98cbfe92d5c686cdd3fe250a9c806b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New @radoslavirha/tsed-common and @radoslavirha/tsed-mongoose

- Updated dependencies [[`a4dfc8e`](https://github.com/radoslavirha/toolkit-hub/commit/a4dfc8e4be98cbfe92d5c686cdd3fe250a9c806b)]:
  - @radoslavirha/utils@0.1.1

## 0.1.1

### Patch Changes

- [`797409b`](https://github.com/radoslavirha/toolkit-hub/commit/797409b9c04a727a6b59bfcd90933dd2ff8abd49) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New @radoslavirha/tsed-swagger and @radoslavirha/types

## 0.1.0

### Minor Changes

- [`90d1c89`](https://github.com/radoslavirha/toolkit-hub/commit/90d1c891af365e4b60d6ef6c50b0b96ba1296206) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Node.js to 22.14.0

### Patch Changes

- Updated dependencies [[`90d1c89`](https://github.com/radoslavirha/toolkit-hub/commit/90d1c891af365e4b60d6ef6c50b0b96ba1296206)]:
  - @radoslavirha/utils@0.1.0

## 0.0.9

### Patch Changes

- Updated dependencies [[`3e3426e`](https://github.com/radoslavirha/toolkit-hub/commit/3e3426e9c1e24ce7c7434d3012b4f61ebd2a8562)]:
  - @radoslavirha/utils@0.0.6

## 0.0.8

### Patch Changes

- Updated dependencies [[`ae83c31`](https://github.com/radoslavirha/toolkit-hub/commit/ae83c315d49ea65e121841bc0a7e6b2bf3481c9c)]:
  - @radoslavirha/utils@0.0.5

## 0.0.7

### Patch Changes

- Updated dependencies [[`225f006`](https://github.com/radoslavirha/toolkit-hub/commit/225f00601852ac6e4fedfef036ed12665352f0c2)]:
  - @radoslavirha/utils@0.0.4

## 0.0.6

### Patch Changes

- Updated dependencies [[`8512c23`](https://github.com/radoslavirha/toolkit-hub/commit/8512c23b8ac5a9aae902a7ab9e0bd2421fa8998d)]:
  - @radoslavirha/utils@0.0.3

## 0.0.5

### Patch Changes

- [`9f3d09e`](https://github.com/radoslavirha/toolkit-hub/commit/9f3d09ef5b962331999fa469bc99b385b001d3d6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated Ts.ED to 8.4.6

## 0.0.4

### Patch Changes

- [`822187b`](https://github.com/radoslavirha/toolkit-hub/commit/822187badf3cdd0a7e1881a0ac4514006b530d3f) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve error message

## 0.0.3

### Patch Changes

- [`e4a4025`](https://github.com/radoslavirha/toolkit-hub/commit/e4a4025ff0837da3fa0d27014127eba44304952f) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Debug option and improved error

## 0.0.2

### Patch Changes

- [`a0f50e2`](https://github.com/radoslavirha/toolkit-hub/commit/a0f50e2a6505aabda26153b5e2f11d623fbb5952) Thanks [@radoslavirha](https://github.com/radoslavirha)! - new packages

- Updated dependencies [[`a0f50e2`](https://github.com/radoslavirha/toolkit-hub/commit/a0f50e2a6505aabda26153b5e2f11d623fbb5952)]:
  - @radoslavirha/utils@0.0.2
