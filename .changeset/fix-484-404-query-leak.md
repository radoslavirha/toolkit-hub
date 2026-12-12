---
'@radoslavirha/tsed-logger': patch
---

Stop the logged error response body from leaking the request query string (e.g. the `ResourceNotFound` message of an unknown route), which bypassed the `query` redaction options.
