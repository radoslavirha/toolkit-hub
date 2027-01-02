---
name: using-health
description: Use when writing a health check for a database, broker or upstream API, deciding whether a failing dependency may take a pod out of service, choosing what a readiness or liveness probe answers, or debugging a probe that times out or reports the wrong state - in any repo that depends on @radoslavirha/health. Says when a check is critical, what a check may do and what its result must not contain.
---

# Using @radoslavirha/health

A Ts.ED API registers its checks through `@radoslavirha/tsed-health`, which has the endpoints. This package has the
contract of a check and the registry. `node_modules/@radoslavirha/health/README.md` has the configuration and the roll-up.

## Write a check

```ts
import { HealthStatus, type HealthCheck, type HealthCheckResult } from '@radoslavirha/health';

interface Store {
    ping(signal: AbortSignal): Promise<void>;
}

export class StoreHealthCheck implements HealthCheck {
    public readonly name = 'store';
    public readonly critical = true;

    public constructor(private readonly store: Store) {}

    public async check(signal: AbortSignal): Promise<HealthCheckResult> {
        await this.store.ping(signal);

        return { status: HealthStatus.Pass };
    }
}
```

- **Let it throw.** The registry turns an error into a `fail` that shows the name of the error only. Its message often has
  the address or the credentials of the connection in it.
- **Pass the `signal` on** to whatever does the I/O. Without that, a check past its deadline is reported and goes on
  holding its connection.

## Decide `critical` by what a restart can fix

- `true` only for what this pod cannot work without: its own database, its own broker.
- `false` for everything else, above all an API of somebody else. A critical check there takes all pods out of service
  while the other side is down, and turns their outage into yours.

A failed check that is not critical makes the report `warn` with status 200. That is the intended state and no fault to
repair.

## Keep the result harmless

`/health` is readable by anything that reaches the pod. `detail` is a state name such as `disconnected`: no URL, no host
name, no credential, no stack trace, no `error.message`.

## Do not

- **Run a check through a retry or a circuit breaker.** The probe has its own retry, and probe traffic would open a breaker
  that guards real requests. To report an upstream, read the breaker that its real traffic already uses, such as
  `degraded()` of `@radoslavirha/http-provider`. That sends no request.
- **Register a check for its own sake.** An app without dependencies registers none and reports `pass`.
- **Raise `checkTimeoutMs` above the timeout of the probe.** The probe is then cut off without a body, and nothing says
  which check was slow.
