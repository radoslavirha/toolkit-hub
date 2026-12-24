---
type: component
component: '@radoslavirha/tsed-configuration'
description: Configuration provider for Ts.ED services that merges JSON files, environment variables and package.json and validates them with Zod.
tags: [tsed, config, validation]
---

# @radoslavirha/tsed-configuration

Configuration of a Ts.ED service: merges JSON files, environment variables and `package.json`, validates
the result with a Zod schema when the service starts, and renders a reference page from that schema.

## Installation

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/tsed-configuration @tsed/ajv @tsed/di @tsed/schema zod
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `BaseConfig` | the Zod schema that yours extends |
| `ConfigProvider` | the base class of the `ConfigService` you inject |
| `ConfigDocs` | rendering a `CONFIGURATION.md` from the schema |
| `getServerDefaultConfig` | the Ts.ED settings each service starts with |
| `getHelmetDefaultDirectives` | a content security policy under which Swagger UI works |
| `BaseConfigProvider` | a small provider of your own whose `config` cannot be changed from outside |

### 1. Define the schema and the service

```ts check
import { BaseConfig, ConfigProvider, ConfigProviderOptions } from '@radoslavirha/tsed-configuration';
import { Injectable } from '@tsed/di';
import { z } from 'zod';

export const AppConfigSchema = BaseConfig.extend({
    databaseUrl: z.string().describe('Connection string of the database.')
});

export type AppConfig = z.infer<typeof AppConfigSchema>;

@Injectable()
export class ConfigService extends ConfigProvider<AppConfig> {
    public static readonly options: ConfigProviderOptions<AppConfig> = { schema: AppConfigSchema };

    constructor() {
        super(ConfigService.options);
    }
}
```

### 2. Add the values

The files in `config/` are read by the [config](https://www.npmjs.com/package/config) library. From the lowest
to the highest priority:

1. `config/default.json`
2. `config/{NODE_ENV}.json`, for example `config/production.json`
3. environment variables that `config/custom-environment-variables.json` maps to a key

```json
{
    "server": { "httpPort": "PORT" },
    "databaseUrl": "DATABASE_URL"
}
```

- `NODE_ENV` only picks the file. Do not make behaviour depend on it: add a key for that.
- `.env` files are not loaded. Set the variables where the process is started.
- `server` needs `httpPort`, also as a numeric string. Its other keys go to Ts.ED unchanged.
- `errorDetails`, next to `server`, puts the message and the stack of an error into the answer. It is off by default,
  see [Error answers](../platform/README.md#error-answers).
- The version and description of the service always come from `package.json`, and so does its name unless
  `serviceName` is set.

### 3. Use it

At bootstrap take it from the injector, everywhere else inject it. `new ConfigService()` would be a second
instance that loads everything again.

```ts
import { Platform, ServerConfiguration } from '@radoslavirha/tsed-platform';
import { injector } from '@tsed/di';
import { ConfigService } from './ConfigService.js';
import { Server } from './Server.js';

const config = injector().get<ConfigService>(ConfigService)!;

const configuration: ServerConfiguration = {
    rootModule: Server,
    ...config.server,
    api: config.api
};

const platform = await Platform.bootstrap(configuration);
await platform.listen();
```

`config.config` is your validated configuration. Every getter returns a deep copy, so changing the result
changes nothing, and in a hot path it is worth reading a value once.

## Server defaults

`config.server` is `getServerDefaultConfig()` with your `server` block and `errorDetails` on top. The merge is shallow:
a key you set replaces the default whole. This matters for `logger`, whose default keeps the `/health` and `/healthz`
probes out of the `request.end` line of Ts.ED. The request log of
[@radoslavirha/tsed-logger](../logger/README.md) is separate and has its own `ignorePaths`.

It matters for `ajv` too. Its default names the path and the rule in a validation error and leaves the rejected value
out, both in the answer and in the log. To change another option of Ajv, start from the default:

```ts check
import { getServerDefaultConfig } from '@radoslavirha/tsed-configuration';

export const ajv = { ...getServerDefaultConfig().ajv, allErrors: false };
```

## A reference page for every service

`ConfigDocs.render` turns the schema, with the fields of `BaseConfig`, into Markdown: what can be configured is
then readable without the source. Commit the page and let a test keep it current. The test fails when the
schema changed and the page did not, and `vitest -u` rewrites the page.

```ts
import { ConfigDocs } from '@radoslavirha/tsed-configuration';
import { expect, it } from 'vitest';
import { AppConfigSchema } from './AppConfigSchema.js';

it('CONFIGURATION.md matches the schema', async () => {
    await expect(ConfigDocs.render(AppConfigSchema, { title: 'my-api' }))
        .toMatchFileSnapshot('../CONFIGURATION.md');
});
```

- **Descriptions come from `.describe()`,** not from JSDoc.
- **The page shows the input of the schema, not its output:** a key with a default is optional, and the result
  of a transform is not shown. A default filled in by `z.preprocess` is invisible, so name it in
  `.describe()`.
- **Anything with keys of its own is folded** into a closed `<details>` block, at every depth. A union is
  printed in full wherever it occurs. `collapseSections` folds the top-level sections too.
