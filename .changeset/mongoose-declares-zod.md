---
'@radoslavirha/tsed-mongoose': patch
---

`zod` is now declared as a peer dependency, because `MongoConfigSchema` needs it. Without that, the import of the package could
fail in a service that does not list `zod` itself, for example with pnpm and `hoist: false`.
