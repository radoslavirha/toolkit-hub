---
"@radoslavirha/config-vitest": minor
---

The coverage report no longer counts the fallback that the compiler writes into decorator metadata (`typeof Token === "undefined" ? Object : Token`), because no test can take it. A branch threshold that was lowered for decorated classes can go up again. `defaultConfig` is now typed as `ViteUserConfig`.
