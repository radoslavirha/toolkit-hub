---
name: using-http-provider
description: Use when an app calls another HTTP API - adding an upstream to the configuration, sending a bearer token, an API token from a token endpoint, a service account token or a signed JWT, setting a timeout, retry or circuit breaker for requests, or before using axios or fetch directly - in any repo that depends on @radoslavirha/http-provider. Says how a provider is declared, which requests are retried, and what does not belong in application code.
---

# Using @radoslavirha/http-provider

Address, credentials, timeout, retry and breaker of an upstream are configuration. Code names the provider and calls it. In
a Ts.ED app, inject the clients through `@radoslavirha/tsed-http-provider`, which also logs them.
`node_modules/@radoslavirha/http-provider/README.md` has an example of each auth strategy.

## Declare the upstreams

```ts
import { HttpProviderFactory, createProvidersSchema } from '@radoslavirha/http-provider';
import { z } from 'zod';

export enum ExternalApi { Orders = 'ORDERS', Billing = 'BILLING' }

export const ConfigSchema = z.object({
    externalApis: createProvidersSchema(Object.values(ExternalApi))
});

export const createOrders = (config: z.infer<typeof ConfigSchema>) => {
    const client = new HttpProviderFactory(config.externalApis).get(ExternalApi.Orders);

    return {
        find: (id: string, signal?: AbortSignal) => client.get<{ id: string }>(`/orders/${encodeURIComponent(id)}`, { signal }),
        search: (query: object) => client.post<{ id: string }[]>('/orders/search', query, { retry: true })
    };
};
```

- **Use `createProvidersSchema` with an enum.** A missing upstream then stops the app at boot, not at the first call.
- **Create the factory once.** Tokens and breakers live in it.
- **A method answers with the body.** There is no `.data`.

## Leave these to the package

- **Tokens.** Do not fetch, cache or refresh one in application code. On a 401 the package drops the credential and sends
  the request once more.
- **Retries.** `POST` and `PATCH` are not retried, because the first attempt may have taken effect. Say `retry: true` for one
  that only reads, and `retry: false` for a conditional `PUT` or `DELETE`.
- **The client below.** `raw` is for an integration that adds interceptors, and for tests. Code that uses it is tied to
  axios.

## What surprises

- **`resilience` left out means no timeout at all.** Set at least `timeout` for every upstream.
- **`retry` needs a `count`,** and an upstream called less than five times per second needs `circuitBreaker.minimumCalls`, or
  its breaker never opens with the defaults.
- **`retriableStatusCodes` replaces the default list.** Name the defaults again when you add 429.
- **`transport` names a credential, it has no template.** `{ "name": "Authorization", "credential": "value", "prefix": "Bearer " }`.
  `value` is the name of the credential here; a fixed header has a field `value` instead of `credential`.
- **`token-exchange` without `expiresIn` keeps a token until a 401.** Set the path of the lifetime where the answer has one.
- **Two errors for an ended request.** A timeout rejects with `TaskCancelledError`, a cancellation by the caller with the
  `CanceledError` of axios.

## Health and logs

Report upstreams in a health check with `factory.degraded()`: it reads the breakers and sends no request. The package logs
nothing. Add logging, tracing or metrics in `onInstanceCreated`, which runs before the interceptors of the package, so that
a 401 is seen before it is repaired.
