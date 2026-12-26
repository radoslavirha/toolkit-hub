---
type: component
component: '@radoslavirha/tsed-logger'
description: Ts.ED injectable logger wrapping @radoslavirha/logger, with HTTP request and response logging.
tags: [tsed, observability, opentelemetry]
---

# @radoslavirha/tsed-logger

[@radoslavirha/logger](../../packages/logger/README.md) as an injectable of Ts.ED, with one log line for
each HTTP request. Every package of a service injects the same `Logger`, and the service decides how it
is configured. Outside of Ts.ED use `@radoslavirha/logger` itself.

## Installation

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/tsed-logger @tsed/core @tsed/di @tsed/json-mapper @tsed/platform-http
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `Logger` | the class to inject, and the DI token a service overrides |
| `LoggerOptionsSchema` | the logger part of the configuration schema of a service |
| `LoggerMetadata` | typing your own metadata fields, by declaration merging |
| `LogLevel` | naming a level without depending on `@radoslavirha/logger` |

Inject `Logger` and give each class its own scope:

```ts check
import { Injectable } from '@tsed/di';
import { Logger } from '@radoslavirha/tsed-logger';

@Injectable()
export class Service {
    private readonly log = this.logger.child('ITEM_SERVICE');

    constructor(private readonly logger: Logger) {}

    public process(id: string): void {
        this.log.info('Processing', { id });
    }
}
```

Without further set-up DI creates the logger with the default options.

### Configuring it in a service

1. Add `LoggerOptionsSchema` to the configuration schema, as `logger: LoggerOptionsSchema`. See
   [@radoslavirha/tsed-configuration](../configuration/README.md).
2. Override the token with a class that reads the configuration:

```ts
import { Injectable, ProviderScope } from '@tsed/di';
import { Logger } from '@radoslavirha/tsed-logger';
import { ConfigService } from './ConfigService.js';

@Injectable({ token: Logger, scope: ProviderScope.SINGLETON })
export class LoggerProvider extends Logger {
    constructor(configService: ConfigService) {
        super({
            ...configService.config.logger,
            metaProvider: () => ({ requestId: getRequestId() }) // optional, called for every line
        });
    }
}
```

**Do not add a second `@Injectable()` to this class.** The one with `token` already replaces the
provider; a second one registers the lifecycle hooks twice, so each request is logged twice.

### Typing your own metadata

`Logger` is not generic. Extend the empty interface `LoggerMetadata`, and `metaProvider` and the metadata
of each call are typed everywhere:

```ts
// src/types/tsed-logger.d.ts
import '@radoslavirha/tsed-logger';

declare module '@radoslavirha/tsed-logger' {
    interface LoggerMetadata {
        requestId?: string;
    }
}
```

## Request logging

Ts.ED calls the `$onResponse` hook of the logger by itself, so `Server` needs no code for it. A line has
the scope `HTTP_REQUEST`: `info` with "Request completed" below status 400, `error` with "Request failed"
from 400 on.

A client that disconnects before the response is finished gives `warn` with "Request aborted" instead. The line
has no `response`, and no `status` unless the headers were already sent. It is written at the moment of the
disconnect, so what the handler does afterwards, a failure included, is not in it.

```json
{
    "timestamp": "2026-03-20T10:00:00.000Z",
    "level": "error",
    "message": "Request failed",
    "scope": "HTTP_REQUEST",
    "reqId": "req-abc",
    "method": "POST",
    "url": "/api/items",
    "status": 422,
    "duration": 15,
    "headers": "{\"content-type\":\"application/json\"}",
    "query": "{\"page\":\"1\"}",
    "request": "{\"key\":\"value\"}",
    "response": "{\"name\":\"BadRequest\"}",
    "error_name": "BadRequest",
    "error_message": "Validation failed",
    "error_stack": "Error: Validation failed\n    at ..."
}
```

If the handler threw something that is not an `Error` (a string, or an object without a `message`),
`error_name` and `error_stack` are left out and `error_message` holds the value as a string.

What is logged is set in the configuration of the service. Everything is on by default:

```json
{
    "logger": {
        "level": "info",
        "requests": {
            "headers": { "enabled": false },
            "query": { "redactPaths": ["token"] },
            "request": { "redactPaths": ["password", "user.secret"] },
            "response": { "redactPaths": ["items.*.token"] },
            "stack": false,
            "ignorePaths": ["/health", "/metrics"]
        }
    }
}
```

### Redaction

- **Headers are redacted by default:** the names in `SENSITIVE_HEADER_SELECTORS` of
  [@radoslavirha/redaction](../../packages/redaction/README.md), which also explains the selectors. A
  rejected token is often still a live one, so a 401 is no reason to log it.
- **Nothing is redacted by default in `query`, `request` and `response`.** Their field names belong to the
  application and cannot be guessed: name the sensitive ones yourself.
- **A configured `redactPaths` replaces the default,** it does not extend it. `["x-trace-token"]` without
  its bracket form throws, `["[\"x-trace-token\"]"]` redacts that header and nothing else, and `[]` logs
  the headers as they are. `"headers": { "enabled": true }` keeps the default.
- **`response` is what the client receives:** fields hidden by `@Ignore` or `@Groups` are absent, and the
  selectors use the names of `@Name`. When a request failed and the handler returned nothing, it is the
  error body of Ts.ED. A validation error in it holds no rejected value with the
  [server defaults](../configuration/README.md#server-defaults) of `@radoslavirha/tsed-configuration`; without
  them the value is in the message and in `errors[].data`.

### Paths without a log line

`ignorePaths` holds prefixes that match whole path segments, case-sensitive and without the query string:
`/health` covers `/health`, `/health/live` and `/health/ready?x=1`, but not `/healthchecks-admin`. `/`
covers every path. Failed requests on these paths are not logged either.

The default is `/health` and `/healthz`, the probes of Kubernetes; `[]` logs them. The `request.end` line
of Ts.ED comes from another logger. `getServerDefaultConfig()` of
[@radoslavirha/tsed-configuration](../configuration/README.md) silences it for the same two paths.

## Testing

Import the override once, in a setup file, because loading it registers it. Name that file in
`setupFiles` of the Vitest configuration. Specs then use only `Logger`, for example
`PlatformTest.get(Logger)`.

```ts
// test/setup.ts
import '../src/config/LoggerProvider.js';
```
