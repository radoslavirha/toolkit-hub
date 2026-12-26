---
'@radoslavirha/tsed-logger': patch
---

A request whose client disconnected before the response was finished is no longer logged as `info` "Request completed"
with status 200. It is logged as `warn` "Request aborted", without `response`, and without `status` unless the headers
were already sent.
