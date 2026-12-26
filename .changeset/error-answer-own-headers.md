---
"@radoslavirha/tsed-platform": patch
---

An error answer no longer sends headers that were not meant for the client. An error of an HTTP client can hold the headers of the upstream's answer, such as its cookies.

- An HTTP exception sends its own headers only. Those of the error that caused it, kept as `origin`, were sent too and replaced its own.
- Any other error sends none, except an error of `http-errors`, which Express uses.
