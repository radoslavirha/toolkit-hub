---
'@radoslavirha/tsed-logger': patch
---

The request log `duration` is now measured from the start of the request. Without Ts.ED `logger.ignoreUrlPatterns` it
was about 0, or covered only the time since the handler first used `$ctx.logger`.
