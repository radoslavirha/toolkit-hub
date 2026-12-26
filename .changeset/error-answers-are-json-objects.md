---
'@radoslavirha/tsed-platform': major
---

Every error is answered with a JSON object holding `name`, `message`, `status` and `errors`. An error that is not an HTTP
exception used to answer with the text `InternalServerError`, sent as JSON without being valid JSON. With `errorDetails`
off it now answers with the name and the message of its HTTP status, for example `INTERNAL_SERVER_ERROR` and "Internal
Server Error". A client that compares the body with the old text has to change.

- An own status of the error counts only if it is a known 4xx or 5xx, else the answer is a 500.
- A body that is broken JSON, or JSON that is no object or array, is a 400 that says so.
- A thrown string is a 500 like any other error. It was a 404 with the string as HTML.
