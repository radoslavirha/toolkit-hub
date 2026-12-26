---
"@radoslavirha/tsed-platform": patch
---

An HTTP exception is answered with its own `errors` only. The list of the error that caused it, kept as `origin`, was added to the answer, also with `errorDetails` off. For a refused connection it held address and port of the upstream. A failed validation still lists what failed.
