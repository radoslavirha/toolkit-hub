---
"@radoslavirha/tsed-platform": major
---

The error answers of a service depend on the setting `server.errorDetails` and are the same wherever it runs.

- Off, the default: an unexpected error answers only `InternalServerError`, and an HTTP exception answers with name, message and status.
- On: both answer with name, message, status and stack.
- Errors named `MongooseError` and `MongoError` answer 500 instead of 400.
- `@tsed/exceptions` and `@tsed/platform-exceptions` are new peer dependencies.
- A filter of your own for `Error` or `Exception` has to be imported after this package.
