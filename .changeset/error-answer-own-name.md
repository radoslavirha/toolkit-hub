---
"@radoslavirha/tsed-platform": patch
---

An HTTP exception is answered with its own name, such as `BAD_GATEWAY`, also when it keeps the error that caused it as `origin`. The answer had the name of that error, such as `AggregateError`. A failed validation is answered with the same names as before, such as `AJV_VALIDATION_ERROR`.
