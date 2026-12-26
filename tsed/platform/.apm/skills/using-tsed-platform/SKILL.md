---
name: using-tsed-platform
description: Use when bootstrapping a Ts.ED service, writing a Server class, adding Express middleware, mounting controllers, writing a handler that a controller delegates to, deciding what an error answer says, or returning data with an error. Covers Platform.bootstrap, extending BaseServer, the BaseHandler execute/performOperation split, the errorDetails setting, exceptions with data, required request bodies, and the mount and constructor mistakes that break dependency injection.
---

# Using @radoslavirha/tsed-platform

The package supplies four things: `Platform` (bootstrap), `BaseServer` (middleware stack and
lifecycle), `BaseHandler` (the unit a controller delegates to), and `ServerConfiguration`
(the settings type).

## Bootstrap

```ts ignore
const configuration: ServerConfiguration = {
    rootModule: Server,
    ...config.server,
    api: config.api
};

const platform = await Platform.bootstrap(configuration);
await platform.listen();
```

`bootstrap` takes settings only — the server class travels in them as `rootModule`, the shape
Ts.ED documents. `Platform` is a plain wrapper, not a `PlatformExpress` subclass.

`ServerConfiguration` is Ts.ED's configuration plus a **required** `api` property carrying
`APIInformation` (service, version, description, publicURL). It is generic over your own
settings, so service-specific configuration stays typed rather than cast.

## The Server

Extend `BaseServer` and configure it with `@Configuration`. `BaseServer` already registers
the standard Express stack — body parser, cookie parser, compression —
in `registerMiddlewares()`, which the base `$beforeRoutesInit` hook calls. To add your own,
override `registerMiddlewares()` and call `super`; do not rebuild the stack from scratch. If you
override `$beforeRoutesInit`, call `super.$beforeRoutesInit()` or the stack is not registered. CORS and method override are deliberately not part of it: the
gateway owns CORS, so the app must not emit `Access-Control-*` headers.

**Mount controllers by value, never by glob.** A glob is resolved at runtime against paths
that differ between `src` and `dist`, so it works in development and silently mounts nothing
after a build:

```ts ignore
// wrong — path depends on runtime layout
@Configuration({ mount: { '/api': [`${__dirname}/controllers/**/*.ts`] } })

// right — the compiler sees the controllers
import * as controllers from './controllers/index.js';
@Configuration({ mount: { '/api': [...Object.values(controllers)] } })
```

## Handlers

`BaseHandler<IRequest, IResponse>` splits the public entry point from the work:

- **You implement** `protected performOperation(request?, id?): Promise<IResponse>`
- **Callers use** `public execute(request?, id?)`, which times the call, logs at debug level,
  and re-throws after logging with handler context

So a controller stays thin — validate and delegate. The handler side is the part with a
contract to keep:

```ts
import { Injectable } from '@tsed/di';
import { Property } from '@tsed/schema';
import { BaseHandler } from '@radoslavirha/tsed-platform';

class ItemRequest {
    @Property() name!: string;
}

class ItemResponse {
    @Property() id!: string;
}

@Injectable()
export class ItemHandler extends BaseHandler<ItemRequest, ItemResponse> {
    protected async performOperation(request?: ItemRequest, id?: string): Promise<ItemResponse> {
        return { id: `${id}-${request?.name ?? ''}` };
    }
}
```

and the controller delegates to `execute`:

```ts ignore
@Controller('/items')
export class ItemController {
    constructor(private handler: ItemHandler) {}

    @Post('/:id')
    async handle(
        @Required() @PathParams('id') id: string,
        @Required() @BodyParams(ItemRequest) request: ItemRequest
    ): Promise<ItemResponse> {
        return this.handler.execute(request, id);
    }
}
```

Never call `performOperation` directly from a controller — that skips the timing, logging and
error handling that are the reason the base class exists.

**`BaseHandler` takes no constructor arguments.** Declare a constructor only to receive
injected dependencies, and still call `super()`:

```ts ignore
// wrong — implies the base needs arguments
constructor() { super(); }

// right — inject what the handler needs
constructor(private service: ItemService) { super(); }
```

## Configuration access

Resolve the configuration service once, at bootstrap, through the injector; inject it
everywhere else. Constructing it directly produces a second instance with its own state:

```ts ignore
// wrong
const config = new ConfigService();

// right — at bootstrap
const config = injector().get<ConfigService>(ConfigService);
// right — everywhere else
constructor(private config: ConfigService) {}
```

## Error answers

`BaseServer` replaces Ts.ED's error filters. Every error is answered with a JSON object holding
`name`, `message`, `status` and `errors`. One setting decides what it says, never the environment:
`errorDetails` at the top level of the JSON configuration, `false` by default. It reaches the server
through `...config.server`.

- **Off:** an HTTP exception (`NotFound`, `BadRequest`, …) answers with its own name, message and
  status. Anything else thrown is a 500 `INTERNAL_SERVER_ERROR`, also when it has a `status`: only
  errors of Express (`http-errors`) keep theirs.
- **On:** both answer with name, message, status and stack.

So throw an exception of `@tsed/exceptions` for everything the client should understand, with a
message the client may read, and let the rest become a 500. Do not catch an error only to hide its
message, and do not add a filter that branches on the environment. Do not pass the caught error as
second argument either (`new BadGateway('Upstream failed', error)`): Ts.ED appends its message to
yours. Log it instead.

When the client needs more than a message, declare `data` in a subclass of the exception and name
the class in `@Returns`. Never put data into `errors`, which has no type in OpenAPI, and write no
filter for it:

```ts
import { Conflict } from '@tsed/exceptions';
import { Property, Required } from '@tsed/schema';

class ItemModel {
    @Property() name!: string;
}

// on the route: @Returns(ItemConflict.STATUS, ItemConflict)
export class ItemConflict extends Conflict {
    @Required() data: ItemModel;

    constructor(message: string, current: ItemModel) {
        super(message);
        this.data = current;
    }
}
```

`@Ignore` and `@Name` of the model apply, and so do the groups of `@Returns`. `data` always reaches
the client, so put nothing in it that the client may not read.

Import a filter of your own for `Error`, `Exception` or `String` **after** `@radoslavirha/tsed-platform`:
Ts.ED keeps the one registered last, and in the other order yours never runs.

## Strict request validation

Ts.ED coerces request values by default (body `null` → `0`/`false`/`""`, `"42"` → `42`,
`?b=foo` → `true`). `BaseServer` validates strictly by default; opt out with
`requestValidation: { strict: false }` in the server `@Configuration`, which leaves everything but the
message for a missing body to Ts.ED. Strict mode validates
the body without coercion (`null` only where the model is nullable, wrong JSON types → 400) and
keeps coercion for query/path with `null` honoured only for nullable params and booleans
limited to `true|false|1|0`.

Strict mode also makes the body required on every route that takes it as a model: without one the
answer is a 400, and OpenAPI says so. An empty body sent as JSON counts as `{}`. Add `@Optional()`
where the body may be left out. A parameter without a model class (`unknown`, `object`, a union with
`@OneOf`) or for one field (`@BodyParams('name')`) stays optional until you add `@Required()`.

Header params are **not** validated: `@HeaderParams` defaults to `useValidation = false`, so
`x-dry-run: false` reaches the handler as the truthy string `"false"`. Opt in per parameter, and
the strict pipe then coerces and validates it like a query param:

```ts
import { Controller } from '@tsed/di';
import { HeaderParams } from '@tsed/platform-params';
import { Get } from '@tsed/schema';

@Controller('/items')
export class ItemsController {
  @Get('/')
  list(@HeaderParams({ expression: 'x-dry-run', useValidation: true }) dryRun?: boolean) {
    return { dryRun };
  }
}
```

## Logging

`BaseServer` wires Ts.ED's logger to the toolkit logger through `TsEDLoggerBridge`. Inject
`Logger` and call `logger.child('SCOPE')` rather than configuring transports yourself; the
scope convention is `SUBSYSTEM` or `SUBSYSTEM:instance`.

Ts.ED's own lines arrive under scope `TSED`. The bridge drops their debug and trace levels
whatever the app's level, because Ts.ED modules log internals there (`@tsed/mongoose` logs the
connection options, password included). App-scoped debug lines follow the configured level.
