---
"@radoslavirha/tsed-configuration": patch
---

The schema now receives the merged configuration files as a plain object, so a root-level `z.preprocess` that guards on a plain object, or a root `z.record`, is no longer skipped or rejected.
