---
type: component
component: '@radoslavirha/redaction'
description: Config-driven redaction of sensitive fields, compiled once and applied to payloads, headers and query strings before they reach a logger.
tags: [redaction, observability]
---

# @radoslavirha/redaction

Configuration-driven redaction of sensitive fields, **compiled once** and reused. Framework-free
and logger-free — it sanitises values *before* they reach a logger, so the logger stays a pure
transport.

Backed by [`@pinojs/redact`](https://github.com/pinojs/redact).

## Installation

```bash
pnpm --filter YOUR_PACKAGE add @radoslavirha/redaction zod
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `RedactionProfile` | redacting a set of named fields, compiled once from configuration |
| `createRedactionSchema` | a Zod schema for the redaction settings of a service, with default selectors per field |
| `SENSITIVE_HEADER_SELECTORS` | the default selectors for HTTP headers |
| `RedactionFieldOptionsSchema` | the schema of one field, when you build the object yourself |
| `RedactionUtils` | one redactor without a profile. **Cache what `compileRedactor` returns** |

```ts check
import { RedactionProfile } from '@radoslavirha/redaction';

// Once, at construction: compiles a redactor for each enabled field
const profile = new RedactionProfile({
    headers: { enabled: true, redactPaths: ['authorization'] },
    request: { enabled: true, redactPaths: ['password'] },
    response: { enabled: false, redactPaths: [] }
});

// Per call: only runs the compiled functions
export const meta = profile.collect({
    headers: { authorization: 'Bearer abc' },
    request: { user: 'me', password: 'secret' },
    response: { token: 'abc' }
});
// { headers: '{"authorization":"***"}', request: '{"user":"me","password":"***"}' }
```

A field that is disabled or not configured is **left out** of the result, so it is never logged
unredacted.

## Why a profile

Building a redactor checks and prepares its selectors, which **must not happen per call**.
`RedactionProfile` compiles every enabled field once at construction, so a wrong selector stops the
service at start; `collect()` and `redact()` only invoke the already-compiled functions.

Build one profile per long-lived thing — a logger, an HTTP provider entry, a repository — and
reuse it for the lifetime of the process.

## Selector syntax

| Selector | Matches |
|---|---|
| `authorization` | a root-level property |
| `user.password` | an exact nested path |
| `items.*.token` | wildcard paths; each `*` stands for exactly one level |
| `["set-cookie"]` | **required** bracket form for names that are not valid identifiers (e.g. containing a hyphen) |

When the payload is an array, the selectors apply to the array and to each object in it: `token` matches in
`[{ "token": "a" }]`, and so does `*.token`.

An index or a wildcard can also stand in brackets: `items[0].token`, `items[*].token`. Anything else throws when the
redactor is built: `set-cookie` written bare, `a[]`, or a quoted name with a bracket, comma, backslash or its own quote in it.

**Case:** selectors are exact, with one exception. In a `RedactionProfile`, the field named
`headers` matches **root-level** selectors case-insensitively (HTTP header names are), so
`authorization` also redacts `Authorization`; the original spelling is kept in the output.
Nested and wildcard selectors, and every other field (body, query, …), stay case-sensitive.

## What a redactor accepts

A redactor without selectors returns strings unchanged, `undefined` as `'undefined'`, and otherwise
JSON-stringifies — falling back to `String(value)` when that yields `undefined` (e.g. symbols)
and to `[[ UNSERIALIZABLE ]]` on circular references.

A redactor with configured paths also accepts a payload that arrives as JSON **text**: a string
that parses as a JSON object or array is redacted as that value and re-serialised compactly, so
`'{"access_token":"x"}'` logs as `{"access_token":"***"}`. A leading UTF-8 byte order
mark (as `Buffer#toString('utf8')` keeps it) is ignored, and numbers a
double cannot represent exactly (large integers, high-precision decimals, out-of-range
literals) keep their original text. Any other string — plain text, a raw
query string such as `a=1&token=x`, a JSON primitive — cannot be addressed by path selectors and
is logged unchanged. Parse such payloads into an object before redacting them.

A `Uint8Array` (including `Buffer`) is decoded as UTF-8 text first and then handled as a string, so
JSON held in bytes (e.g. `Buffer.from(await res.arrayBuffer())`) is redacted too.

## Configuration

```ts check
import { RedactionProfile, SENSITIVE_HEADER_SELECTORS, createRedactionSchema } from '@radoslavirha/redaction';

// Default selectors per field; the configuration may override or disable any field
export const HttpRedactionSchema = createRedactionSchema({
    headers: [...SENSITIVE_HEADER_SELECTORS],
    query: [],
    request: [],
    response: []
});

export const profile = new RedactionProfile(HttpRedactionSchema.parse({}));
```

A configured `redactPaths` **replaces** the field's default — it is never appended to it, so a
caller gets exactly the list it wrote, and an explicit `[]` means "redact nothing here". The
default survives a partially configured field too: `headers: { enabled: true }` keeps the
default selectors rather than falling back to an empty list.

### Header selectors

`SENSITIVE_HEADER_SELECTORS` holds the names of headers that commonly carry a credential. Header names
are the one category of sensitive field knowable in advance — HTTP fixes them,
the application does not. Body and query field names are application-specific, so this package
never guesses at those. Vendor headers that would rarely match are deliberately left out: a
selector that never fires makes the list look more complete than it is.

## Notes

- Redaction is **caller-side and opt-in** — this package cannot stop someone logging a raw
  object. Packages that handle credentials should ship safe defaults (e.g. auth headers
  redacted unless explicitly disabled).
- Deciding whether a payload is safe to serialise at all (binary bodies, huge blobs) is domain
  logic and belongs to the caller, not here.
