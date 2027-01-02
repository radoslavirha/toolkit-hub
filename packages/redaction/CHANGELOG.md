# @radoslavirha/redaction

## 0.5.2

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/utils@0.12.2

## 0.5.1

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/utils@0.12.1

## 0.5.0

### Minor Changes

- [#518](https://github.com/radoslavirha/toolkit-hub/pull/518) [`959f77f`](https://github.com/radoslavirha/toolkit-hub/commit/959f77f957a76af9a790cb98e6cd89af74dfe9ff) Thanks [@radoslavirha](https://github.com/radoslavirha)! - A redactor now censors exactly what its selectors name. Some selectors with two or more wildcards, such as `*.*.a.a` or
  `*.a.*.a.a`, left matching values in the log. Check these before you update:
  
  - `*.*.*` and other selectors with several wildcards no longer censor values above the level they name. If you relied on
    that, name the level too, here with `*.*`.
  - A selected `null` is censored like any other value.
  - Selectors are checked more strictly: spaces around a selector, and quoted names with a bracket, comma, backslash or their
    own quote in it, now throw when the redactor is built.
  
  `@pinojs/redact` replaces `fast-redact`.

### Patch Changes

- [#517](https://github.com/radoslavirha/toolkit-hub/pull/517) [`b122033`](https://github.com/radoslavirha/toolkit-hub/commit/b122033fff098d32ce197c86d745227edf257b37) Thanks [@radoslavirha](https://github.com/radoslavirha)! - A redactor no longer throws, for example `Cannot create property 'token' on string '***'`, when one selector censors an object
  in which another selector censored something. It also never writes into the value it is given: a value with a circular
  reference or a BigInt could keep `***` in place of its data.

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/utils@0.12.0

## 0.4.0

### Minor Changes

- [#505](https://github.com/radoslavirha/toolkit-hub/pull/505) [`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Selectors also apply to each object of an array at the root: `token` now matches in `[{ "token": "a" }]`. What a selector matched before, it still matches.

### Patch Changes

- Updated dependencies [[`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/utils@0.11.1

## 0.3.10

### Patch Changes

- [#439](https://github.com/radoslavirha/toolkit-hub/pull/439) [`dbef0fc`](https://github.com/radoslavirha/toolkit-hub/commit/dbef0fc88d422747ef16548d9d0f3f544d54ffd8) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Describe `enabled` and `redactPaths` with `.describe()` in `RedactionFieldOptionsSchema` and every schema built by `createRedactionSchema`, so generated configuration docs show what each field does.

## 0.3.9

### Patch Changes

- [#404](https://github.com/radoslavirha/toolkit-hub/pull/404) [`3dba562`](https://github.com/radoslavirha/toolkit-hub/commit/3dba562c5dbe5c5cca35053e040360b8e9768cdf) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - A terminal-wildcard selector (`meta.*`) no longer throws a `TypeError` on JSON text where it lands on a number that a double cannot round-trip (`10.50`, `1e3`, large integers); such numbers are now held outside the traversed tree and written back unchanged.

- [#406](https://github.com/radoslavirha/toolkit-hub/pull/406) [`520da4c`](https://github.com/radoslavirha/toolkit-hub/commit/520da4c11313973516d409d604bfb723481c62da) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Case-insensitive root redaction no longer writes `***` into the caller's object when the input cannot be represented as JSON.
- Updated dependencies [[`9b3cbcf`](https://github.com/radoslavirha/toolkit-hub/commit/9b3cbcf7e28b38dbef725b71de9049032af9aa32)]:
  - @radoslavirha/utils@0.11.0

## 0.3.8

### Patch Changes

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`435b661`](https://github.com/radoslavirha/toolkit-hub/commit/435b6610f5cfac388939a9f7c13a1b2c3b44658d), [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1)]:
  - @radoslavirha/utils@0.10.1

## 0.3.7

### Patch Changes

- [#372](https://github.com/radoslavirha/toolkit-hub/pull/372) [`5ccb18f`](https://github.com/radoslavirha/toolkit-hub/commit/5ccb18f7277db4acc6f6c0783e3424440c00b7b9) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Redact JSON held in a `Buffer` or `Uint8Array`: binary input is now decoded as UTF-8 text before redaction instead of being serialised as a byte array that bypassed `redactPaths`.

## 0.3.6

### Patch Changes

- [#297](https://github.com/radoslavirha/toolkit-hub/pull/297) [`682b94b`](https://github.com/radoslavirha/toolkit-hub/commit/682b94bbe8389c2e5bd502dec279ffd68911c4d5) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - RedactionProfile now redacts `headers` root-level selectors case-insensitively, so `authorization` also censors `Authorization`.

- [#320](https://github.com/radoslavirha/toolkit-hub/pull/320) [`86c4e7e`](https://github.com/radoslavirha/toolkit-hub/commit/86c4e7eb29cdcbac0aad270c69e5283c6f21ad1b) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Redacting JSON text now keeps high-precision decimals and out-of-range number literals as received instead of rounding them or logging `null`.

- [#312](https://github.com/radoslavirha/toolkit-hub/pull/312) [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Agent skills only, no runtime code changed: name the Docker prerequisite for MongoDB testcontainers, add run-fix-rerun loops after linting, add an entity checklist to tsed-mongoose, inline the redaction selector syntax instead of pointing at the README, and stop stating section counts that had drifted.
- Updated dependencies [[`9d2a763`](https://github.com/radoslavirha/toolkit-hub/commit/9d2a76339474e8842a743651cd474be164d10b72), [`18615e6`](https://github.com/radoslavirha/toolkit-hub/commit/18615e60439f1a35b3b01fc6c9b3174d92a77d18), [`126c4b7`](https://github.com/radoslavirha/toolkit-hub/commit/126c4b7fb387cd4e811c6a5581ec5a1e31461c71), [`f753994`](https://github.com/radoslavirha/toolkit-hub/commit/f753994504a9f402891b39622b8c93b398ed8f81), [`6f4848f`](https://github.com/radoslavirha/toolkit-hub/commit/6f4848f3b7de68ce3786b79a16f35808f680ac32), [`587cfcd`](https://github.com/radoslavirha/toolkit-hub/commit/587cfcd38efce491c81b1cc2fccb5a93459a6b23), [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42)]:
  - @radoslavirha/utils@0.10.0

## 0.3.5

### Patch Changes

- [#290](https://github.com/radoslavirha/toolkit-hub/pull/290) [`91d5115`](https://github.com/radoslavirha/toolkit-hub/commit/91d5115b6f206a9c10d55f9b56b367870765726b) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Redact JSON text that starts with a UTF-8 byte order mark instead of logging it unredacted.

- [#291](https://github.com/radoslavirha/toolkit-hub/pull/291) [`871821a`](https://github.com/radoslavirha/toolkit-hub/commit/871821a3238510580789809689c23577131e9a0c) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Redacting JSON text no longer rounds integers above `Number.MAX_SAFE_INTEGER`; unredacted IDs keep their original digits.

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`2b5679a`](https://github.com/radoslavirha/toolkit-hub/commit/2b5679a3d30ee4dfa9db9d0ea4da73241a12ba46), [`c15879b`](https://github.com/radoslavirha/toolkit-hub/commit/c15879b40409decebf6ce44638151ef6ca3b8778), [`14f4409`](https://github.com/radoslavirha/toolkit-hub/commit/14f4409812be67337859b9389438a3b6c1c5493b), [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb)]:
  - @radoslavirha/utils@0.9.5

## 0.3.4

### Patch Changes

- Updated dependencies [[`eee3673`](https://github.com/radoslavirha/toolkit-hub/commit/eee3673b6486ce94e4d2e44a5c12f0c4c2321bb0)]:
  - @radoslavirha/utils@0.9.4

## 0.3.3

### Patch Changes

- [#225](https://github.com/radoslavirha/toolkit-hub/pull/225) [`b280595`](https://github.com/radoslavirha/toolkit-hub/commit/b2805953aaa6587532f8e2ae70180a754d9d2198) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redaction now censors configured paths in frozen objects (e.g. `Object.freeze`d DTOs, Immer/Redux state) instead of serialising their secrets in clear.

- [#250](https://github.com/radoslavirha/toolkit-hub/pull/250) [`5c65163`](https://github.com/radoslavirha/toolkit-hub/commit/5c65163cc3ee72e647212c56df326fd97782ddaf) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redact getter-only, non-writable and `toJSON()`-produced fields instead of serialising them in clear.

- [#256](https://github.com/radoslavirha/toolkit-hub/pull/256) [`c253023`](https://github.com/radoslavirha/toolkit-hub/commit/c2530230f37ff68a9eed693b4acd94c9bd7a6230) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redact configured paths in payloads that arrive as JSON text (e.g. a stringified response body) instead of logging them in clear.
- Updated dependencies [[`13ca524`](https://github.com/radoslavirha/toolkit-hub/commit/13ca52450814163eb5f694f1cc9b7b4d98f4f6c8), [`ad3a682`](https://github.com/radoslavirha/toolkit-hub/commit/ad3a682a226c392fe7b649306971bf8185c07520)]:
  - @radoslavirha/utils@0.9.3

## 0.3.2

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm
- Updated dependencies [[`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad)]:
  - @radoslavirha/utils@0.9.2

## 0.3.1

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686)]:
  - @radoslavirha/utils@0.9.1

## 0.3.0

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

## 0.2.2

### Patch Changes

- [#169](https://github.com/radoslavirha/toolkit-hub/pull/169) [`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Use the toolkit type guards instead of hand-rolled `typeof`/`undefined` checks. `StringUtils.isString`, `CommonUtils.isUndefined` and `CommonUtils.notUndefined` replace four raw checks in `redaction` and six in `logger`.
  
  Both packages gain `@radoslavirha/utils` as a dependency. They remain framework-agnostic — that has always meant no Ts.ED coupling, not no dependencies. Measured cost: 4.9 MB on disk and a 33 ms one-time import, with per-call overhead around 4 ns, which is immaterial next to the serialisation and transport work these packages do. Consumers that already depend on `@radoslavirha/utils` — every Ts.ED service, via `tsed-logger` — pay nothing.
  
  `RedactionProfile`'s enablement check keeps its own semantics rather than moving to `ObjectUtils.isEnabled`: absent options count as enabled here, while `isEnabled` requires an explicit `true`.
- Updated dependencies [[`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a)]:
  - @radoslavirha/utils@0.9.0

## 0.2.1

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`4f38c21`](https://github.com/radoslavirha/toolkit-hub/commit/4f38c21f5849de053391774441ba0e7cdcbae451) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-logger` covers the child-scope convention and the rule that the logger is a pure transport that neither redacts nor understands HTTP, plus the structural-port pattern for framework-free packages.
  
  `using-redaction` covers compiling one `RedactionProfile` at construction, `collect()` per call, and redacting before the logger rather than expecting it to sanitise.
  
  `using-tsed-logger` covers injecting `Logger`, deriving scoped children, and registering a subclass under the `Logger` token — including the double-decoration mistake that registers two providers.
  
  `using-tsed-swagger` covers building `SwaggerDocumentConfig` instead of passing object literals, and the field names (`docs`, `security`) that are easy to guess wrong.

## 0.2.0

### Minor Changes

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

### Patch Changes

- [#153](https://github.com/radoslavirha/toolkit-hub/pull/153) [`206c4e2`](https://github.com/radoslavirha/toolkit-hub/commit/206c4e27c818e5a086f846ac16fd65927a80c9ac) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Redaction package
