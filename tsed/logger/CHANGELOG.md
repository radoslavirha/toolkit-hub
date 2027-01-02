# @radoslavirha/tsed-logger

## 0.8.8

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/logger@0.5.3
  - @radoslavirha/redaction@0.5.2
  - @radoslavirha/utils@0.12.2

## 0.8.7

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/logger@0.5.2
  - @radoslavirha/redaction@0.5.1
  - @radoslavirha/utils@0.12.1

## 0.8.6

### Patch Changes

- [#512](https://github.com/radoslavirha/toolkit-hub/pull/512) [`b4f7fb5`](https://github.com/radoslavirha/toolkit-hub/commit/b4f7fb5b6f83267a445fb973a06cac429bc3cc5a) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - A request whose client disconnected before the response was finished is no longer logged as `info` "Request completed"
  with status 200. It is logged as `warn` "Request aborted", without `response`, and without `status` unless the headers
  were already sent.

- [#513](https://github.com/radoslavirha/toolkit-hub/pull/513) [`89293ab`](https://github.com/radoslavirha/toolkit-hub/commit/89293abedfa659970254dc80e8eae72595a4ca65) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - The request log `duration` is now measured from the start of the request. Without Ts.ED `logger.ignoreUrlPatterns` it
  was about 0, or covered only the time since the handler first used `$ctx.logger`.

- [#520](https://github.com/radoslavirha/toolkit-hub/pull/520) [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.5. Path parameters taken as a model (`@PathParams() params: Model`) are now validated: a value that
  does not match the model answers 400 instead of 500.

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`959f77f`](https://github.com/radoslavirha/toolkit-hub/commit/959f77f957a76af9a790cb98e6cd89af74dfe9ff), [`b122033`](https://github.com/radoslavirha/toolkit-hub/commit/b122033fff098d32ce197c86d745227edf257b37), [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/redaction@0.5.0
  - @radoslavirha/utils@0.12.0
  - @radoslavirha/logger@0.5.1

## 0.8.5

### Patch Changes

- [#505](https://github.com/radoslavirha/toolkit-hub/pull/505) [`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The README says when a validation error in the `response` field holds the rejected value, and no longer advises to redact `errors.*.data`. No runtime change in this package; the `error` lines follow `@radoslavirha/logger`.
- Updated dependencies [[`29cd1fc`](https://github.com/radoslavirha/toolkit-hub/commit/29cd1fcd14c07f597c7637ce7018d1316955e1f8), [`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0), [`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/logger@0.5.0
  - @radoslavirha/utils@0.11.1
  - @radoslavirha/redaction@0.4.0

## 0.8.4

### Patch Changes

- [#493](https://github.com/radoslavirha/toolkit-hub/pull/493) [`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.53.2, mongoose 9.13.6 (security), eslint 10.17.0, typescript-eslint 8.77.0, @stylistic/eslint-plugin 6.1.0, vitest and @vitest/coverage-v8 5.1.2, @testcontainers/mongodb 12.2.3, tsdown 0.23.11.
  
  `@stylistic/eslint-plugin` 6 is stricter: `indent` now also checks the indentation of property values, so `eslint --fix` may be needed after the update.
- Updated dependencies []:
  - @radoslavirha/logger@0.4.12
  - @radoslavirha/redaction@0.3.10
  - @radoslavirha/utils@0.11.0

## 0.8.3

### Patch Changes

- [#488](https://github.com/radoslavirha/toolkit-hub/pull/488) [`38bbd2d`](https://github.com/radoslavirha/toolkit-hub/commit/38bbd2d680f2fe2139f2b6f09d5adde3b025fe6d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.0.

## 0.8.2

### Patch Changes

- [#485](https://github.com/radoslavirha/toolkit-hub/pull/485) [`7da022e`](https://github.com/radoslavirha/toolkit-hub/commit/7da022e3f00a620bd16b1e165db3e7e9083f17c5) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Stop the logged error response body from leaking the request query string (e.g. the `ResourceNotFound` message of an unknown route), which bypassed the `query` redaction options.

## 0.8.1

### Patch Changes

- [#463](https://github.com/radoslavirha/toolkit-hub/pull/463) [`345184d`](https://github.com/radoslavirha/toolkit-hub/commit/345184d869301e30e0f19655c1461191af38ed3e) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Log the error body the client receives as `response` on failed requests instead of `"undefined"`.

## 0.8.0

### Minor Changes

- [#464](https://github.com/radoslavirha/toolkit-hub/pull/464) [`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - **Breaking:** the `Logger` constructor takes one object. `metaProvider` moved from the second argument into the options, typed by the new `LoggerConstructorOptions`. Migrate `super(options, metaProvider)` to `super({ ...options, metaProvider })`.
  
  The single parameter is `@Opts`, so `Logger` resolves through Ts.ED DI from the published build with no override registered, including when the build emits decorator metadata: the defaults apply and there is no `metaProvider`. Before, with metadata emitted, DI failed with `Given token is undefined`, or filled `metaProvider` with `new Function()`.

### Patch Changes

- Updated dependencies []:
  - @radoslavirha/logger@0.4.12
  - @radoslavirha/redaction@0.3.10
  - @radoslavirha/utils@0.11.0

## 0.7.12

### Patch Changes

- [#441](https://github.com/radoslavirha/toolkit-hub/pull/441) [`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.46.2, eslint 10.14.0, typescript-eslint 8.72.1, vitest and @vitest/coverage-v8 5.1.0, @swc/core 1.16.22, @swc/helpers 0.5.24, tsdown 0.23.7, tslib 2.9.1, mongoose 9.12.0, body-parser 2.4.0.
- Updated dependencies []:
  - @radoslavirha/logger@0.4.12
  - @radoslavirha/redaction@0.3.10
  - @radoslavirha/utils@0.11.0

## 0.7.11

### Patch Changes

- [#439](https://github.com/radoslavirha/toolkit-hub/pull/439) [`dbef0fc`](https://github.com/radoslavirha/toolkit-hub/commit/dbef0fc88d422747ef16548d9d0f3f544d54ffd8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Describe every field of `LoggerOptionsSchema` with `.describe()` (`enabled`, `requests` and all its fields), so `ConfigDocs.render` from `@radoslavirha/tsed-configuration` shows a description on every `logger.*` row.
- Updated dependencies [[`dbef0fc`](https://github.com/radoslavirha/toolkit-hub/commit/dbef0fc88d422747ef16548d9d0f3f544d54ffd8)]:
  - @radoslavirha/redaction@0.3.10

## 0.7.10

### Patch Changes

- [#433](https://github.com/radoslavirha/toolkit-hub/pull/433) [`6552880`](https://github.com/radoslavirha/toolkit-hub/commit/65528806a6aef03294e547be81db255526fde353) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Request logging no longer rejects when the response cannot be serialised (e.g. a circular object). The response is logged as `[[ UNSERIALIZABLE ]]` instead of crashing the process with an unhandled rejection.
- Updated dependencies [[`9b3cbcf`](https://github.com/radoslavirha/toolkit-hub/commit/9b3cbcf7e28b38dbef725b71de9049032af9aa32), [`3dba562`](https://github.com/radoslavirha/toolkit-hub/commit/3dba562c5dbe5c5cca35053e040360b8e9768cdf), [`520da4c`](https://github.com/radoslavirha/toolkit-hub/commit/520da4c11313973516d409d604bfb723481c62da)]:
  - @radoslavirha/utils@0.11.0
  - @radoslavirha/redaction@0.3.9
  - @radoslavirha/logger@0.4.12

## 0.7.9

### Patch Changes

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`435b661`](https://github.com/radoslavirha/toolkit-hub/commit/435b6610f5cfac388939a9f7c13a1b2c3b44658d), [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1)]:
  - @radoslavirha/utils@0.10.1
  - @radoslavirha/logger@0.4.11
  - @radoslavirha/redaction@0.3.8

## 0.7.8

### Patch Changes

- Updated dependencies [[`3d42698`](https://github.com/radoslavirha/toolkit-hub/commit/3d4269887e58a5c7e6a24ece84c6fae300448b89), [`5ccb18f`](https://github.com/radoslavirha/toolkit-hub/commit/5ccb18f7277db4acc6f6c0783e3424440c00b7b9)]:
  - @radoslavirha/logger@0.4.10
  - @radoslavirha/redaction@0.3.7

## 0.7.7

### Patch Changes

- [#306](https://github.com/radoslavirha/toolkit-hub/pull/306) [`3540efe`](https://github.com/radoslavirha/toolkit-hub/commit/3540efe5382ac5b44b619b45a818d007fdd9b5c4) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - The logged `response` is now serialised the way Ts.ED sends it, so `@Ignore`d fields no longer leak into logs and `response.redactPaths` match `@Name` aliases.

- [#308](https://github.com/radoslavirha/toolkit-hub/pull/308) [`ce825ee`](https://github.com/radoslavirha/toolkit-hub/commit/ce825ee036f3c4f5a55741cf37fa06ec01b46f81) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Request bodies with a non-text `Content-Type` (e.g. `image/png`) are now logged as `[[ BINARY ]]` instead of being decoded into mojibake.

- [#353](https://github.com/radoslavirha/toolkit-hub/pull/353) [`0da927a`](https://github.com/radoslavirha/toolkit-hub/commit/0da927afa53e2211b80735eb35b2c2cebeb255a6) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - A non-string `includes` query parameter (e.g. `?includes[a]=b`) no longer makes request logging throw an unhandled rejection that crashed the process.
- Updated dependencies [[`9d2a763`](https://github.com/radoslavirha/toolkit-hub/commit/9d2a76339474e8842a743651cd474be164d10b72), [`682b94b`](https://github.com/radoslavirha/toolkit-hub/commit/682b94bbe8389c2e5bd502dec279ffd68911c4d5), [`18615e6`](https://github.com/radoslavirha/toolkit-hub/commit/18615e60439f1a35b3b01fc6c9b3174d92a77d18), [`126c4b7`](https://github.com/radoslavirha/toolkit-hub/commit/126c4b7fb387cd4e811c6a5581ec5a1e31461c71), [`f753994`](https://github.com/radoslavirha/toolkit-hub/commit/f753994504a9f402891b39622b8c93b398ed8f81), [`c4ee4ea`](https://github.com/radoslavirha/toolkit-hub/commit/c4ee4eaf5e3df14f363cfd4048f2f448821d0a5f), [`86c4e7e`](https://github.com/radoslavirha/toolkit-hub/commit/86c4e7eb29cdcbac0aad270c69e5283c6f21ad1b), [`6f4848f`](https://github.com/radoslavirha/toolkit-hub/commit/6f4848f3b7de68ce3786b79a16f35808f680ac32), [`587cfcd`](https://github.com/radoslavirha/toolkit-hub/commit/587cfcd38efce491c81b1cc2fccb5a93459a6b23), [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42)]:
  - @radoslavirha/utils@0.10.0
  - @radoslavirha/redaction@0.3.6
  - @radoslavirha/logger@0.4.9

## 0.7.6

### Patch Changes

- [#280](https://github.com/radoslavirha/toolkit-hub/pull/280) [`f9f055f`](https://github.com/radoslavirha/toolkit-hub/commit/f9f055fa6057da99ffff2dae5a8cb97449865c1b) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Buffer request/response bodies are now decoded to text before logging, so `redactPaths` applies to them and they are no longer logged as JSON byte arrays.

- [#281](https://github.com/radoslavirha/toolkit-hub/pull/281) [`63717ae`](https://github.com/radoslavirha/toolkit-hub/commit/63717ae1735f276f2d8989d75961cdb945637319) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `requests.ignorePaths` entries written with a trailing slash (e.g. `/metrics/`) now suppress the path and everything beneath it; `/` suppresses all request logging.

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`2b5679a`](https://github.com/radoslavirha/toolkit-hub/commit/2b5679a3d30ee4dfa9db9d0ea4da73241a12ba46), [`c15879b`](https://github.com/radoslavirha/toolkit-hub/commit/c15879b40409decebf6ce44638151ef6ca3b8778), [`14f4409`](https://github.com/radoslavirha/toolkit-hub/commit/14f4409812be67337859b9389438a3b6c1c5493b), [`e83c3a0`](https://github.com/radoslavirha/toolkit-hub/commit/e83c3a0f8426e5060aae25289ee141c712f91455), [`481dbdb`](https://github.com/radoslavirha/toolkit-hub/commit/481dbdbf3d174959846f82b9af22af70ddc45528), [`91d5115`](https://github.com/radoslavirha/toolkit-hub/commit/91d5115b6f206a9c10d55f9b56b367870765726b), [`871821a`](https://github.com/radoslavirha/toolkit-hub/commit/871821a3238510580789809689c23577131e9a0c), [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb)]:
  - @radoslavirha/utils@0.9.5
  - @radoslavirha/logger@0.4.8
  - @radoslavirha/redaction@0.3.5

## 0.7.5

### Patch Changes

- Updated dependencies [[`eee3673`](https://github.com/radoslavirha/toolkit-hub/commit/eee3673b6486ce94e4d2e44a5c12f0c4c2321bb0)]:
  - @radoslavirha/utils@0.9.4
  - @radoslavirha/logger@0.4.7
  - @radoslavirha/redaction@0.3.4

## 0.7.4

### Patch Changes

- [#236](https://github.com/radoslavirha/toolkit-hub/pull/236) [`3bb4131`](https://github.com/radoslavirha/toolkit-hub/commit/3bb413173f0e374ca052c5c5901c8a8590cb6155) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Request logs now include the response body for `+json`/`+xml` media types such as `application/problem+json` and `application/vnd.api+json`, instead of `[[ BINARY ]]`.

- [#248](https://github.com/radoslavirha/toolkit-hub/pull/248) [`4171e73`](https://github.com/radoslavirha/toolkit-hub/commit/4171e733f87323d05c1b6737823ff608a72ec9a3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Request failure logs now keep a description of non-`Error` thrown values (strings, plain objects) in `error_message` instead of logging it as `undefined`.
- Updated dependencies [[`02251ff`](https://github.com/radoslavirha/toolkit-hub/commit/02251ff737c1cd9a8e5de1704e6b66d45b6263ec), [`8c4fcef`](https://github.com/radoslavirha/toolkit-hub/commit/8c4fcef1937e69b989efa13c4ec98df7671d7a05), [`b280595`](https://github.com/radoslavirha/toolkit-hub/commit/b2805953aaa6587532f8e2ae70180a754d9d2198), [`13ca524`](https://github.com/radoslavirha/toolkit-hub/commit/13ca52450814163eb5f694f1cc9b7b4d98f4f6c8), [`ad3a682`](https://github.com/radoslavirha/toolkit-hub/commit/ad3a682a226c392fe7b649306971bf8185c07520), [`5c65163`](https://github.com/radoslavirha/toolkit-hub/commit/5c65163cc3ee72e647212c56df326fd97782ddaf), [`cde53f4`](https://github.com/radoslavirha/toolkit-hub/commit/cde53f448f542aba0ab56ae20560c2c657f4ed6a), [`f755b36`](https://github.com/radoslavirha/toolkit-hub/commit/f755b36839bb31d02a9cbb7f8e6327cd616a745b), [`c253023`](https://github.com/radoslavirha/toolkit-hub/commit/c2530230f37ff68a9eed693b4acd94c9bd7a6230)]:
  - @radoslavirha/logger@0.4.6
  - @radoslavirha/redaction@0.3.3
  - @radoslavirha/utils@0.9.3

## 0.7.3

### Patch Changes

- [#197](https://github.com/radoslavirha/toolkit-hub/pull/197) [`4ef3d26`](https://github.com/radoslavirha/toolkit-hub/commit/4ef3d26b81c7ebfce1c33220542c798386b15adf) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Request logs no longer include the raw query string in the `url` field, so `requests.query.redactPaths` can't be bypassed.

## 0.7.2

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm
- Updated dependencies [[`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad)]:
  - @radoslavirha/logger@0.4.5
  - @radoslavirha/redaction@0.3.2
  - @radoslavirha/utils@0.9.2

## 0.7.1

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686)]:
  - @radoslavirha/logger@0.4.4
  - @radoslavirha/redaction@0.3.1
  - @radoslavirha/utils@0.9.1

## 0.7.0

### Minor Changes

- [#183](https://github.com/radoslavirha/toolkit-hub/pull/183) [`99ca5fd`](https://github.com/radoslavirha/toolkit-hub/commit/99ca5fd5f72596bf192e537f3f043ae54eee6ebc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redact credential-bearing request headers by default.
  
  `requests.headers.redactPaths` defaulted to `[]`, so a Ts.ED service that configured nothing
  logged every header verbatim — including a rejected `Authorization: Bearer …`, at `error`
  level, on every 401. A rejected token is frequently still a live one (minted for another
  audience, expired by seconds, valid against a different API), and those lines ship to log
  aggregation. Forgetting to configure redaction was silent, which made it the default outcome.
  
  `requests.headers.redactPaths` now defaults to
  `['authorization', 'cookie', '["set-cookie"]', '["proxy-authorization"]', '["x-api-key"]']`,
  exported from `@radoslavirha/redaction` as the new `SENSITIVE_HEADER_SELECTORS`. Header names
  are the one category of sensitive field knowable in advance — HTTP fixes them, the application
  does not — so `query`, `request` and `response` still default to `[]`: their field names belong
  to the service and guessing at them would censor the wrong things.
  
  A configured `redactPaths` **replaces** the default rather than extending it, so a caller still
  gets exactly the list it wrote, and `redactPaths: []` restores fully unredacted headers.
  
  `createRedactionSchema` also stops dropping a field's default selectors when that field is
  partially configured. Zod's `.default()` fires only on `undefined`, so `headers: { enabled:
  true }` used to skip the object-level default and fall back to the bare `[]` — the same
  fail-open, reachable from any consumer of the helper. The defaults are now declared on
  `redactPaths` as well, and `LoggerRequestOptionsSchema` derives its own default by parsing
  rather than restating it, so nested defaults can no longer drift.
  
  Minor, not major: no type, config key or call signature changes, every existing configuration
  keeps parsing and keeps meaning what it meant, and the opt-out is one line. This is the same
  shape of change as the `requests.ignorePaths` default in 0.6.0, which also altered what every
  consumer's logs contain and shipped as a minor. Anyone reading a header value out of their logs
  will lose it and must set `redactPaths` explicitly.

### Patch Changes

- Updated dependencies [[`99ca5fd`](https://github.com/radoslavirha/toolkit-hub/commit/99ca5fd5f72596bf192e537f3f043ae54eee6ebc)]:
  - @radoslavirha/redaction@0.3.0

## 0.6.4

### Patch Changes

- [#178](https://github.com/radoslavirha/toolkit-hub/pull/178) [`9be3b74`](https://github.com/radoslavirha/toolkit-hub/commit/9be3b74e90b7124a0812e0191b0b0f084dbbe6cc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Move the Ts.ED catalog to 8.38.2 and stop routing `Platform.bootstrap` through `PlatformExpress.bootstrap(settings)`.
  
  Ts.ED 8.38.2 funnels both `bootstrap()` overloads through `PlatformBuilder.options()`, which tells a root module from a settings object with `isClass()`. That helper returns `true` for plain objects — it only rejects `Object` itself — so a settings-only call is read as a root module and every key, `rootModule` included, is discarded. `Platform.bootstrap` now builds the `PlatformBuilder` directly, which is what the adapter did up to 8.38.0.
- Updated dependencies []:
  - @radoslavirha/logger@0.4.3
  - @radoslavirha/redaction@0.2.2
  - @radoslavirha/utils@0.9.0

## 0.6.3

### Patch Changes

- Updated dependencies [[`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a), [`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a)]:
  - @radoslavirha/redaction@0.2.2
  - @radoslavirha/logger@0.4.3
  - @radoslavirha/utils@0.9.0

## 0.6.2

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`4f38c21`](https://github.com/radoslavirha/toolkit-hub/commit/4f38c21f5849de053391774441ba0e7cdcbae451) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-logger` covers the child-scope convention and the rule that the logger is a pure transport that neither redacts nor understands HTTP, plus the structural-port pattern for framework-free packages.
  
  `using-redaction` covers compiling one `RedactionProfile` at construction, `collect()` per call, and redacting before the logger rather than expecting it to sanitise.
  
  `using-tsed-logger` covers injecting `Logger`, deriving scoped children, and registering a subclass under the `Logger` token — including the double-decoration mistake that registers two providers.
  
  `using-tsed-swagger` covers building `SwaggerDocumentConfig` instead of passing object literals, and the field names (`docs`, `security`) that are easy to guess wrong.
- Updated dependencies [[`4f38c21`](https://github.com/radoslavirha/toolkit-hub/commit/4f38c21f5849de053391774441ba0e7cdcbae451)]:
  - @radoslavirha/logger@0.4.2
  - @radoslavirha/redaction@0.2.1
  - @radoslavirha/utils@0.8.6

## 0.6.1

### Patch Changes

- Updated dependencies [[`086e150`](https://github.com/radoslavirha/toolkit-hub/commit/086e150cb25fe2aa84cb097a212547014f36acc8)]:
  - @radoslavirha/utils@0.8.5

## 0.6.0

### Minor Changes

- [`f7431d9`](https://github.com/radoslavirha/toolkit-hub/commit/f7431d9ed18e3dbb90d59709c3ea3a95c5dd7a28) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Add `requests.ignorePaths` to exclude paths from HTTP request/response logging.

  Matching is an anchored, case-sensitive prefix on a path-segment boundary against the
  request pathname with the query string stripped: `/health` suppresses `/health`,
  `/health/live` and `/health/ready?verbose=1`, but not `/healthchecks-admin`. The guard
  runs before any redaction work and applies to failed responses too — the filter is about
  the path, not the outcome.

  Defaults to `['/health', '/healthz']`, so Kubernetes probe traffic no longer produces a
  log line every few seconds for the life of every pod. Set `requests.ignorePaths: []` to
  restore the previous behaviour.

## 0.5.5

### Patch Changes

- [#153](https://github.com/radoslavirha/toolkit-hub/pull/153) [`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redaction package

- [#153](https://github.com/radoslavirha/toolkit-hub/pull/153) [`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Extract redaction into a standalone `@radoslavirha/redaction` package.

  Redaction was implemented inside `@radoslavirha/tsed-logger` and not exported, so any other
  package needing it (outbound HTTP clients, storage, messaging) had no way to reuse it. It is
  also not a logging concern — it sanitises values _before_ they reach a logger.

  - New `@radoslavirha/redaction`: `RedactionProfile` (redactors compiled **once** from
    configuration, then reused per call — `fast-redact` compiles via `new Function`, so building
    per call would dominate logging cost), plus the low-level `RedactionUtils` and the shared Zod
    `{ enabled, redactPaths }` configuration vocabulary.
  - `@radoslavirha/tsed-logger`: now consumes the new package instead of its own private copy.
    `RequestFieldOptionsSchema` is the shared schema, and `$onResponse` builds its redactors via
    `RedactionProfile`. **No behavioural change** — inbound request logging emits exactly the same
    lines, and `fast-redact` is no longer a direct dependency.

  `@radoslavirha/logger` is deliberately untouched: it stays a pure transport with no redaction
  and no `fast-redact`/`zod` dependency.

- Updated dependencies [[`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac), [`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac)]:
  - @radoslavirha/redaction@0.2.0

## 0.5.4

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

- Updated dependencies [[`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316)]:
  - @radoslavirha/logger@0.4.1
  - @radoslavirha/utils@0.8.4

## 0.5.3

### Patch Changes

- [`decb000`](https://github.com/radoslavirha/toolkit-hub/commit/decb0009c75cbb02b4ca3aca18b28a037bb19ca5) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

## 0.5.2

### Patch Changes

- [`8053320`](https://github.com/radoslavirha/toolkit-hub/commit/8053320d75a08cf8b1f0f340715a858c29f4f741) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redaction improvements

## 0.5.1

### Patch Changes

- Updated dependencies [[`57a17b4`](https://github.com/radoslavirha/toolkit-hub/commit/57a17b4381c427fd71b22a8aceaedc33568f8f1f)]:
  - @radoslavirha/utils@0.8.3

## 0.5.0

### Minor Changes

- [`9b1d46d`](https://github.com/radoslavirha/toolkit-hub/commit/9b1d46d4ef780917a346ac5d55aa8b59c685c083) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Flat metadata, redaction

### Patch Changes

- Updated dependencies [[`9b1d46d`](https://github.com/radoslavirha/toolkit-hub/commit/9b1d46d4ef780917a346ac5d55aa8b59c685c083)]:
  - @radoslavirha/logger@0.4.0

## 0.4.2

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7), [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255)]:
  - @radoslavirha/logger@0.3.2
  - @radoslavirha/utils@0.8.2

## 0.4.1

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

- Updated dependencies [[`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c)]:
  - @radoslavirha/logger@0.3.1
  - @radoslavirha/utils@0.8.1

## 0.4.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

### Patch Changes

- Updated dependencies [[`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677)]:
  - @radoslavirha/logger@0.3.0
  - @radoslavirha/utils@0.8.0

## 0.3.5

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

- Updated dependencies [[`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b)]:
  - @radoslavirha/logger@0.2.5
  - @radoslavirha/utils@0.7.7

## 0.3.4

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0)]:
  - @radoslavirha/logger@0.2.4
  - @radoslavirha/utils@0.7.6

## 0.3.3

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

- Updated dependencies [[`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e)]:
  - @radoslavirha/logger@0.2.3
  - @radoslavirha/utils@0.7.5

## 0.3.2

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`6cc8552`](https://github.com/radoslavirha/toolkit-hub/commit/6cc85522c56030ceb55c03bb29e378143e0f836c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger improvements

- Updated dependencies [[`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962), [`6cc8552`](https://github.com/radoslavirha/toolkit-hub/commit/6cc85522c56030ceb55c03bb29e378143e0f836c)]:
  - @radoslavirha/logger@0.2.2
  - @radoslavirha/utils@0.7.4

## 0.3.1

### Patch Changes

- [`245878e`](https://github.com/radoslavirha/toolkit-hub/commit/245878e2265ae8d186bc5d341e430884ebcf4e43) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Rename logLevel to level

- Updated dependencies [[`245878e`](https://github.com/radoslavirha/toolkit-hub/commit/245878e2265ae8d186bc5d341e430884ebcf4e43)]:
  - @radoslavirha/logger@0.2.1

## 0.3.0

### Minor Changes

- [`8d9b7b5`](https://github.com/radoslavirha/toolkit-hub/commit/8d9b7b5f39ec183afa10a734b6d7d27e3deb9b40) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Logger implementation

### Patch Changes

- Updated dependencies [[`8d9b7b5`](https://github.com/radoslavirha/toolkit-hub/commit/8d9b7b5f39ec183afa10a734b6d7d27e3deb9b40)]:
  - @radoslavirha/logger@0.2.0

## 0.2.1

### Patch Changes

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`0f32705`](https://github.com/radoslavirha/toolkit-hub/commit/0f32705a03f539d5fd7345a35cff868b9e4ac2ad), [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7)]:
  - @radoslavirha/logger@0.1.2

## 0.2.0

### Minor Changes

- [`9c53298`](https://github.com/radoslavirha/toolkit-hub/commit/9c53298648ff74b2d82319e5159b6718881fbc83) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New logger for Ts.ED APIs

### Patch Changes

- Updated dependencies [[`42a27fb`](https://github.com/radoslavirha/toolkit-hub/commit/42a27fb39408a87bc6c3489a2c386c177f19a6dc)]:
  - @radoslavirha/logger@0.1.1
