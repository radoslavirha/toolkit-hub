---
name: using-knowledge-base-links
description: Use before writing code that finds links in knowledge-base markdown documents, tells external links from document links, or resolves a relative or absolute link target against a document id. Covers when @radoslavirha/knowledge-base-links applies.
---

# Using @radoslavirha/knowledge-base-links

This package is the one place for the link rules of knowledge-base markdown documents. Whatever
reads those links (a graph index) and whatever rewrites them (a mirroring step) must agree, so do
not write a second link parser or path resolver next to it.

It is framework-free: no Ts.ED, no DI.

Read `node_modules/@radoslavirha/knowledge-base-links/README.md` for what it exports.
