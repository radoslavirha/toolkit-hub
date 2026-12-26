---
'@radoslavirha/redaction': patch
---

A redactor no longer throws, for example `Cannot create property 'token' on string '***'`, when one selector censors an object
in which another selector censored something. It also never writes into the value it is given: a value with a circular
reference or a BigInt could keep `***` in place of its data.
