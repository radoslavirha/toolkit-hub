---
"@radoslavirha/tsed-platform": patch
---

An error that is not an HTTP exception is answered with a 500, also when it has a `status` or `statusCode`. An HTTP client keeps the status of the upstream's answer there, so a 401 of the upstream became a 401 of the service.

- Throw an exception of `@tsed/exceptions` where a service relied on the `status` of an error of its own.
- Errors of Express keep their status: those of `http-errors`, such as a 413 for a body that is too large, and the 400 for a path that cannot be decoded.
