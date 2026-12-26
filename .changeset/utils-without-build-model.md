---
'@radoslavirha/utils': minor
---

The deprecated `CommonUtils.buildModel` is removed. It took partial data and returned the full type. Use `buildModelStrict`,
or `buildModelPartial` where properties are missing.
