---
type: component
component: '@radoslavirha/tsed-swagger'
description: Multi-version OpenAPI/Swagger documentation for Ts.ED applications, with branding and security scheme configuration.
tags: [tsed, openapi]
---

# @radoslavirha/tsed-swagger

Swagger UI and OpenAPI documents for a Ts.ED service, one document for each API version, and a landing
page that links them.

## Installation

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/tsed-swagger @radoslavirha/tsed-configuration \
    @radoslavirha/tsed-logger @radoslavirha/tsed-platform @radoslavirha/utils @tsed/di \
    @tsed/json-mapper @tsed/openspec @tsed/platform-http \
    @tsed/platform-params @tsed/platform-views @tsed/schema @tsed/swagger
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `SwaggerProvider` | turning a `SwaggerConfig` into the `swagger` settings of Ts.ED |
| `SwaggerConfig`, `SwaggerDocumentConfig`, `SwaggerUIConfig` | the models of that configuration |
| `SwaggerSecurityScheme` | naming a security scheme, in the configuration and in `@Security()` |
| `SwaggerController` | the landing page with a link to each document |

### 1. Describe the documents

`version` and `description` usually come from the configuration of the service, see
[@radoslavirha/tsed-configuration](../configuration/README.md).

```ts check
import { CommonUtils } from '@radoslavirha/utils';
import {
    SwaggerConfig, SwaggerDocumentConfig, SwaggerProvider, SwaggerSecurityScheme, SwaggerUIConfig
} from '@radoslavirha/tsed-swagger';

const swaggerConfig = CommonUtils.buildModelStrict(SwaggerConfig, {
    title: 'My API',
    version: '1.0.0',
    description: 'What the API is for',
    documents: [
        CommonUtils.buildModelStrict(SwaggerDocumentConfig, {
            docs: 'v1',
            security: [SwaggerSecurityScheme.BEARER_JWT]
        }),
        CommonUtils.buildModelStrict(SwaggerDocumentConfig, {
            docs: 'v2',
            security: [SwaggerSecurityScheme.BEARER_JWT, SwaggerSecurityScheme.BASIC],
            outFile: './openapi-v2.json' // optional: also writes the document to a file
        })
    ],
    swaggerUIOptions: CommonUtils.buildModelStrict(SwaggerUIConfig, { displayOperationId: true })
});

export const swagger = new SwaggerProvider(swaggerConfig).config;
```

Build the models with `CommonUtils.buildModelStrict`, not as object literals: it applies their defaults, and
the compiler reports a missing property.

`swaggerUIOptions` goes to Swagger UI as it is. Without a `validatorUrl` in it, no online validator is called.

### 2. Pass the settings to the server

```ts
const configuration: ServerConfiguration = {
    rootModule: Server,
    ...config.server,
    api: config.api,
    swagger
};
```

### 3. Mount the controllers

Mount `SwaggerController` at the root path, and your own controllers by value. A glob is resolved at
runtime, and after a build it silently matches nothing.

```ts
import { BaseServer } from '@radoslavirha/tsed-platform';
import { SwaggerController } from '@radoslavirha/tsed-swagger';
import { Configuration } from '@tsed/di';
import '@tsed/swagger'; // registers the module that serves the documents
import * as v1 from './controllers/v1/index.js';
import * as v2 from './controllers/v2/index.js';

@Configuration({
    mount: {
        '/': [SwaggerController],
        '/v1': Object.values(v1),
        '/v2': Object.values(v2)
    }
})
export class Server extends BaseServer {}
```

The landing page is at `/`, each document at `/{docs}/docs`, and its JSON at `/{docs}/docs/swagger.json`.

### 4. Assign controllers to a document

`@Docs()` comes from `@tsed/swagger` and takes the `docs` value of the document. A controller without it
appears in no document.

```ts
import { SwaggerSecurityScheme } from '@radoslavirha/tsed-swagger';
import { Controller } from '@tsed/di';
import { Get, Returns, Security } from '@tsed/schema';
import { Docs } from '@tsed/swagger';

@Docs('v1')
@Controller('/items')
@Security(SwaggerSecurityScheme.BEARER_JWT)
export class ItemController {
    @Get('/')
    @(Returns(200, Array).Of(ItemModel))
    list() { /* … */ }
}
```

`@Security()` takes one scheme: its further arguments are scopes, not schemes. Several decorators on one
operation mean that all of the schemes are required. A scheme also has to be listed in `security` of the
document, which is empty by default. The decorator only documents: it checks no credentials.

## Behind a proxy

Set `serverUrl` to the public address, with the path prefix that the proxy strips, for example
`https://api.example.com/my-api`. It is where Swagger UI loads the documents from, and the server that "Try
it out" sends requests to. Without it both lose the prefix.

The links on the landing page do not use `serverUrl`. They use `publicURL` of the
[service configuration](../configuration/README.md), else the `Host` and `X-Forwarded-Proto` headers.
