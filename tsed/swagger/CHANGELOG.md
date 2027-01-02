# @radoslavirha/tsed-swagger

## 9.2.7

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/tsed-configuration@0.12.4
  - @radoslavirha/tsed-logger@0.8.8
  - @radoslavirha/tsed-platform@8.0.5
  - @radoslavirha/types@0.4.13
  - @radoslavirha/utils@0.12.2

## 9.2.6

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/types@0.4.12
  - @radoslavirha/utils@0.12.1
  - @radoslavirha/tsed-configuration@0.12.3
  - @radoslavirha/tsed-logger@0.8.7
  - @radoslavirha/tsed-platform@8.0.4

## 9.2.5

### Patch Changes

- Updated dependencies [[`a4f5486`](https://github.com/radoslavirha/toolkit-hub/commit/a4f548609a29706c32d14cd9facac9ac6d90f7ff)]:
  - @radoslavirha/tsed-configuration@0.12.2
  - @radoslavirha/tsed-platform@8.0.3
  - @radoslavirha/utils@0.12.0
  - @radoslavirha/tsed-logger@0.8.6

## 9.2.4

### Patch Changes

- [#529](https://github.com/radoslavirha/toolkit-hub/pull/529) [`93163d0`](https://github.com/radoslavirha/toolkit-hub/commit/93163d0189e3f405bda7ceb2338344bbaf68fe55) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Show the Swagger UI "Select a definition" dropdown when there is more than one document, so you can switch documents inside Swagger UI.

## 9.2.3

### Patch Changes

- Updated dependencies [[`f769bc7`](https://github.com/radoslavirha/toolkit-hub/commit/f769bc70b62b7ae871e046801af483b222d6c802)]:
  - @radoslavirha/tsed-platform@8.0.2

## 9.2.2

### Patch Changes

- Updated dependencies [[`574bac5`](https://github.com/radoslavirha/toolkit-hub/commit/574bac52ec2f3c7117cca5bfb0773fae548c38ee), [`8aeff28`](https://github.com/radoslavirha/toolkit-hub/commit/8aeff2859f302ad7e7704b8041fd3e230e44b3b1), [`b41a917`](https://github.com/radoslavirha/toolkit-hub/commit/b41a91794ff590d44957ae3ddffa5b89d8f5d693)]:
  - @radoslavirha/tsed-platform@8.0.1

## 9.2.1

### Patch Changes

- [#520](https://github.com/radoslavirha/toolkit-hub/pull/520) [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.5. Path parameters taken as a model (`@PathParams() params: Model`) are now validated: a value that
  does not match the model answers 400 instead of 500.

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`dd6a8e2`](https://github.com/radoslavirha/toolkit-hub/commit/dd6a8e23e8dc7617716e4e577b82dc5e41567748), [`dd6a8e2`](https://github.com/radoslavirha/toolkit-hub/commit/dd6a8e23e8dc7617716e4e577b82dc5e41567748), [`b4f7fb5`](https://github.com/radoslavirha/toolkit-hub/commit/b4f7fb5b6f83267a445fb973a06cac429bc3cc5a), [`89293ab`](https://github.com/radoslavirha/toolkit-hub/commit/89293abedfa659970254dc80e8eae72595a4ca65), [`dd6a8e2`](https://github.com/radoslavirha/toolkit-hub/commit/dd6a8e23e8dc7617716e4e577b82dc5e41567748), [`dd6a8e2`](https://github.com/radoslavirha/toolkit-hub/commit/dd6a8e23e8dc7617716e4e577b82dc5e41567748), [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/tsed-platform@8.0.0
  - @radoslavirha/tsed-configuration@0.12.1
  - @radoslavirha/tsed-logger@0.8.6
  - @radoslavirha/utils@0.12.0
  - @radoslavirha/types@0.4.11

## 9.2.0

### Minor Changes

- [#505](https://github.com/radoslavirha/toolkit-hub/pull/505) [`33d2039`](https://github.com/radoslavirha/toolkit-hub/commit/33d203986d7b93292f5dd756f1e3b23e9d186288) Thanks [@radoslavirha](https://github.com/radoslavirha)! - - `validatorUrl` of Swagger UI is `null` unless `swaggerUIOptions` sets it, so no online validator is called.
  - The landing page loads nothing from other hosts: it uses the font of the system and has no logo.

### Patch Changes

- Updated dependencies [[`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8), [`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8), [`33d2039`](https://github.com/radoslavirha/toolkit-hub/commit/33d203986d7b93292f5dd756f1e3b23e9d186288), [`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8), [`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/tsed-platform@7.0.0
  - @radoslavirha/tsed-configuration@0.12.0
  - @radoslavirha/tsed-logger@0.8.5
  - @radoslavirha/utils@0.11.1

## 9.1.29

### Patch Changes

- Updated dependencies [[`c1f45b7`](https://github.com/radoslavirha/toolkit-hub/commit/c1f45b779b97f07012fc7aeaa5b8d750217a4a59)]:
  - @radoslavirha/tsed-configuration@0.11.8
  - @radoslavirha/tsed-platform@6.0.14
  - @radoslavirha/types@0.4.10
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/tsed-logger@0.8.4

## 9.1.28

### Patch Changes

- [#493](https://github.com/radoslavirha/toolkit-hub/pull/493) [`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.53.2, mongoose 9.13.6 (security), eslint 10.17.0, typescript-eslint 8.77.0, @stylistic/eslint-plugin 6.1.0, vitest and @vitest/coverage-v8 5.1.2, @testcontainers/mongodb 12.2.3, tsdown 0.23.11.
  
  `@stylistic/eslint-plugin` 6 is stricter: `indent` now also checks the indentation of property values, so `eslint --fix` may be needed after the update.
- Updated dependencies [[`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2)]:
  - @radoslavirha/tsed-configuration@0.11.7
  - @radoslavirha/tsed-logger@0.8.4
  - @radoslavirha/tsed-platform@6.0.13
  - @radoslavirha/types@0.4.10
  - @radoslavirha/utils@0.11.0

## 9.1.27

### Patch Changes

- [#488](https://github.com/radoslavirha/toolkit-hub/pull/488) [`38bbd2d`](https://github.com/radoslavirha/toolkit-hub/commit/38bbd2d680f2fe2139f2b6f09d5adde3b025fe6d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.0.
- Updated dependencies [[`38bbd2d`](https://github.com/radoslavirha/toolkit-hub/commit/38bbd2d680f2fe2139f2b6f09d5adde3b025fe6d)]:
  - @radoslavirha/tsed-configuration@0.11.6
  - @radoslavirha/tsed-logger@0.8.3
  - @radoslavirha/tsed-platform@6.0.12

## 9.1.26

### Patch Changes

- Updated dependencies [[`39d1e11`](https://github.com/radoslavirha/toolkit-hub/commit/39d1e11b9ade5f5274e8cfe2cf6dcfb0ad6c4037)]:
  - @radoslavirha/tsed-configuration@0.11.5
  - @radoslavirha/tsed-platform@6.0.11

## 9.1.25

### Patch Changes

- Updated dependencies [[`7da022e`](https://github.com/radoslavirha/toolkit-hub/commit/7da022e3f00a620bd16b1e165db3e7e9083f17c5)]:
  - @radoslavirha/tsed-logger@0.8.2
  - @radoslavirha/tsed-platform@6.0.10

## 9.1.24

### Patch Changes

- [#475](https://github.com/radoslavirha/toolkit-hub/pull/475) [`d60503c`](https://github.com/radoslavirha/toolkit-hub/commit/d60503c22d2de7195af9057a454b2bdb5ed9ad9a) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Keep every document in the Swagger UI definition selector when `serverUrl` is set
- Updated dependencies [[`7c9fbe5`](https://github.com/radoslavirha/toolkit-hub/commit/7c9fbe5558e1ba4522260e1926d5b2346eb0af9a), [`47b6923`](https://github.com/radoslavirha/toolkit-hub/commit/47b69233fdfca3756f2d1a29be8dc6007f029aa1)]:
  - @radoslavirha/tsed-configuration@0.11.4
  - @radoslavirha/tsed-platform@6.0.9
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/tsed-logger@0.8.1

## 9.1.23

### Patch Changes

- Updated dependencies [[`b9aacf7`](https://github.com/radoslavirha/toolkit-hub/commit/b9aacf75a3dd1898588a42e668fe52d620020127), [`13d912b`](https://github.com/radoslavirha/toolkit-hub/commit/13d912b30637d6036662ded02510670f0360e03d), [`0570ad5`](https://github.com/radoslavirha/toolkit-hub/commit/0570ad506eea2ef455bd4d2712f11c1e2f0ca6cf), [`cbc4162`](https://github.com/radoslavirha/toolkit-hub/commit/cbc4162e3fdee8c9d5e5be4811e4bc7f98d0a5c7), [`345184d`](https://github.com/radoslavirha/toolkit-hub/commit/345184d869301e30e0f19655c1461191af38ed3e)]:
  - @radoslavirha/tsed-configuration@0.11.3
  - @radoslavirha/tsed-logger@0.8.1
  - @radoslavirha/tsed-platform@6.0.8

## 9.1.22

### Patch Changes

- [#464](https://github.com/radoslavirha/toolkit-hub/pull/464) [`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Builds now emit decorator metadata (`design:type`, `design:paramtypes`), matching what the specs already compiled with. The unused `@swc/helpers` dependency is removed from `tsed-common`, `tsed-mongoose` and `tsed-swagger`.
- Updated dependencies [[`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b), [`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b)]:
  - @radoslavirha/tsed-configuration@0.11.2
  - @radoslavirha/tsed-platform@6.0.7
  - @radoslavirha/tsed-logger@0.8.0
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/types@0.4.10

## 9.1.21

### Patch Changes

- Updated dependencies [[`ca33503`](https://github.com/radoslavirha/toolkit-hub/commit/ca33503753b7264606f9197ca168ad4ec31d3808)]:
  - @radoslavirha/tsed-configuration@0.11.1
  - @radoslavirha/tsed-platform@6.0.6

## 9.1.20

### Patch Changes

- Updated dependencies [[`8f90d8f`](https://github.com/radoslavirha/toolkit-hub/commit/8f90d8f31a0aa50542376fe607fa1bd35b2b87b8)]:
  - @radoslavirha/tsed-configuration@0.11.0
  - @radoslavirha/tsed-platform@6.0.5

## 9.1.19

### Patch Changes

- [#441](https://github.com/radoslavirha/toolkit-hub/pull/441) [`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.46.2, eslint 10.14.0, typescript-eslint 8.72.1, vitest and @vitest/coverage-v8 5.1.0, @swc/core 1.16.22, @swc/helpers 0.5.24, tsdown 0.23.7, tslib 2.9.1, mongoose 9.12.0, body-parser 2.4.0.
- Updated dependencies [[`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388)]:
  - @radoslavirha/tsed-configuration@0.10.1
  - @radoslavirha/tsed-logger@0.7.12
  - @radoslavirha/tsed-platform@6.0.4
  - @radoslavirha/types@0.4.10
  - @radoslavirha/utils@0.11.0

## 9.1.18

### Patch Changes

- Updated dependencies [[`dbef0fc`](https://github.com/radoslavirha/toolkit-hub/commit/dbef0fc88d422747ef16548d9d0f3f544d54ffd8)]:
  - @radoslavirha/tsed-logger@0.7.11
  - @radoslavirha/tsed-platform@6.0.3

## 9.1.17

### Patch Changes

- [#425](https://github.com/radoslavirha/toolkit-hub/pull/425) [`c8cf0a3`](https://github.com/radoslavirha/toolkit-hub/commit/c8cf0a3783e8eefb35731fec700e62ae4c3b3d7a) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Fix the README claim that several `@Security()` arguments are alternative schemes (logical OR); extra arguments are scopes and stacked decorators are AND.

- [`28ac521`](https://github.com/radoslavirha/toolkit-hub/commit/28ac521269f5897e5a8f2a7c2f7c088e43f21a4d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Silence logs in tests
- Updated dependencies [[`1ea6943`](https://github.com/radoslavirha/toolkit-hub/commit/1ea69430f2d7939621eb8165cb171816a601f009), [`8196601`](https://github.com/radoslavirha/toolkit-hub/commit/81966015d5d9b62093e89c00099e59d7e54ff668), [`9b3cbcf`](https://github.com/radoslavirha/toolkit-hub/commit/9b3cbcf7e28b38dbef725b71de9049032af9aa32), [`6552880`](https://github.com/radoslavirha/toolkit-hub/commit/65528806a6aef03294e547be81db255526fde353), [`f06ba60`](https://github.com/radoslavirha/toolkit-hub/commit/f06ba604d264b1daecc7a1c853e150ee2b8a1411), [`28ac521`](https://github.com/radoslavirha/toolkit-hub/commit/28ac521269f5897e5a8f2a7c2f7c088e43f21a4d)]:
  - @radoslavirha/tsed-platform@6.0.2
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/tsed-logger@0.7.10
  - @radoslavirha/tsed-configuration@0.10.0

## 9.1.16

### Patch Changes

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`435b661`](https://github.com/radoslavirha/toolkit-hub/commit/435b6610f5cfac388939a9f7c13a1b2c3b44658d), [`05c4d3e`](https://github.com/radoslavirha/toolkit-hub/commit/05c4d3e58b9a6ca8f628cb97b3aacb05c369793a), [`3bb5b26`](https://github.com/radoslavirha/toolkit-hub/commit/3bb5b26645709c5f244b9197ef71e0c5478c6444), [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1)]:
  - @radoslavirha/utils@0.10.1
  - @radoslavirha/tsed-platform@6.0.1
  - @radoslavirha/types@0.4.10
  - @radoslavirha/tsed-configuration@0.9.4
  - @radoslavirha/tsed-logger@0.7.9

## 9.1.15

### Patch Changes

- Updated dependencies [[`f3a8708`](https://github.com/radoslavirha/toolkit-hub/commit/f3a87081820a2163aad118447a012e5bde4297a9), [`ac20467`](https://github.com/radoslavirha/toolkit-hub/commit/ac20467b1b4ca0d4d5dbe09fe5773a1e9b7fb44d), [`acb5213`](https://github.com/radoslavirha/toolkit-hub/commit/acb52134a89a0df21da141b0d053dab1de09386e)]:
  - @radoslavirha/tsed-platform@6.0.0
  - @radoslavirha/tsed-logger@0.7.8

## 9.1.14

### Patch Changes

- [#316](https://github.com/radoslavirha/toolkit-hub/pull/316) [`a6ca2f9`](https://github.com/radoslavirha/toolkit-hub/commit/a6ca2f998e478a7176e7b829b14bbddb2871909f) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - The landing page now accepts only `http` or `https` from `X-Forwarded-Proto` and falls back to `http` otherwise, so a crafted header can no longer inject a `javascript:` scheme into the page's links.

- [#366](https://github.com/radoslavirha/toolkit-hub/pull/366) [`6b5dab7`](https://github.com/radoslavirha/toolkit-hub/commit/6b5dab72a42f40851590401d465e7b096ef039b5) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Fix `GET /` returning 500 in the CommonJS build: import `PlatformViews` by name so the injection token is the class, not the module namespace.
- Updated dependencies [[`cc55e0a`](https://github.com/radoslavirha/toolkit-hub/commit/cc55e0a39bc5b7f09534fcda1db3225a7dc0bb0b), [`9d2a763`](https://github.com/radoslavirha/toolkit-hub/commit/9d2a76339474e8842a743651cd474be164d10b72), [`18615e6`](https://github.com/radoslavirha/toolkit-hub/commit/18615e60439f1a35b3b01fc6c9b3174d92a77d18), [`126c4b7`](https://github.com/radoslavirha/toolkit-hub/commit/126c4b7fb387cd4e811c6a5581ec5a1e31461c71), [`f753994`](https://github.com/radoslavirha/toolkit-hub/commit/f753994504a9f402891b39622b8c93b398ed8f81), [`84749f1`](https://github.com/radoslavirha/toolkit-hub/commit/84749f14611b1a947521da7943491dcc9714e864), [`3540efe`](https://github.com/radoslavirha/toolkit-hub/commit/3540efe5382ac5b44b619b45a818d007fdd9b5c4), [`ce825ee`](https://github.com/radoslavirha/toolkit-hub/commit/ce825ee036f3c4f5a55741cf37fa06ec01b46f81), [`a99ab10`](https://github.com/radoslavirha/toolkit-hub/commit/a99ab1036bf6f5ab58ceec60d2b185b3546207fc), [`1705546`](https://github.com/radoslavirha/toolkit-hub/commit/17055467a53c88d302759b12c54048af5384b360), [`6f4848f`](https://github.com/radoslavirha/toolkit-hub/commit/6f4848f3b7de68ce3786b79a16f35808f680ac32), [`587cfcd`](https://github.com/radoslavirha/toolkit-hub/commit/587cfcd38efce491c81b1cc2fccb5a93459a6b23), [`385d03b`](https://github.com/radoslavirha/toolkit-hub/commit/385d03bff7b0efec7c0e628d83a8cb3ea3dfc806), [`0da927a`](https://github.com/radoslavirha/toolkit-hub/commit/0da927afa53e2211b80735eb35b2c2cebeb255a6), [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42)]:
  - @radoslavirha/tsed-platform@5.1.0
  - @radoslavirha/utils@0.10.0
  - @radoslavirha/tsed-configuration@0.9.3
  - @radoslavirha/tsed-logger@0.7.7
  - @radoslavirha/types@0.4.9

## 9.1.13

### Patch Changes

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`2b5679a`](https://github.com/radoslavirha/toolkit-hub/commit/2b5679a3d30ee4dfa9db9d0ea4da73241a12ba46), [`c15879b`](https://github.com/radoslavirha/toolkit-hub/commit/c15879b40409decebf6ce44638151ef6ca3b8778), [`14f4409`](https://github.com/radoslavirha/toolkit-hub/commit/14f4409812be67337859b9389438a3b6c1c5493b), [`5ca942c`](https://github.com/radoslavirha/toolkit-hub/commit/5ca942cfe04b8f7c07983e75f98f106cbd5c0d7a), [`f9f055f`](https://github.com/radoslavirha/toolkit-hub/commit/f9f055fa6057da99ffff2dae5a8cb97449865c1b), [`63717ae`](https://github.com/radoslavirha/toolkit-hub/commit/63717ae1735f276f2d8989d75961cdb945637319), [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb)]:
  - @radoslavirha/utils@0.9.5
  - @radoslavirha/tsed-configuration@0.9.2
  - @radoslavirha/tsed-logger@0.7.6
  - @radoslavirha/tsed-platform@5.0.9
  - @radoslavirha/types@0.4.8

## 9.1.12

### Patch Changes

- Updated dependencies [[`eee3673`](https://github.com/radoslavirha/toolkit-hub/commit/eee3673b6486ce94e4d2e44a5c12f0c4c2321bb0)]:
  - @radoslavirha/utils@0.9.4
  - @radoslavirha/tsed-configuration@0.9.1
  - @radoslavirha/tsed-logger@0.7.5
  - @radoslavirha/tsed-platform@5.0.8

## 9.1.11

### Patch Changes

- [#206](https://github.com/radoslavirha/toolkit-hub/pull/206) [`b1dcb2d`](https://github.com/radoslavirha/toolkit-hub/commit/b1dcb2dce0fc91c22c720e7d31d1e2dd57a95e07) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `SwaggerDocumentConfig.security` now defaults to `[]`, so a document config without `security` no longer crashes `SwaggerProvider` with "security is not iterable".

- [#212](https://github.com/radoslavirha/toolkit-hub/pull/212) [`57e8b87`](https://github.com/radoslavirha/toolkit-hub/commit/57e8b87b989cf3b5d47ae22a0513f78e63019188) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Docs landing page links now use the first (client-facing) `X-Forwarded-Proto` value when chained proxies send a comma-separated list, instead of rendering `https,http://…`.

- [#209](https://github.com/radoslavirha/toolkit-hub/pull/209) [`b5195e2`](https://github.com/radoslavirha/toolkit-hub/commit/b5195e2d7f5a79995fbb05a85cd028b36aa24767) Thanks [@radoslavirha](https://github.com/radoslavirha)! - A trailing slash on `serverUrl` / `api.publicURL` no longer produces `//v1/docs` URLs (404) in Swagger UI and the landing page.

- [#211](https://github.com/radoslavirha/toolkit-hub/pull/211) [`e55c5ba`](https://github.com/radoslavirha/toolkit-hub/commit/e55c5bab5aa48b51b3e924fcb33521d47716e0e9) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `serverUrl` is now published as the spec's `servers` entry, so Swagger UI "Try it out" keeps a reverse-proxy path prefix instead of dropping it.

- [#214](https://github.com/radoslavirha/toolkit-hub/pull/214) [`0230a6b`](https://github.com/radoslavirha/toolkit-hub/commit/0230a6b250d7ff716526b5139ac551b6cd2adc51) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `SwaggerProvider` no longer crashes when `serverUrl` is set and `swaggerUIOptions` is `undefined`; it now treats the options as `{}` and auto-populates `urls`.
- Updated dependencies [[`d9f643b`](https://github.com/radoslavirha/toolkit-hub/commit/d9f643b8fa594db3f96ed34bda20f9fd15457cf4), [`b8a2bbb`](https://github.com/radoslavirha/toolkit-hub/commit/b8a2bbb76c13b7467a49eb5055eb796e21111e08), [`13ca524`](https://github.com/radoslavirha/toolkit-hub/commit/13ca52450814163eb5f694f1cc9b7b4d98f4f6c8), [`ad3a682`](https://github.com/radoslavirha/toolkit-hub/commit/ad3a682a226c392fe7b649306971bf8185c07520), [`0a40938`](https://github.com/radoslavirha/toolkit-hub/commit/0a40938caf4ea5291fd7fc8279a9f76cfac45735), [`3bb4131`](https://github.com/radoslavirha/toolkit-hub/commit/3bb413173f0e374ca052c5c5901c8a8590cb6155), [`4171e73`](https://github.com/radoslavirha/toolkit-hub/commit/4171e733f87323d05c1b6737823ff608a72ec9a3), [`f50b1ff`](https://github.com/radoslavirha/toolkit-hub/commit/f50b1ff1867aa34d1a035d5cd00c5c1a7af1e09a), [`b9e06b5`](https://github.com/radoslavirha/toolkit-hub/commit/b9e06b50a9d1d5a99fde84e43f2b838841fdce70)]:
  - @radoslavirha/tsed-platform@5.0.7
  - @radoslavirha/types@0.4.7
  - @radoslavirha/utils@0.9.3
  - @radoslavirha/tsed-configuration@0.9.0
  - @radoslavirha/tsed-logger@0.7.4

## 9.1.10

### Patch Changes

- Updated dependencies [[`4ef3d26`](https://github.com/radoslavirha/toolkit-hub/commit/4ef3d26b81c7ebfce1c33220542c798386b15adf), [`9c5fa3b`](https://github.com/radoslavirha/toolkit-hub/commit/9c5fa3b670d2e67e2f02008833a64df0626071cf), [`acf56a4`](https://github.com/radoslavirha/toolkit-hub/commit/acf56a429cb813dce2f549241ad8d23b341610cf), [`1ee3a5f`](https://github.com/radoslavirha/toolkit-hub/commit/1ee3a5fa9ce059eae8936e9c2ebfdecdad5e2948)]:
  - @radoslavirha/tsed-logger@0.7.3
  - @radoslavirha/tsed-platform@5.0.6

## 9.1.9

### Patch Changes

- Updated dependencies [[`b15b9e0`](https://github.com/radoslavirha/toolkit-hub/commit/b15b9e0a6e59a499c3732c44f6ae22dbb0dc3f4b)]:
  - @radoslavirha/tsed-platform@5.0.5

## 9.1.8

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm
- Updated dependencies [[`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad)]:
  - @radoslavirha/tsed-configuration@0.8.7
  - @radoslavirha/tsed-logger@0.7.2
  - @radoslavirha/tsed-platform@5.0.4
  - @radoslavirha/types@0.4.6
  - @radoslavirha/utils@0.9.2

## 9.1.7

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686)]:
  - @radoslavirha/tsed-configuration@0.8.6
  - @radoslavirha/tsed-logger@0.7.1
  - @radoslavirha/tsed-platform@5.0.3
  - @radoslavirha/types@0.4.5
  - @radoslavirha/utils@0.9.1

## 9.1.6

### Patch Changes

- Updated dependencies [[`99ca5fd`](https://github.com/radoslavirha/toolkit-hub/commit/99ca5fd5f72596bf192e537f3f043ae54eee6ebc)]:
  - @radoslavirha/tsed-logger@0.7.0
  - @radoslavirha/tsed-platform@5.0.2

## 9.1.5

### Patch Changes

- [#178](https://github.com/radoslavirha/toolkit-hub/pull/178) [`9be3b74`](https://github.com/radoslavirha/toolkit-hub/commit/9be3b74e90b7124a0812e0191b0b0f084dbbe6cc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Move the Ts.ED catalog to 8.38.2 and stop routing `Platform.bootstrap` through `PlatformExpress.bootstrap(settings)`.
  
  Ts.ED 8.38.2 funnels both `bootstrap()` overloads through `PlatformBuilder.options()`, which tells a root module from a settings object with `isClass()`. That helper returns `true` for plain objects — it only rejects `Object` itself — so a settings-only call is read as a root module and every key, `rootModule` included, is discarded. `Platform.bootstrap` now builds the `PlatformBuilder` directly, which is what the adapter did up to 8.38.0.
- Updated dependencies [[`9be3b74`](https://github.com/radoslavirha/toolkit-hub/commit/9be3b74e90b7124a0812e0191b0b0f084dbbe6cc)]:
  - @radoslavirha/tsed-configuration@0.8.5
  - @radoslavirha/tsed-logger@0.6.4
  - @radoslavirha/tsed-platform@5.0.1
  - @radoslavirha/utils@0.9.0

## 9.1.4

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
- Updated dependencies [[`6905e0c`](https://github.com/radoslavirha/toolkit-hub/commit/6905e0c9f25b10bf534d105b0114600eea9f0e92)]:
  - @radoslavirha/tsed-platform@5.0.0
  - @radoslavirha/tsed-configuration@0.8.4
  - @radoslavirha/types@0.4.4
  - @radoslavirha/utils@0.9.0
  - @radoslavirha/tsed-logger@0.6.3

## 9.1.3

### Patch Changes

- Updated dependencies [[`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a)]:
  - @radoslavirha/utils@0.9.0
  - @radoslavirha/types@0.4.4
  - @radoslavirha/tsed-configuration@0.8.3
  - @radoslavirha/tsed-logger@0.6.3
  - @radoslavirha/tsed-platform@4.1.3

## 9.1.2

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`4f38c21`](https://github.com/radoslavirha/toolkit-hub/commit/4f38c21f5849de053391774441ba0e7cdcbae451) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-logger` covers the child-scope convention and the rule that the logger is a pure transport that neither redacts nor understands HTTP, plus the structural-port pattern for framework-free packages.
  
  `using-redaction` covers compiling one `RedactionProfile` at construction, `collect()` per call, and redacting before the logger rather than expecting it to sanitise.
  
  `using-tsed-logger` covers injecting `Logger`, deriving scoped children, and registering a subclass under the `Logger` token — including the double-decoration mistake that registers two providers.
  
  `using-tsed-swagger` covers building `SwaggerDocumentConfig` instead of passing object literals, and the field names (`docs`, `security`) that are easy to guess wrong.
- Updated dependencies [[`5d796c2`](https://github.com/radoslavirha/toolkit-hub/commit/5d796c25881ac3aa34a962a8fc50f955307f0a90), [`4f38c21`](https://github.com/radoslavirha/toolkit-hub/commit/4f38c21f5849de053391774441ba0e7cdcbae451), [`92ff78d`](https://github.com/radoslavirha/toolkit-hub/commit/92ff78d0b6f78d17a172871f2353f523040b51aa), [`a5970cb`](https://github.com/radoslavirha/toolkit-hub/commit/a5970cb1a2628ea3f36eb3f183115cea3cc66d9b), [`f8354e9`](https://github.com/radoslavirha/toolkit-hub/commit/f8354e9138ebc1debdfeb42b03a7ffd3282e871b)]:
  - @radoslavirha/tsed-configuration@0.8.2
  - @radoslavirha/tsed-logger@0.6.2
  - @radoslavirha/tsed-platform@4.1.2
  - @radoslavirha/types@0.4.4
  - @radoslavirha/utils@0.8.6

## 9.1.1

### Patch Changes

- Updated dependencies [[`086e150`](https://github.com/radoslavirha/toolkit-hub/commit/086e150cb25fe2aa84cb097a212547014f36acc8)]:
  - @radoslavirha/utils@0.8.5
  - @radoslavirha/tsed-configuration@0.8.1
  - @radoslavirha/tsed-logger@0.6.1
  - @radoslavirha/tsed-platform@4.1.1

## 9.1.0

### Minor Changes

- [`b1a9b59`](https://github.com/radoslavirha/toolkit-hub/commit/b1a9b59952b527450e8d6994bd0aa74855840966) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix swagger.ejs path

## 9.0.0

### Patch Changes

- Updated dependencies [[`05f57b9`](https://github.com/radoslavirha/toolkit-hub/commit/05f57b9098958a1774bed90ed62057719c861ffa)]:
  - @radoslavirha/tsed-platform@4.1.0

## 8.0.0

### Patch Changes

- Updated dependencies [[`f7431d9`](https://github.com/radoslavirha/toolkit-hub/commit/f7431d9ed18e3dbb90d59709c3ea3a95c5dd7a28), [`f7431d9`](https://github.com/radoslavirha/toolkit-hub/commit/f7431d9ed18e3dbb90d59709c3ea3a95c5dd7a28)]:
  - @radoslavirha/tsed-configuration@0.8.0
  - @radoslavirha/tsed-logger@0.6.0
  - @radoslavirha/tsed-platform@4.0.0

## 7.0.5

### Patch Changes

- Updated dependencies [[`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac), [`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac)]:
  - @radoslavirha/tsed-logger@0.5.5
  - @radoslavirha/tsed-platform@3.0.5

## 7.0.4

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

- Updated dependencies [[`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316)]:
  - @radoslavirha/tsed-configuration@0.7.4
  - @radoslavirha/types@0.4.3
  - @radoslavirha/utils@0.8.4
  - @radoslavirha/tsed-logger@0.5.4
  - @radoslavirha/tsed-platform@3.0.4

## 7.0.3

### Patch Changes

- Updated dependencies [[`decb000`](https://github.com/radoslavirha/toolkit-hub/commit/decb0009c75cbb02b4ca3aca18b28a037bb19ca5)]:
  - @radoslavirha/tsed-logger@0.5.3
  - @radoslavirha/tsed-platform@3.0.3

## 7.0.2

### Patch Changes

- Updated dependencies [[`8053320`](https://github.com/radoslavirha/toolkit-hub/commit/8053320d75a08cf8b1f0f340715a858c29f4f741)]:
  - @radoslavirha/tsed-logger@0.5.2
  - @radoslavirha/tsed-platform@3.0.2

## 7.0.1

### Patch Changes

- Updated dependencies [[`57a17b4`](https://github.com/radoslavirha/toolkit-hub/commit/57a17b4381c427fd71b22a8aceaedc33568f8f1f)]:
  - @radoslavirha/tsed-platform@3.0.1
  - @radoslavirha/utils@0.8.3
  - @radoslavirha/tsed-configuration@0.7.3
  - @radoslavirha/tsed-logger@0.5.1

## 7.0.0

### Patch Changes

- Updated dependencies [[`9b1d46d`](https://github.com/radoslavirha/toolkit-hub/commit/9b1d46d4ef780917a346ac5d55aa8b59c685c083)]:
  - @radoslavirha/tsed-logger@0.5.0
  - @radoslavirha/tsed-platform@3.0.0

## 6.0.2

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7), [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255)]:
  - @radoslavirha/tsed-configuration@0.7.2
  - @radoslavirha/types@0.4.2
  - @radoslavirha/utils@0.8.2
  - @radoslavirha/tsed-platform@2.0.2
  - @radoslavirha/tsed-logger@0.4.2

## 6.0.1

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

- Updated dependencies [[`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c)]:
  - @radoslavirha/types@0.4.1
  - @radoslavirha/utils@0.8.1
  - @radoslavirha/tsed-configuration@0.7.1
  - @radoslavirha/tsed-logger@0.4.1
  - @radoslavirha/tsed-platform@2.0.1

## 6.0.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

### Patch Changes

- Updated dependencies [[`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677)]:
  - @radoslavirha/tsed-configuration@0.7.0
  - @radoslavirha/types@0.4.0
  - @radoslavirha/utils@0.8.0
  - @radoslavirha/tsed-platform@2.0.0
  - @radoslavirha/tsed-logger@0.4.0

## 5.0.6

### Patch Changes

- Updated dependencies [[`f28bff1`](https://github.com/radoslavirha/toolkit-hub/commit/f28bff1f0d07877dde6cef04ef115f1dfe0f6599)]:
  - @radoslavirha/tsed-configuration@0.6.5
  - @radoslavirha/utils@0.7.7
  - @radoslavirha/tsed-logger@0.3.5
  - @radoslavirha/tsed-platform@1.0.6

## 5.0.5

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

- Updated dependencies [[`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b)]:
  - @radoslavirha/types@0.3.9
  - @radoslavirha/utils@0.7.7
  - @radoslavirha/tsed-configuration@0.6.4
  - @radoslavirha/tsed-logger@0.3.5
  - @radoslavirha/tsed-platform@1.0.5

## 5.0.4

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0)]:
  - @radoslavirha/types@0.3.8
  - @radoslavirha/utils@0.7.6
  - @radoslavirha/tsed-configuration@0.6.3
  - @radoslavirha/tsed-logger@0.3.4
  - @radoslavirha/tsed-platform@1.0.4

## 5.0.3

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

- Updated dependencies [[`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e)]:
  - @radoslavirha/tsed-platform@1.0.3
  - @radoslavirha/tsed-logger@0.3.3
  - @radoslavirha/types@0.3.7
  - @radoslavirha/utils@0.7.5
  - @radoslavirha/tsed-configuration@0.6.2

## 5.0.2

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`6cc8552`](https://github.com/radoslavirha/toolkit-hub/commit/6cc85522c56030ceb55c03bb29e378143e0f836c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger improvements

- Updated dependencies [[`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962), [`6cc8552`](https://github.com/radoslavirha/toolkit-hub/commit/6cc85522c56030ceb55c03bb29e378143e0f836c)]:
  - @radoslavirha/types@0.3.6
  - @radoslavirha/utils@0.7.4
  - @radoslavirha/tsed-configuration@0.6.1
  - @radoslavirha/tsed-logger@0.3.2
  - @radoslavirha/tsed-platform@1.0.2

## 5.0.1

### Patch Changes

- Updated dependencies []:
  - @radoslavirha/tsed-platform@1.0.1

## 5.0.0

### Minor Changes

- [`8d9b7b5`](https://github.com/radoslavirha/toolkit-hub/commit/8d9b7b5f39ec183afa10a734b6d7d27e3deb9b40) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger implementation

### Patch Changes

- Updated dependencies [[`8d9b7b5`](https://github.com/radoslavirha/toolkit-hub/commit/8d9b7b5f39ec183afa10a734b6d7d27e3deb9b40)]:
  - @radoslavirha/tsed-configuration@0.6.0
  - @radoslavirha/tsed-platform@1.0.0

## 4.0.9

### Patch Changes

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7)]:
  - @radoslavirha/types@0.3.5
  - @radoslavirha/utils@0.7.3
  - @radoslavirha/tsed-configuration@0.5.9
  - @radoslavirha/tsed-platform@0.3.12

## 4.0.8

### Patch Changes

- Updated dependencies [[`bf371d2`](https://github.com/radoslavirha/toolkit-hub/commit/bf371d2c3e01bf186d628703bb346375607af118)]:
  - @radoslavirha/tsed-configuration@0.5.8
  - @radoslavirha/types@0.3.4
  - @radoslavirha/utils@0.7.2
  - @radoslavirha/tsed-platform@0.3.11

## 4.0.7

### Patch Changes

- [`25c009f`](https://github.com/radoslavirha/toolkit-hub/commit/25c009f103ddb8b1745b52294e94704c45ae5aab) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix vitest config

- Updated dependencies [[`25c009f`](https://github.com/radoslavirha/toolkit-hub/commit/25c009f103ddb8b1745b52294e94704c45ae5aab)]:
  - @radoslavirha/tsed-configuration@0.5.7
  - @radoslavirha/utils@0.7.2
  - @radoslavirha/tsed-platform@0.3.10

## 4.0.6

### Patch Changes

- [`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`bb3373a`](https://github.com/radoslavirha/toolkit-hub/commit/bb3373a6fd9fbeceb4fb44dd4a3dad3cc5d28f7e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve build

- Updated dependencies [[`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0), [`bb3373a`](https://github.com/radoslavirha/toolkit-hub/commit/bb3373a6fd9fbeceb4fb44dd4a3dad3cc5d28f7e)]:
  - @radoslavirha/types@0.3.4
  - @radoslavirha/utils@0.7.1
  - @radoslavirha/tsed-configuration@0.5.6
  - @radoslavirha/tsed-platform@0.3.9

## 4.0.5

### Patch Changes

- Updated dependencies [[`0a541ba`](https://github.com/radoslavirha/toolkit-hub/commit/0a541ba997c106955e01146bf59cb37f5d06b0b7)]:
  - @radoslavirha/utils@0.7.0
  - @radoslavirha/tsed-configuration@0.5.5
  - @radoslavirha/tsed-platform@0.3.8

## 4.0.4

### Patch Changes

- [`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c)]:
  - @radoslavirha/types@0.3.3
  - @radoslavirha/utils@0.6.1
  - @radoslavirha/tsed-configuration@0.5.4
  - @radoslavirha/tsed-platform@0.3.7

## 4.0.3

### Patch Changes

- Updated dependencies [[`fff3c81`](https://github.com/radoslavirha/toolkit-hub/commit/fff3c81c691014fdd2366f40be97e8cd5f9c695e)]:
  - @radoslavirha/utils@0.6.0
  - @radoslavirha/tsed-configuration@0.5.3
  - @radoslavirha/tsed-platform@0.3.6

## 4.0.2

### Patch Changes

- [`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update docs, dependencies

- Updated dependencies [[`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3)]:
  - @radoslavirha/types@0.3.2
  - @radoslavirha/utils@0.5.2
  - @radoslavirha/tsed-configuration@0.5.2
  - @radoslavirha/tsed-platform@0.3.5

## 4.0.1

### Patch Changes

- [`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932)]:
  - @radoslavirha/types@0.3.1
  - @radoslavirha/utils@0.5.1
  - @radoslavirha/tsed-configuration@0.5.1
  - @radoslavirha/tsed-platform@0.3.4

## 4.0.0

### Patch Changes

- Updated dependencies [[`80701b9`](https://github.com/radoslavirha/toolkit-hub/commit/80701b952c214527123b8299b949107fedaa20c8)]:
  - @radoslavirha/tsed-configuration@0.5.0
  - @radoslavirha/tsed-platform@0.3.3

## 3.0.1

### Patch Changes

- Updated dependencies [[`b9a6fe2`](https://github.com/radoslavirha/toolkit-hub/commit/b9a6fe200a0452ee6cffa1619f876dd95c3044ba)]:
  - @radoslavirha/utils@0.5.0
  - @radoslavirha/tsed-configuration@0.4.1
  - @radoslavirha/tsed-platform@0.3.2

## 3.0.0

### Patch Changes

- Updated dependencies [[`1e72ddf`](https://github.com/radoslavirha/toolkit-hub/commit/1e72ddf56b4d95d06d60519f1cfb52a6f1a9a898), [`5253d54`](https://github.com/radoslavirha/toolkit-hub/commit/5253d547d88584bab2565121cefd407cdcf0cac1)]:
  - @radoslavirha/utils@0.4.0
  - @radoslavirha/tsed-configuration@0.4.0
  - @radoslavirha/tsed-platform@0.3.1

## 2.0.0

### Minor Changes

- [`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements, documentation

### Patch Changes

- Updated dependencies [[`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef)]:
  - @radoslavirha/utils@0.3.0
  - @radoslavirha/tsed-configuration@0.3.0
  - @radoslavirha/tsed-platform@0.3.0

## 1.0.2

### Patch Changes

- [`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4) Thanks [@radoslavirha](https://github.com/radoslavirha)! - CI fixes

- Updated dependencies [[`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4)]:
  - @radoslavirha/tsed-configuration@0.2.2
  - @radoslavirha/utils@0.2.2
  - @radoslavirha/tsed-platform@0.2.2

## 1.0.1

### Patch Changes

- [`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

- Updated dependencies [[`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b)]:
  - @radoslavirha/utils@0.2.1
  - @radoslavirha/tsed-configuration@0.2.1
  - @radoslavirha/tsed-platform@0.2.1

## 1.0.0

### Minor Changes

- [`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

### Patch Changes

- Updated dependencies [[`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06)]:
  - @radoslavirha/tsed-configuration@0.2.0
  - @radoslavirha/utils@0.2.0
  - @radoslavirha/tsed-platform@0.2.0

## 0.1.19

### Patch Changes

- [`64895df`](https://github.com/radoslavirha/toolkit-hub/commit/64895dfde44d470cc82604a5a60d29e61d8e297e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements

- Updated dependencies [[`64895df`](https://github.com/radoslavirha/toolkit-hub/commit/64895dfde44d470cc82604a5a60d29e61d8e297e)]:
  - @radoslavirha/tsed-configuration@0.1.7
  - @radoslavirha/tsed-platform@0.1.9

## 0.1.18

### Patch Changes

- [`e41fd3d`](https://github.com/radoslavirha/toolkit-hub/commit/e41fd3d9bf51a4c23494edf7145cbf3146112584) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix swagger tests

## 0.1.17

### Patch Changes

- [`f975bd6`](https://github.com/radoslavirha/toolkit-hub/commit/f975bd6eff93c7900cc2b30b5531c8e317871ebe) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Append slash to swagger path

## 0.1.16

### Patch Changes

- [`ec7328c`](https://github.com/radoslavirha/toolkit-hub/commit/ec7328cbbfd6851aa577450e93c3a9c2b4616d79) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix swagger build

## 0.1.15

### Patch Changes

- [`ad22a55`](https://github.com/radoslavirha/toolkit-hub/commit/ad22a558adf4c43636b66e3529024dbd4e120c7b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve swagger

- Updated dependencies [[`ad22a55`](https://github.com/radoslavirha/toolkit-hub/commit/ad22a558adf4c43636b66e3529024dbd4e120c7b)]:
  - @radoslavirha/tsed-platform@0.1.8

## 0.1.14

### Patch Changes

- [`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated vulnerable libraries

- Updated dependencies [[`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc)]:
  - @radoslavirha/utils@0.1.4
  - @radoslavirha/tsed-configuration@0.1.6
  - @radoslavirha/tsed-platform@0.1.7

## 0.1.13

### Patch Changes

- [`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peerDependencies

- Updated dependencies [[`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af)]:
  - @radoslavirha/utils@0.1.3
  - @radoslavirha/tsed-configuration@0.1.5
  - @radoslavirha/tsed-platform@0.1.6

## 0.1.12

### Patch Changes

- [`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update libraries

- Updated dependencies [[`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038)]:
  - @radoslavirha/tsed-configuration@0.1.4
  - @radoslavirha/utils@0.1.2
  - @radoslavirha/tsed-platform@0.1.5

## 0.1.11

### Patch Changes

- [`72c38aa`](https://github.com/radoslavirha/toolkit-hub/commit/72c38aaa16e0d47f8d307b9b36bf07f56395507d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Make ConfigProvider injectable

- Updated dependencies [[`72c38aa`](https://github.com/radoslavirha/toolkit-hub/commit/72c38aaa16e0d47f8d307b9b36bf07f56395507d)]:
  - @radoslavirha/tsed-configuration@0.1.3
  - @radoslavirha/tsed-platform@0.1.4

## 0.1.10

### Patch Changes

- [`a4dfc8e`](https://github.com/radoslavirha/toolkit-hub/commit/a4dfc8e4be98cbfe92d5c686cdd3fe250a9c806b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New @radoslavirha/tsed-common and @radoslavirha/tsed-mongoose

- Updated dependencies [[`a4dfc8e`](https://github.com/radoslavirha/toolkit-hub/commit/a4dfc8e4be98cbfe92d5c686cdd3fe250a9c806b)]:
  - @radoslavirha/tsed-configuration@0.1.2
  - @radoslavirha/utils@0.1.1
  - @radoslavirha/tsed-platform@0.1.3

## 0.1.9

### Patch Changes

- [`59afd7b`](https://github.com/radoslavirha/toolkit-hub/commit/59afd7bb5252b45c60c8cb505afaeb645d264f1e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix SwaggerController and views

- Updated dependencies []:
  - @radoslavirha/utils@0.1.0
  - @radoslavirha/tsed-configuration@0.1.1
  - @radoslavirha/tsed-platform@0.1.2

## 0.1.8

### Patch Changes

- [`cd733f9`](https://github.com/radoslavirha/toolkit-hub/commit/cd733f958576f40126a2f93801a9a26315ab4dac) Thanks [@radoslavirha](https://github.com/radoslavirha)! - @Inject(PlatformViews) in swagger module

## 0.1.7

### Patch Changes

- [`50a4f53`](https://github.com/radoslavirha/toolkit-hub/commit/50a4f53e8b48a4383f9aaa63446483bb3f2ebb4c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Directly use PlatformViews in swagger module

## 0.1.6

### Patch Changes

- [`fde7043`](https://github.com/radoslavirha/toolkit-hub/commit/fde704327fd7aa458e8b65784cfbe937a413e172) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Move @tsed/platform-http to peerDependencies in swagger module

## 0.1.5

### Patch Changes

- [`9db82b6`](https://github.com/radoslavirha/toolkit-hub/commit/9db82b665afc2d2d4a889e569fce0d4df97b63eb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Do not use shims

## 0.1.4

### Patch Changes

- [`b66463f`](https://github.com/radoslavirha/toolkit-hub/commit/b66463f842aa0100dafa27d1d449b7d570bc47eb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Use shims only in swagger module

- Updated dependencies []:
  - @radoslavirha/utils@0.1.0
  - @radoslavirha/tsed-configuration@0.1.1
  - @radoslavirha/tsed-platform@0.1.2

## 0.1.3

### Patch Changes

- [`5f29771`](https://github.com/radoslavirha/toolkit-hub/commit/5f297715d58b14a0ccffdfe2e8e0fcb19aa7c624) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve SwaggerController

- Updated dependencies [[`5f29771`](https://github.com/radoslavirha/toolkit-hub/commit/5f297715d58b14a0ccffdfe2e8e0fcb19aa7c624)]:
  - @radoslavirha/tsed-platform@0.1.2

## 0.1.2

### Patch Changes

- [`ba6e3ee`](https://github.com/radoslavirha/toolkit-hub/commit/ba6e3ee2f74415e82733c2da32d5cfc121a078be) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve SwaggerController

## 0.1.1

### Patch Changes

- Updated dependencies [[`797409b`](https://github.com/radoslavirha/toolkit-hub/commit/797409b9c04a727a6b59bfcd90933dd2ff8abd49)]:
  - @radoslavirha/tsed-configuration@0.1.1
  - @radoslavirha/tsed-platform@0.1.1
