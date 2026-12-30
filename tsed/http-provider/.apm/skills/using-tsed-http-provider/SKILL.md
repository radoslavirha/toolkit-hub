---
name: using-tsed-http-provider
description: Use when a Ts.ED service calls another HTTP API - adding an external API to the configuration, writing an endpoint service, reacting to a 404 of the upstream, turning on logging of requests or responses, reporting an upstream in a health check, or debugging a 502, 503 or 504 - in any repo that depends on @radoslavirha/tsed-http-provider. Says what an endpoint service leaves to the package and what it has to do itself.
---

# Using @radoslavirha/tsed-http-provider

`node_modules/@radoslavirha/tsed-http-provider/README.md` has the set-up, the logging options and the table of failures.
The configuration of credentials, retry and circuit breaker is in the README of `@radoslavirha/http-provider`. An app does not
have that package itself, so read it at https://github.com/radoslavirha/toolkit-hub/blob/main/packages/http-provider/README.md.

## Write an endpoint service

One class per external API, with one method per call:

```ts
import { InjectHttpClient, UpstreamFailure, type HttpClient } from '@radoslavirha/tsed-http-provider';
import { Injectable, ProviderScope, Scope } from '@tsed/di';
import { NotFound } from '@tsed/exceptions';

enum ExternalApi { Catalog = 'CATALOG' }

@Injectable()
@Scope(ProviderScope.SINGLETON)
export class CatalogEndpoint {
    @InjectHttpClient(ExternalApi.Catalog)
    private readonly client!: HttpClient;

    public async fetchItem(sku: string, signal?: AbortSignal): Promise<object> {
        try {
            return await this.client.get<object>('/items', { params: { sku }, signal });
        } catch (error) {
            const failure = new UpstreamFailure(error);

            if (!failure.tokenRequestFailed && failure.status === 404) {
                throw new NotFound(`Item ${sku} not found.`);
            }

            throw error;
        }
    }
}
```

**Left to the package:** the base URL, credentials, timeout, retry, circuit breaker, the log line, and the translation of a
failure into 502, 503 or 504. So write no `try` around a call that needs none of its answers, no log line and no second
retry.

**Done in the class:**

- Parameters go into `params`, not into the path: there they are encoded.
- Turn the body into a DTO. The client returns what came over the wire, whatever type is written at the call.
- Take the `signal` of the request and pass it on. A call whose caller has left then ends.

## Avoid

- **An `axios` instance of your own.** It has neither credentials nor a log line, and nothing translates its failures.
- **`createExternalApisSchema(...)` marked optional.** A missing entry then fails at the first call instead of at boot.
- **The original error as second argument of a new exception.** Ts.ED appends its message to the answer, and it can name an
  internal host.
- **`request` or `response` logging without `redactPaths`.** Only headers have a default list. For an API that hands out tokens
  list the paths of these tokens.

## Find the fault

- **502, 503 or 504 of your own API:** the log line `Upstream HTTP request failed` in the scope `HTTP_CLIENT:<key>` has the
  original message.
- **Failures at the token endpoint** are logged under `<key>:auth`.
- **In a health check** use `degraded()` of `HttpProviderService`, which sends nothing. Such a check is not critical.
