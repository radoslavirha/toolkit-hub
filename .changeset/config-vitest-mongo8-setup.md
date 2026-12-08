---
"@radoslavirha/config-vitest": minor
---

Add `@radoslavirha/config-vitest/mongo-setup`, a Vitest global setup that starts `mongo:8.2` through testcontainers and sets `process.env.MONGO_URL`, the variable `@tsed/testcontainers-mongo` helpers read. `MONGO_TEST_IMAGE` overrides the image. `@testcontainers/mongodb` is a new optional peer dependency.
