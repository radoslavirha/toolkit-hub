---
'@radoslavirha/redaction': minor
---

A redactor now censors exactly what its selectors name. Some selectors with two or more wildcards, such as `*.*.a.a` or
`*.a.*.a.a`, left matching values in the log. Check these before you update:

- `*.*.*` and other selectors with several wildcards no longer censor values above the level they name. If you relied on
  that, name the level too, here with `*.*`.
- A selected `null` is censored like any other value.
- Selectors are checked more strictly: spaces around a selector, and quoted names with a bracket, comma, backslash or their
  own quote in it, now throw when the redactor is built.

`@pinojs/redact` replaces `fast-redact`.
