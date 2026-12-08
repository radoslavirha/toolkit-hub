---
"@radoslavirha/tsed-platform": patch
---

`TsEDLoggerBridge` no longer emits Ts.ED's own debug and trace lines (scope `TSED`), whatever the app logger's level. `@tsed/mongoose` logs the MongoDB connection options, password included, at debug.
