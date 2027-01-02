# @radoslavirha/config-eslint

## 0.6.2

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.

## 0.6.1

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.

## 0.6.0

### Minor Changes

- [#520](https://github.com/radoslavirha/toolkit-hub/pull/520) [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `@stylistic/list-style` replaces the rules `array-bracket-spacing` and `object-curly-spacing`, which ESLint Stylistic
  deprecated. New with it: the items of an object or array stand either all on one line or each on its own line.
  `comma-spacing` is on too. `eslint --fix` corrects both, so run it after the update. Calls, parameters and type parameters
  are not checked.
  
  `@stylistic/eslint-plugin` is 6.1.1.

### Patch Changes

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.

## 0.5.4

### Patch Changes

- [#498](https://github.com/radoslavirha/toolkit-hub/pull/498) [`43d1514`](https://github.com/radoslavirha/toolkit-hub/commit/43d1514b52c3284b9b38c07f63c4745a8b39f7e7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Remove the export `./toolkit`, which pointed to a file that is not in the package. The rules are in `@radoslavirha/utils/eslint`.

## 0.5.3

### Patch Changes

- [#493](https://github.com/radoslavirha/toolkit-hub/pull/493) [`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.53.2, mongoose 9.13.6 (security), eslint 10.17.0, typescript-eslint 8.77.0, @stylistic/eslint-plugin 6.1.0, vitest and @vitest/coverage-v8 5.1.2, @testcontainers/mongodb 12.2.3, tsdown 0.23.11.
  
  `@stylistic/eslint-plugin` 6 is stricter: `indent` now also checks the indentation of property values, so `eslint --fix` may be needed after the update.

## 0.5.2

### Patch Changes

- [#441](https://github.com/radoslavirha/toolkit-hub/pull/441) [`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.46.2, eslint 10.14.0, typescript-eslint 8.72.1, vitest and @vitest/coverage-v8 5.1.0, @swc/core 1.16.22, @swc/helpers 0.5.24, tsdown 0.23.7, tslib 2.9.1, mongoose 9.12.0, body-parser 2.4.0.

## 0.5.1

### Patch Changes

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.5.0

### Minor Changes

- [#365](https://github.com/radoslavirha/toolkit-hub/pull/365) [`64c3695`](https://github.com/radoslavirha/toolkit-hub/commit/64c36952efb7e4eb07d37356b498d69627e17eca) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Add opt-in `@radoslavirha/config-eslint/nullable` rules that catch Ts.ED null-modelling traps: bare `@Property()` or one-argument `@CollectionOf` on `X | null`, `@Allow(null)`, `@Nullable(Array)`, and (via `storageDtoRules`) `@Nullable` on scalars in storage DTOs.

### Patch Changes

- [#312](https://github.com/radoslavirha/toolkit-hub/pull/312) [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Agent skills only, no runtime code changed: name the Docker prerequisite for MongoDB testcontainers, add run-fix-rerun loops after linting, add an entity checklist to tsed-mongoose, inline the redaction selector syntax instead of pointing at the README, and stop stating section counts that had drifted.

## 0.4.10

### Patch Changes

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.9

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm

## 0.4.8

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.7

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

## 0.4.6

### Patch Changes

- [#169](https://github.com/radoslavirha/toolkit-hub/pull/169) [`d7027b5`](https://github.com/radoslavirha/toolkit-hub/commit/d7027b5faf5a442d2d805428b75861d138ce6679) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Document that the toolkit reuse rules ship from `@radoslavirha/utils/eslint` rather than from this package, so a rule and the method it recommends are always released together.

## 0.4.5

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`f8354e9`](https://github.com/radoslavirha/toolkit-hub/commit/f8354e9138ebc1debdfeb42b03a7ffd3282e871b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-types` names the four helpers and what each is for, including why `EnumDictionary` is worth reaching for (it makes a lookup exhaustive, which `Record<string, T>` does not).
  
  The `config-*` skills cover the thin-wrapper pattern each package follows: spreading the shared ESLint flat config rather than nesting it, merging the vitest base rather than replacing it, spreading the tsdown configs, and choosing the right tsconfig base — including that a Ts.ED package extending `tsconfig.node.json` compiles but loses decorator metadata, so DI fails at runtime.

## 0.4.4

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.3

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.4.2

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

## 0.4.1

### Patch Changes

- [`06f6b7d`](https://github.com/radoslavirha/toolkit-hub/commit/06f6b7d20082b135e4d26427565ff84e28fa4885) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

## 0.3.10

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

## 0.3.9

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.8

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

## 0.3.7

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.6

### Patch Changes

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.5

### Patch Changes

- [`bf371d2`](https://github.com/radoslavirha/toolkit-hub/commit/bf371d2c3e01bf186d628703bb346375607af118) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.3.4

### Patch Changes

- [`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.3

### Patch Changes

- [`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.2

### Patch Changes

- [`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update docs, dependencies

## 0.3.1

### Patch Changes

- [`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.0

### Minor Changes

- [`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements, documentation

## 0.2.2

### Patch Changes

- [`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4) Thanks [@radoslavirha](https://github.com/radoslavirha)! - CI fixes

## 0.2.1

### Patch Changes

- [`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

## 0.2.0

### Minor Changes

- [`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

## 0.1.3

### Patch Changes

- [`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated vulnerable libraries

## 0.1.2

### Patch Changes

- [`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peerDependencies

## 0.1.1

### Patch Changes

- [`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update libraries

## 0.1.0

### Minor Changes

- [`90d1c89`](https://github.com/radoslavirha/toolkit-hub/commit/90d1c891af365e4b60d6ef6c50b0b96ba1296206) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Node.js to 22.14.0

## 0.0.5

### Patch Changes

- [`8859f2f`](https://github.com/radoslavirha/toolkit-hub/commit/8859f2fef7734c46c6090d7a659868cb1b8a7a52) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Correctly install stylistic package

## 0.0.4

### Patch Changes

- [`f984792`](https://github.com/radoslavirha/toolkit-hub/commit/f9847928c3aa736324142bf489971ef82aeb6b7d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Test update

## 0.0.3

### Patch Changes

- [`9df139b`](https://github.com/radoslavirha/toolkit-hub/commit/9df139b53fd5d0c301d1be11e04d6e3aa78ef311) Thanks [@radoslavirha](https://github.com/radoslavirha)! - ESM export

## 0.0.2

### Patch Changes

- [`c9da3ee`](https://github.com/radoslavirha/toolkit-hub/commit/c9da3eebe87d7794304cec83c000964ce3345f44) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Release process
