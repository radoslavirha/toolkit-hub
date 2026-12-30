---
name: using-resilience
description: Use when a call to a database, queue, socket or API needs a timeout, a retry or a circuit breaker, when a circuit breaker never opens or a retry repeats too much, when passing an AbortSignal through layers, or before writing a `setTimeout` race or a retry loop by hand - in any repo that depends on @radoslavirha/resilience. Says which policy to configure, how errors are classified and how signals travel.
---

# Using @radoslavirha/resilience

Do not write a retry loop, a `Promise.race` with a timer or a failure counter by hand, and do not import `cockatiel`
directly. For HTTP calls out, `@radoslavirha/http-provider` applies this package already: configure `resilience` there and
wrap nothing. `node_modules/@radoslavirha/resilience/README.md` has every option with its default.

## Keep one policy per dependency

```ts
import { ResiliencePolicyFactory } from '@radoslavirha/resilience';

enum Dependency { Orders = 'orders', Archive = 'archive' }

const policies = new ResiliencePolicyFactory<Dependency>({
    [Dependency.Orders]: { timeout: { ms: 2000 }, circuitBreaker: { minimumCalls: 5 } },
    [Dependency.Archive]: { timeout: { ms: 5000 }, retry: { count: 2 } }
});

export const readOrder = (url: string, parent?: AbortSignal): Promise<Response> =>
    policies.get(Dependency.Orders).execute((signal) => fetch(url, { signal }), parent);
```

- **Never build a policy per call.** The breaker counts within one policy, so a fresh one never opens.
- **Forward the `signal` that `execute` hands to the function, and only that one.** It covers the timeout and the parent. A
  timeout alone rejects the caller and leaves the work running.
- **A MongoDB query also needs `maxTimeMS`.** The signal stops the client, `maxTimeMS` the server.

## What surprises

- **A left out section is off, `{}` turns it on with defaults.** `retry: {}` still retries nothing: set `count`.
- **The timeout holds per attempt.** With `count: 2` a call can take three timeouts and two pauses.
- **A breaker of a dependency called less than five times per second never opens** with the defaults. Set `minimumCalls`, and
  keep the default window.
- **Without `shouldHandle` every error counts,** also a 404 and the error of the open breaker itself, which is then
  retried. Name the transient errors:

```ts
import { createResiliencePolicy } from '@radoslavirha/resilience';

const policy = createResiliencePolicy(
    { retry: { count: 2 }, circuitBreaker: {} },
    { shouldHandle: (error) => error instanceof TypeError }
);
```

- **Only what is safe to repeat may be retried.** A write that failed may have taken effect. Pass `{ retry: false }` as the
  third argument of `execute` for it: timeout and breaker still apply.

## Tell the outcomes apart

`isBrokenCircuitError(error)` means the call was never made: answer 503. `isTaskCancelledError(error)` means the timeout or
the caller ended it: look at the parent signal to see which. Use these guards and not `instanceof`.
