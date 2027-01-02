# @radoslavirha/types

## 0.4.13

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.

## 0.4.12

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.

## 0.4.11

### Patch Changes

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.

## 0.4.10

### Patch Changes

- [#382](https://github.com/radoslavirha/toolkit-hub/pull/382) [`3bb5b26`](https://github.com/radoslavirha/toolkit-hub/commit/3bb5b26645709c5f244b9197ef71e0c5478c6444) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `FullPartial` keeps `RegExp`, `Map` and `Set` members as they are, so a plain object is no longer accepted where one of them is declared.

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.9

### Patch Changes

- [#349](https://github.com/radoslavirha/toolkit-hub/pull/349) [`385d03b`](https://github.com/radoslavirha/toolkit-hub/commit/385d03bff7b0efec7c0e628d83a8cb3ea3dfc806) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Fix `FullPartial` accepting any value for `Date` and function members; they are now kept as they are instead of being mapped into a weak type.

## 0.4.8

### Patch Changes

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.7

### Patch Changes

- [#232](https://github.com/radoslavirha/toolkit-hub/pull/232) [`b8a2bbb`](https://github.com/radoslavirha/toolkit-hub/commit/b8a2bbb76c13b7467a49eb5055eb796e21111e08) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `FullPartial` now also makes optional (`X | undefined`) and nullable (`X | null`) nested objects partial, instead of leaving their fields required.

## 0.4.6

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm

## 0.4.5

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.4

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`f8354e9`](https://github.com/radoslavirha/toolkit-hub/commit/f8354e9138ebc1debdfeb42b03a7ffd3282e871b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-types` names the four helpers and what each is for, including why `EnumDictionary` is worth reaching for (it makes a lookup exhaustive, which `Record<string, T>` does not).
  
  The `config-*` skills cover the thin-wrapper pattern each package follows: spreading the shared ESLint flat config rather than nesting it, merging the vitest base rather than replacing it, spreading the tsdown configs, and choosing the right tsconfig base — including that a Ts.ED package extending `tsconfig.node.json` compiles but loses decorator metadata, so DI fails at runtime.

## 0.4.3

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.2

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.4.1

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

## 0.4.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

## 0.3.9

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

## 0.3.8

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.7

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

## 0.3.6

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.5

### Patch Changes

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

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
