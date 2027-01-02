---
name: using-tsed-health
description: Use when adding health endpoints or a health check to a Ts.ED API, deciding whether a dependency is critical, wiring SIGTERM, graceful shutdown or crash handling, or debugging a pod that never gets ready or a check that never runs - in any repo that depends on @radoslavirha/tsed-health. Says how a check is registered, what it may report and which mistakes stay silent.
---

# Using @radoslavirha/tsed-health

`node_modules/@radoslavirha/tsed-health/README.md` has the set-up in `Server.ts` and `index.ts`, the endpoints and the
shutdown.

## Register a check

```ts
import { HEALTH_CHECKS, HealthStatus, type HealthCheck, type HealthCheckResult } from '@radoslavirha/tsed-health';
import { Injectable, ProviderScope, Scope } from '@tsed/di';

@Injectable()
export class BrokerClient {
    public connected = false;
}

@Injectable({ type: HEALTH_CHECKS })
@Scope(ProviderScope.SINGLETON)
export class BrokerHealthCheck implements HealthCheck {
    public readonly name = 'broker';
    public readonly critical = true;

    public constructor(private readonly client: BrokerClient) {}

    public check(): HealthCheckResult {
        return this.client.connected ? { status: HealthStatus.Pass } : { status: HealthStatus.Fail, detail: 'disconnected' };
    }
}
```

- **Without `type: HEALTH_CHECKS` it is skipped silently.** It is injected like any provider and never evaluated, so the app
  reports healthy.
- **A file that nothing imports registers nothing.** `Server.ts` imports the folder of the checks for its side effect.
- **Assert the names of the registered checks** in the integration test of the app. A test for status 200 passes without any
  check.
- **MongoDB has its check already:** `MongoHealthCheck` of `@radoslavirha/tsed-mongoose/health`.

## Decide what it reports

- **`critical: true` only for what the pod cannot work without,** its own database for example. Never for a third party:
  its outage would take all pods out of service.
- **Switched off by configuration is a `pass`,** with a detail such as `disabled`. A `fail` keeps a correct deployment out of
  service, without a restart and without an error in the log.
- **`detail` never holds a URL, a host, a credential or a stack trace.** `/health` is readable by whatever reaches the pod.

## Leave liveness alone

`/health/live` asks no dependency, on purpose. With a database in it, one short outage restarts all pods at the same time,
and they reconnect at the same time. A dependency belongs to readiness.

## Shut down

- Use `createShutdownHandler` and `CrashHandler` instead of handlers of your own. Ts.ED has no hook before a shutdown:
  when `$onDestroy` runs, the connections are being closed already.
- Not for `beforeExit`: that is no signal.
- Flush the telemetry in `onStopped` of both, so that the log lines of the shutdown arrive.
