---
type: component
component: '@radoslavirha/tsed-platform'
description: Express-based Ts.ED platform with server bootstrap, a base server with the standard middleware stack, and a performance-tracked handler pattern.
tags: [tsed, express]
---

# @radoslavirha/tsed-platform

Bootstrap of a Ts.ED service on Express: a base server with the usual middleware, strict request validation
and structured logs, and a base class for handlers.

## Installation

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/tsed-platform @radoslavirha/tsed-logger @tsed/ajv @tsed/core @tsed/di \
    @tsed/exceptions @tsed/json-mapper @tsed/platform-exceptions @tsed/platform-express \
    @tsed/platform-http @tsed/platform-log-request @tsed/platform-params @tsed/schema ajv
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `Platform` | starting the service |
| `ServerConfiguration` | typing its settings: those of Ts.ED plus the required `api` |
| `BaseServer` | the class your `Server` extends |
| `BaseHandler` | one operation that a controller delegates to, timed and logged |
| `TsEDLoggerBridge` | sending the log lines of Ts.ED to the injected `Logger`; `BaseServer` sets it up |

### Server

```ts
import { BaseServer } from '@radoslavirha/tsed-platform';
import { Configuration } from '@tsed/di';
import * as controllers from './controllers/index.js';

@Configuration({
    mount: { '/api': Object.values(controllers) }
})
export class Server extends BaseServer {}
```

Mount controllers by value. A glob is resolved at runtime, and after a build it silently matches nothing.

`BaseServer` registers cookie parsing, compression, and the JSON and URL-encoded body parsers. To add a
middleware, override `registerMiddlewares()`:

```ts check
import { BaseServer } from '@radoslavirha/tsed-platform';
import { Configuration } from '@tsed/di';

@Configuration({})
export class Server extends BaseServer {
    protected registerMiddlewares(): void {
        super.registerMiddlewares();
        this.app.use((_request: unknown, _response: unknown, next: () => void) => next());
    }
}
```

- If you override `$beforeRoutesInit`, call `super.$beforeRoutesInit()`, or nothing is registered.
- A body parser that you configure in `middlewares`, for example to set its `limit`, replaces the built-in one.
- CORS and method override are missing on purpose. The gateway in front of the service owns CORS, and the
  service sends no `Access-Control-*` header.

### Bootstrap

`ConfigService` is your subclass of `ConfigProvider` from
[@radoslavirha/tsed-configuration](../configuration/README.md).

```ts
import { Logger } from '@radoslavirha/tsed-logger';
import { Platform, ServerConfiguration } from '@radoslavirha/tsed-platform';
import { injector } from '@tsed/di';
import { ConfigService } from './config/ConfigService.js';
import { Server } from './Server.js';

const logger = injector().get<Logger>(Logger)!;

try {
    const config = injector().get<ConfigService>(ConfigService)!;

    const configuration: ServerConfiguration = {
        rootModule: Server,
        ...config.server,
        api: config.api
    };

    const platform = await Platform.bootstrap(configuration);
    await platform.listen();
} catch (error) {
    logger.error('Bootstrap failed', { error });
    process.exit(1);
}
```

### Handlers

```ts check
import { BaseHandler } from '@radoslavirha/tsed-platform';
import { Controller, Injectable } from '@tsed/di';
import { BodyParams, PathParams } from '@tsed/platform-params';
import { Property, Put, Returns } from '@tsed/schema';

class ItemRequest {
    @Property()
    name!: string;
}

class ItemResponse {
    @Property()
    id!: string;
}

@Injectable()
export class UpdateItemHandler extends BaseHandler<ItemRequest, ItemResponse> {
    protected async performOperation(request: ItemRequest, id: string): Promise<ItemResponse> {
        return { id: `${ id }-${ request.name }` };
    }
}

@Controller('/items')
export class ItemController {
    constructor(private readonly handler: UpdateItemHandler) {}

    @Put('/:id')
    @Returns(200, ItemResponse)
    async update(@PathParams('id') id: string, @BodyParams() request: ItemRequest): Promise<ItemResponse> {
        return this.handler.execute(request, id);
    }
}
```

Implement `performOperation`, call `execute`: it logs the duration at `debug`, and an error at `error` before it
throws it again, under the class name as scope. For an operation without input use `BaseHandler<void, Response>`.

### Log lines of Ts.ED

They arrive with the scope `TSED`. Their `debug` and `trace` lines are dropped whatever level you set, because
modules of Ts.ED log secrets there: `@tsed/mongoose` logs the connection options with the password.

## Error answers

`BaseServer` replaces the error filters of Ts.ED. Every error is answered with a JSON object of the same shape:

```json
{ "name": "NOT_FOUND", "message": "Item 42 does not exist.", "status": 404, "errors": [] }
```

What it says depends on one setting, `errorDetails`, and is the same wherever the service runs:

| What the handler throws | `errorDetails: false`, the default | `errorDetails: true` |
|---|---|---|
| an HTTP exception of `@tsed/exceptions`, such as `NotFound` | name, message, status, validation errors, and [`data`](#an-error-with-data) if it has any | the same and the stack |
| anything else, also a string | a 500 with name and message of that status: `INTERNAL_SERVER_ERROR` | a 500 with name, message and stack of the error |

Set it in the configuration of the service. `config.server` of
[@radoslavirha/tsed-configuration](../configuration/README.md) hands it to the server:

```json
{ "server": { "httpPort": 4000 }, "errorDetails": true }
```

- **The message of an HTTP exception always reaches the client.** Put nothing in it that the client may not read.
  An error passed as second argument, as in `new BadGateway('Upstream failed', error)`, counts: Ts.ED appends its message.
  Log that error instead. The answer has name, `errors` and headers of the exception, not those of that error.
- **Headers** set on an HTTP exception with `setHeader` are sent.
- **`status` and `headers` of any other error** do not count, because an HTTP client keeps those of the upstream's answer
  there. Only the errors of Express keep theirs: those of `http-errors`, such as a 413 for a body that is too large, and
  the 400 for a path that cannot be decoded.
- **The log has name, message and stack either way.**
- **A validation error never repeats the rejected value,** see
  [Server defaults](../configuration/README.md#server-defaults).
- **A body that cannot be parsed** is a 400 that says so. With `errorDetails` on it has the message of the parser, which
  quotes a part of the body.
- **A filter of your own** for `Error`, `Exception`, `String`, `MongooseError` or `MongoError` has to be imported after
  this package: Ts.ED keeps the one registered last. A filter for a class of your own works in any order.

### An error with data

To give the client more than a message, declare `data` in a subclass of the HTTP exception. `@Returns` with that class
puts it into OpenAPI:

```ts check
import { Controller } from '@tsed/di';
import { Conflict } from '@tsed/exceptions';
import { Get, Property, Required, Returns } from '@tsed/schema';

class ItemModel {
    @Property()
    name!: string;
}

export class ItemConflict extends Conflict {
    @Required()
    data: ItemModel;

    constructor(message: string, current: ItemModel) {
        super(message);
        this.data = current;
    }
}

@Controller('/items')
export class ItemController {
    @Get('/')
    @Returns(200, ItemModel)
    @Returns(ItemConflict.STATUS, ItemConflict)
    get(): ItemModel {
        throw new ItemConflict('The item changed.', { name: 'new name' });
    }
}
```

- The model of `data` decides what is sent, as in any response: `@Ignore`, `@Name` and the groups of `@Returns` apply.
- `data` always reaches the client, like the message. On an error that is not an HTTP exception it is never sent.
- `errors` is for a list of related errors, such as those of a validation.

## Strict request validation

Ts.ED's Ajv coerces every parameter (`coerceTypes: true`, coerced values returned), so a JSON
body `null` on a non-nullable `number` reaches the handler as `0`, `"42"` becomes `42`, and
`?b=foo` becomes `true`. `BaseServer` registers a `ValidationPipe` override that turns this off. Strict validation is
**on by default**; set `requestValidation.strict` to `false` to get the validation of Ts.ED back. Only the message for a
missing body stays different: that of Ts.ED names a parameter `undefined`.

```ts ignore
@Configuration({
    requestValidation: { strict: false } // escape hatch: Ts.ED coercion
})
export class Server extends BaseServer {}
```

With strict validation on (the default):

- **A missing body** is a 400 on every route that takes the whole body as a model, and OpenAPI marks the body as
  required. Ts.ED would call the handler with `undefined`. A body with another content type than the parsers know counts
  as missing, and an empty body sent as JSON counts as `{}`. Add `@Optional()` to the parameter where the body may be
  left out. A parameter without a model class (`unknown`, `object`, a union with `@OneOf`) or for one field of the body
  needs its own `@Required()`.
- **Body** is validated by a non-coercing Ajv built from the same Ajv (same options, `ajv-errors`,
  formats and `@Formats`). `null` passes only where the model is nullable; any wrong JSON type is a 400.
- **Query / path** keep coercion (values are strings), except that the text `null` becomes
  `null` only for nullable parameters, booleans accept only `true|false|1|0`, and an explicit
  `null` on a nullable parameter is accepted before the required check.
- **Header** parameters are not validated: Ts.ED's `@HeaderParams` defaults to `useValidation = false`,
  so the raw string reaches the handler (`x-dry-run: false` arrives as `"false"`, which is truthy).
  Opt in per parameter with `useValidation: true`; the strict pipe then coerces and validates it
  like a query parameter:

  ```typescript
  @Get('/')
  list(@HeaderParams({ expression: 'x-dry-run', useValidation: true }) dryRun?: boolean) {
    // 'false' -> false, 'foo' -> 400
  }
  ```

| | missing | `null` | valid | wrong JSON type |
|---|---|---|---|---|
| required | 400 | 400 | value | 400 |
| required + nullable | 400 | `null` | value | 400 |
| optional | absent | 400 | value | 400 |
| optional + nullable | absent | `null` | value | 400 |

A required string still rejects `""` (Ts.ED `@Required` implies `minLength: 1`). Limitation:
urlencoded and multipart bodies are validated strictly too, so their string values are not coerced.
