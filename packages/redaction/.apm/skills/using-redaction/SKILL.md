---
name: using-redaction
description: Use when logging anything that may contain secrets — request or response bodies, headers, query strings — or when adding a field to a redaction config. Covers building one RedactionProfile at construction, collecting values per call, and why redaction happens before the logger rather than inside it.
---

# Using @radoslavirha/redaction

Redaction is **compiled once and applied per call**. The cost is paid at construction so the
hot path stays cheap.

## Build the profile once

```ts
import { RedactionProfile } from '@radoslavirha/redaction';

const profile = new RedactionProfile({
    headers: { enabled: true, redactPaths: ['authorization'] },
    request: { enabled: true, redactPaths: ['password'] },
    response: { enabled: false, redactPaths: [] }
});
```

Construct it in your class constructor and keep it — never build one per request. Each
enabled field compiles a redactor, which is the expensive part.

## Use it per call

- `collect(values)` — the normal path: pass the fields you are about to log, get back only
  the enabled ones, redacted. Disabled fields are dropped rather than passed through.
- `redact(field, value)` — one field at a time
- `isEnabled(field)` — skip building an expensive value when nobody will log it

```ts
import { RedactionProfile } from '@radoslavirha/redaction';

const profile = new RedactionProfile({ request: { enabled: true, redactPaths: ['password'] } });
const meta = profile.collect({ request: { user: 'ada', password: 'hunter2' } });
// meta.request has password redacted; disabled fields are absent
```

A payload that is already JSON text (e.g. a proxied `await res.text()`) is parsed and redacted
too. Any other string — plain text, a raw query string like `a=1&token=x` — passes through
**unredacted**, because path selectors have nothing to address. Parse it into an object first.
A `Buffer` or `Uint8Array` is decoded as UTF-8 text first, so JSON held in bytes is redacted too.

## Redact before the logger, never inside it

`@radoslavirha/logger` is a pure transport: it does not inspect or sanitise what it is given.
If a payload reaches the logger unredacted, it is in the log. The order is always
`collect()` → `logger.info(...)`.

## Configuring fields

`RedactionConfig` is Zod-validated; `createRedactionSchema` builds a schema for a specific set
of field names so a service's configuration file is checked at startup rather than failing
when the first secret leaks.

`redactPaths` takes these selectors — do not invent other path expressions:

| Selector | Matches |
|---|---|
| `authorization` | a root-level property |
| `user.password` | an exact nested path |
| `items.*.token` | wildcard paths; each `*` stands for exactly one level |
| `["set-cookie"]` | the **required** bracket form for names that are not valid identifiers — bare `set-cookie` throws |

For a payload that is an array, they apply to the array and to each object in it, so one list covers
an endpoint that answers with one item or with many.

Selectors are case-sensitive, except root-level selectors in the field named `headers`, which
ignore case (`authorization` also redacts `Authorization`).

Give every field that can hold a credential a **default** selector list, so forgetting to
configure it is safe rather than silent. For HTTP headers the list already exists:

```ts
import { SENSITIVE_HEADER_SELECTORS, createRedactionSchema } from '@radoslavirha/redaction';

const Schema = createRedactionSchema({
    headers: [...SENSITIVE_HEADER_SELECTORS],
    request: []
});
```

A configured list **replaces** the default rather than extending it, and an explicit `[]`
means "redact nothing for this field" — so a caller can always opt out, deliberately.
