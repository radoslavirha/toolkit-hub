---
"@radoslavirha/tsed-mongoose": major
---

- `buildMongoPayload` and `buildMongoUpdatePayload` drop `id`, `_id`, `createdAt`, `updatedAt` and every top-level key that starts with `$`. The types forbade the four fields already.
- `MongoConfigSchema` requires `enabled`. A configuration without it counted as switched off; write `"enabled": false`. A `CONFIGURATION.md` rendered from the schema changes, so write it anew with `vitest -u`.
