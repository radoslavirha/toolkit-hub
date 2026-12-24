---
"@radoslavirha/logger": minor
---

**Breaking:** an `Error` in a log line gives name, message and stack only, at the top (`error_name`, `error_message`, `error_stack`) and nested at any depth. Its other properties, such as `code`, are left out. To log one, put it into the metadata yourself: `log.error('Read failed', { error, code: error.code })`.
