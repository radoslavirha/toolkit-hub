---
'@radoslavirha/tsed-platform': major
---

A route that takes the whole body as a model answers 400 when the request has no body, and OpenAPI marks the body as
required. Ts.ED called the handler with `undefined`. Add `@Optional()` to the parameter where the body may be left out.
With `requestValidation.strict` set to `false` this does not apply.

The message for a missing body now says what to send instead of `It should have required parameter 'undefined'`.
