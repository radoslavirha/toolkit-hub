# @radoslavirha/knowledge-base-links

## 0.2.4

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/utils@0.12.2

## 0.2.3

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/utils@0.12.1

## 0.2.2

### Patch Changes

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/utils@0.12.0

## 0.2.1

### Patch Changes

- Updated dependencies [[`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/utils@0.11.1

## 0.2.0

### Minor Changes

- [#482](https://github.com/radoslavirha/toolkit-hub/pull/482) [`3faf566`](https://github.com/radoslavirha/toolkit-hub/commit/3faf566bb0494f32a501bccbbe6aab1b7f4d2af8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `LinkParser.links` returns `destination`, the offsets of the destination as typed, so it can be replaced in place.

## 0.1.0

### Minor Changes

- [#480](https://github.com/radoslavirha/toolkit-hub/pull/480) [`c55f421`](https://github.com/radoslavirha/toolkit-hub/commit/c55f42119b893a2b9cd439a881482f416c946491) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New package for parsing and resolving links between knowledge-base markdown documents.
