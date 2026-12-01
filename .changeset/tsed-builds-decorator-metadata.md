---
"@radoslavirha/tsed-common": patch
"@radoslavirha/tsed-configuration": patch
"@radoslavirha/tsed-mongoose": patch
"@radoslavirha/tsed-platform": patch
"@radoslavirha/tsed-swagger": patch
---

Builds now emit decorator metadata (`design:type`, `design:paramtypes`), matching what the specs already compiled with. The unused `@swc/helpers` dependency is removed from `tsed-common`, `tsed-mongoose` and `tsed-swagger`.
