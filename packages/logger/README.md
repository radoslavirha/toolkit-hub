---
type: component
component: '@radoslavirha/logger'
description: OTEL-compliant structured JSON logger for Node.js, backed by Winston and free of Ts.ED.
tags: [observability, opentelemetry]
---

# @radoslavirha/logger

Structured logger for Node.js, backed by Winston. It writes one JSON line per call, with field names
aligned to OpenTelemetry. In a Ts.ED service use
[@radoslavirha/tsed-logger](../../tsed/logger/README.md), which makes it injectable and logs HTTP
requests.

The logger writes what it is given: it does not redact. Sanitise payloads, headers and query strings
first, for example with [@radoslavirha/redaction](../redaction/README.md).

## Installation

```bash
pnpm --filter YOUR_PACKAGE add @radoslavirha/logger
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `Logger` | writing log lines, and child loggers with a fixed `scope` |
| `LogLevel` | the lowest level to write, `INFO` by default |
| `LogErrorUtils` | error fields next to other metadata |

```ts check
import { Logger, LogErrorUtils, LogLevel } from '@radoslavirha/logger';
import { AsyncLocalStorage } from 'node:async_hooks';

const context = new AsyncLocalStorage<{ requestId: string }>();

const logger = new Logger({
    level: LogLevel.DEBUG,
    // Called for every line, so the value is always the current one
    metaProvider: () => ({ requestId: context.getStore()?.requestId })
});

const log = logger.child('ITEM_SERVICE');

log.info('Item created', { id: 'abc' });
// {"timestamp":"...","level":"info","message":"Item created","scope":"ITEM_SERVICE","requestId":"...","id":"abc"}

export function report(error: Error, id: string): void {
    log.error('Item failed', error);
    log.error('Item failed', { id, ...LogErrorUtils.toFields(error, { stack: false }) });
}
```

- A child inherits `enabled`, `level` and `metaProvider`, and shares the transport of its parent.
  `child(scope, { metaProvider })` adds fields. The child's value wins over the parent's, and the
  metadata of a call wins over both.
- `fatal` and `error` go to **stderr**, all other levels to **stdout**.
- `LogErrorUtils.toFields` returns only name, message and stack, so other properties of the error, such
  as headers or a request body, are not copied into the log.

## Errors in metadata

| Where the `Error` is | What is written |
|---|---|
| the metadata itself | `error_name`, `error_message`, `error_stack` |
| anywhere below it (`{ error }`, `{ job: { error } }`), or in the fields of `metaProvider` | `name`, `message`, `stack`, under its key |

Nothing else of an error is written: HTTP clients and drivers keep requests and connection data on their
errors. A property you need, such as `code`, goes into the metadata under a name of its own:
`log.error('Read failed', { error, code: error.code })`. `error_name` holds the `code` of an error that has
no name.

## Reserved keys

`timestamp`, `level`, `message` and `scope` belong to the logger, and its own value always wins. A
metadata key with one of these names is written as `meta_<key>`, on a root logger too:
`log.warn('Upstream call failed', { message: 'Service Unavailable' })` writes
`"message":"Upstream call failed"` and `"meta_message":"Service Unavailable"`.

Two more keys are renamed the same way, because they would lose data:

- `exception`: Winston silently drops a record that carries `exception: true`.
- an own `__proto__` key, as `JSON.parse` creates it: left alone it could change the prototype of the
  record.
