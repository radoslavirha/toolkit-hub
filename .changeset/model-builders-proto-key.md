---
"@radoslavirha/utils": patch
---

`CommonUtils.buildModel`, `buildModelStrict`, `buildModelPartial` and `buildModelCore` ignore an own key `__proto__` in the data, so a model always keeps its class.
