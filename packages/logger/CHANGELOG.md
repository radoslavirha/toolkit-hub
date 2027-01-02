# @radoslavirha/logger

## 0.5.3

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/utils@0.12.2

## 0.5.2

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/utils@0.12.1

## 0.5.1

### Patch Changes

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/utils@0.12.0

## 0.5.0

### Minor Changes

- [#505](https://github.com/radoslavirha/toolkit-hub/pull/505) [`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - **Breaking:** an `Error` in a log line gives name, message and stack only, at the top (`error_name`, `error_message`, `error_stack`) and nested at any depth. Its other properties, such as `code`, are left out. To log one, put it into the metadata yourself: `log.error('Read failed', { error, code: error.code })`.

### Patch Changes

- Updated dependencies [[`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/utils@0.11.1

## 0.4.12

### Patch Changes

- Updated dependencies [[`9b3cbcf`](https://github.com/radoslavirha/toolkit-hub/commit/9b3cbcf7e28b38dbef725b71de9049032af9aa32)]:
  - @radoslavirha/utils@0.11.0

## 0.4.11

### Patch Changes

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`435b661`](https://github.com/radoslavirha/toolkit-hub/commit/435b6610f5cfac388939a9f7c13a1b2c3b44658d), [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1)]:
  - @radoslavirha/utils@0.10.1

## 0.4.10

### Patch Changes

- [#371](https://github.com/radoslavirha/toolkit-hub/pull/371) [`3d42698`](https://github.com/radoslavirha/toolkit-hub/commit/3d4269887e58a5c7e6a24ece84c6fae300448b89) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Fix a child logger dropping the whole line (or losing the field) when parsed meta carries an own `__proto__` key. The child now adds `scope` itself instead of going through Winston's `child()`.

## 0.4.9

### Patch Changes

- [#319](https://github.com/radoslavirha/toolkit-hub/pull/319) [`c4ee4ea`](https://github.com/radoslavirha/toolkit-hub/commit/c4ee4eaf5e3df14f363cfd4048f2f448821d0a5f) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - An `Error` returned by `metaProvider` is now logged as `{ name, message, stack }` instead of `{}`, matching per-call `meta`.
- Updated dependencies [[`9d2a763`](https://github.com/radoslavirha/toolkit-hub/commit/9d2a76339474e8842a743651cd474be164d10b72), [`18615e6`](https://github.com/radoslavirha/toolkit-hub/commit/18615e60439f1a35b3b01fc6c9b3174d92a77d18), [`126c4b7`](https://github.com/radoslavirha/toolkit-hub/commit/126c4b7fb387cd4e811c6a5581ec5a1e31461c71), [`f753994`](https://github.com/radoslavirha/toolkit-hub/commit/f753994504a9f402891b39622b8c93b398ed8f81), [`6f4848f`](https://github.com/radoslavirha/toolkit-hub/commit/6f4848f3b7de68ce3786b79a16f35808f680ac32), [`587cfcd`](https://github.com/radoslavirha/toolkit-hub/commit/587cfcd38efce491c81b1cc2fccb5a93459a6b23), [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42)]:
  - @radoslavirha/utils@0.10.0

## 0.4.8

### Patch Changes

- [#285](https://github.com/radoslavirha/toolkit-hub/pull/285) [`e83c3a0`](https://github.com/radoslavirha/toolkit-hub/commit/e83c3a0f8426e5060aae25289ee141c712f91455) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - An `Error` created in another realm (`node:vm`, jsdom) passed as meta is now logged with its `error_*` fields instead of none.

- [#286](https://github.com/radoslavirha/toolkit-hub/pull/286) [`481dbdb`](https://github.com/radoslavirha/toolkit-hub/commit/481dbdbf3d174959846f82b9af22af70ddc45528) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Logging with `null` metadata (e.g. a caught `null`) now logs the line instead of throwing a TypeError.

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`2b5679a`](https://github.com/radoslavirha/toolkit-hub/commit/2b5679a3d30ee4dfa9db9d0ea4da73241a12ba46), [`c15879b`](https://github.com/radoslavirha/toolkit-hub/commit/c15879b40409decebf6ce44638151ef6ca3b8778), [`14f4409`](https://github.com/radoslavirha/toolkit-hub/commit/14f4409812be67337859b9389438a3b6c1c5493b), [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb)]:
  - @radoslavirha/utils@0.9.5

## 0.4.7

### Patch Changes

- Updated dependencies [[`eee3673`](https://github.com/radoslavirha/toolkit-hub/commit/eee3673b6486ce94e4d2e44a5c12f0c4c2321bb0)]:
  - @radoslavirha/utils@0.9.4

## 0.4.6

### Patch Changes

- [#219](https://github.com/radoslavirha/toolkit-hub/pull/219) [`02251ff`](https://github.com/radoslavirha/toolkit-hub/commit/02251ff737c1cd9a8e5de1704e6b66d45b6263ec) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `Logger` now keeps the name, message and stack of an `Error` passed as metadata (`logger.error('msg', error)` emits `error_name` / `error_message` / `error_stack`; a nested `{ error }` emits `{ name, message, stack }` instead of `{}`). The flattening is exported as `LogErrorUtils.toFields` for building error metadata by hand.

- [#231](https://github.com/radoslavirha/toolkit-hub/pull/231) [`8c4fcef`](https://github.com/radoslavirha/toolkit-hub/commit/8c4fcef1937e69b989efa13c4ec98df7671d7a05) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Metadata keys named `timestamp`, `level`, `message` or `scope` no longer corrupt the log line: the logger's own value always wins and the caller's value is kept as `meta_<key>` (a `message` key used to be appended to the body, and a `scope` key overwrote a child's pinned scope).

- [#253](https://github.com/radoslavirha/toolkit-hub/pull/253) [`cde53f4`](https://github.com/radoslavirha/toolkit-hub/commit/cde53f448f542aba0ab56ae20560c2c657f4ed6a) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Metadata with `exception: true` no longer silently drops the whole log line; the value is emitted as `meta_exception`.

- [#254](https://github.com/radoslavirha/toolkit-hub/pull/254) [`f755b36`](https://github.com/radoslavirha/toolkit-hub/commit/f755b36839bb31d02a9cbb7f8e6327cd616a745b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - An `Error` held in an own property of an `Error` passed as meta (e.g. `originalError`) is now logged as `{ name, message, stack }` instead of `{}`.
- Updated dependencies [[`13ca524`](https://github.com/radoslavirha/toolkit-hub/commit/13ca52450814163eb5f694f1cc9b7b4d98f4f6c8), [`ad3a682`](https://github.com/radoslavirha/toolkit-hub/commit/ad3a682a226c392fe7b649306971bf8185c07520)]:
  - @radoslavirha/utils@0.9.3

## 0.4.5

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm
- Updated dependencies [[`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad)]:
  - @radoslavirha/utils@0.9.2

## 0.4.4

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686)]:
  - @radoslavirha/utils@0.9.1

## 0.4.3

### Patch Changes

- [#169](https://github.com/radoslavirha/toolkit-hub/pull/169) [`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Use the toolkit type guards instead of hand-rolled `typeof`/`undefined` checks. `StringUtils.isString`, `CommonUtils.isUndefined` and `CommonUtils.notUndefined` replace four raw checks in `redaction` and six in `logger`.
  
  Both packages gain `@radoslavirha/utils` as a dependency. They remain framework-agnostic — that has always meant no Ts.ED coupling, not no dependencies. Measured cost: 4.9 MB on disk and a 33 ms one-time import, with per-call overhead around 4 ns, which is immaterial next to the serialisation and transport work these packages do. Consumers that already depend on `@radoslavirha/utils` — every Ts.ED service, via `tsed-logger` — pay nothing.
  
  `RedactionProfile`'s enablement check keeps its own semantics rather than moving to `ObjectUtils.isEnabled`: absent options count as enabled here, while `isEnabled` requires an explicit `true`.
- Updated dependencies [[`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a)]:
  - @radoslavirha/utils@0.9.0

## 0.4.2

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`4f38c21`](https://github.com/radoslavirha/toolkit-hub/commit/4f38c21f5849de053391774441ba0e7cdcbae451) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-logger` covers the child-scope convention and the rule that the logger is a pure transport that neither redacts nor understands HTTP, plus the structural-port pattern for framework-free packages.
  
  `using-redaction` covers compiling one `RedactionProfile` at construction, `collect()` per call, and redacting before the logger rather than expecting it to sanitise.
  
  `using-tsed-logger` covers injecting `Logger`, deriving scoped children, and registering a subclass under the `Logger` token — including the double-decoration mistake that registers two providers.
  
  `using-tsed-swagger` covers building `SwaggerDocumentConfig` instead of passing object literals, and the field names (`docs`, `security`) that are easy to guess wrong.

## 0.4.1

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

## 0.4.0

### Minor Changes

- [`9b1d46d`](https://github.com/radoslavirha/toolkit-hub/commit/9b1d46d4ef780917a346ac5d55aa8b59c685c083) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Flat metadata, redaction

## 0.3.2

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.3.1

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

## 0.3.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

## 0.2.5

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

## 0.2.4

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.2.3

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

## 0.2.2

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`6cc8552`](https://github.com/radoslavirha/toolkit-hub/commit/6cc85522c56030ceb55c03bb29e378143e0f836c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger improvements

## 0.2.1

### Patch Changes

- [`245878e`](https://github.com/radoslavirha/toolkit-hub/commit/245878e2265ae8d186bc5d341e430884ebcf4e43) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Rename logLevel to level

## 0.2.0

### Minor Changes

- [`8d9b7b5`](https://github.com/radoslavirha/toolkit-hub/commit/8d9b7b5f39ec183afa10a734b6d7d27e3deb9b40) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger implementation

## 0.1.2

### Patch Changes

- [`0f32705`](https://github.com/radoslavirha/toolkit-hub/commit/0f32705a03f539d5fd7345a35cff868b9e4ac2ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Log properties order

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

## 0.1.1

### Patch Changes

- [`42a27fb`](https://github.com/radoslavirha/toolkit-hub/commit/42a27fb39408a87bc6c3489a2c386c177f19a6dc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New logger (winston wrapper)
