---
"@radoslavirha/config-eslint": patch
"@radoslavirha/config-tsdown": patch
"@radoslavirha/config-vitest": patch
"@radoslavirha/tsed-common": patch
"@radoslavirha/tsed-configuration": patch
"@radoslavirha/tsed-logger": patch
"@radoslavirha/tsed-mongoose": patch
"@radoslavirha/tsed-platform": patch
"@radoslavirha/tsed-swagger": patch
---

Update dependencies: Ts.ED 8.53.2, mongoose 9.13.6 (security), eslint 10.17.0, typescript-eslint 8.77.0, @stylistic/eslint-plugin 6.1.0, vitest and @vitest/coverage-v8 5.1.2, @testcontainers/mongodb 12.2.3, tsdown 0.23.11.

`@stylistic/eslint-plugin` 6 is stricter: `indent` now also checks the indentation of property values, so `eslint --fix` may be needed after the update.
