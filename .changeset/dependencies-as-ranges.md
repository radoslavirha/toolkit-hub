---
"@radoslavirha/config-eslint": patch
"@radoslavirha/config-tsdown": patch
"@radoslavirha/config-typescript": patch
"@radoslavirha/config-vitest": patch
"@radoslavirha/knowledge-base-links": patch
"@radoslavirha/logger": patch
"@radoslavirha/redaction": patch
"@radoslavirha/types": patch
"@radoslavirha/utils": patch
"@radoslavirha/tsed-common": patch
"@radoslavirha/tsed-configuration": patch
"@radoslavirha/tsed-logger": patch
"@radoslavirha/tsed-mongoose": patch
"@radoslavirha/tsed-platform": patch
"@radoslavirha/tsed-swagger": patch
---

Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
