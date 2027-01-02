---
name: using-otel
description: Use when adding anything that starts work in an app - a poller, cron, timer, `setInterval` or `setTimeout` loop, socket listener, queue consumer, startup task - or a call out over a protocol without instrumentation, when creating a metric, when traces show up as single spans without a parent, when log lines have no `trace_id`, or when starting and stopping OpenTelemetry - in any repo that depends on @radoslavirha/otel. Says which wrapper an entry point needs, when a job gets metrics, and how to sample a loop.
---

# Using @radoslavirha/otel

Every unit of work starts at an entry point, and an entry point has two obligations:

1. **It gets a root span.** Without one, each instrumented call below it (MongoDB, HTTP) starts a trace of its own, and the
   log lines below it have no `trace_id`. A log line without trace context means a missing span, never a logging fault.
2. **Scheduled work also gets metrics.** Whether a job runs, how long it takes and whether it fails has to be answerable
   without a trace. Traces are sampled, metrics are not: `runJob` gives both from one call.

`node_modules/@radoslavirha/otel/README.md` has the start, the shutdown and the configuration.

| Read | When |
|---|---|
| [reference/job-metrics.md](reference/job-metrics.md) | You write a panel or an alert on `job.*`, add an instrument or an attribute, or build a job with a fixed rate |
| [reference/testing.md](reference/testing.md) | You write the spec of an entry point |

## Choose the wrapper

| Entry point | Span from | Job metrics |
|---|---|---|
| HTTP request in, call out over `http` or `https` | the automatic instrumentation | no |
| MQTT message in, out | `withMqttConsumeSpan`, `withMqttPublishSpan` | no |
| Any other message in (queue, socket) | `withEntryPointSpan`, kind `CONSUMER` | no, this is traffic |
| Timer, poller, cron, startup task | `runJob` | yes |
| Call out over anything else (datagram, `fetch`) | `withClientSpan` | no |

A job is work that the process schedules for itself. Traffic is not, however it arrives: its rate is set by the client.

```ts
import { SpanKind } from '@opentelemetry/api';
import { recordJobSkip, runJob, withClientSpan, withEntryPointSpan } from '@radoslavirha/otel';

const JOB_IMPORT_ORDERS = 'import_orders';
const IMPORT_TRACER = 'order-import';
const QUEUE_TRACER = 'order-queue';

export const importOrders = async (due: string[], traced: boolean): Promise<void> => {
    if (due.length === 0) {
        recordJobSkip({ name: JOB_IMPORT_ORDERS, reason: 'nothing_due' });
        return;
    }

    await runJob(
        { name: JOB_IMPORT_ORDERS, tracer: IMPORT_TRACER, suppressTrace: !traced },
        async ({ recordItem }) => {
            for (const url of due) {
                const ok = await withClientSpan({ name: 'fetch order', tracer: IMPORT_TRACER }, async () => (await fetch(url)).ok);
                recordItem(ok ? 'success' : 'failure');
            }
        }
    );
};

export const onMessage = (handle: () => Promise<void>): Promise<void> =>
    withEntryPointSpan({ name: 'process order', tracer: QUEUE_TRACER, kind: SpanKind.CONSUMER }, handle);
```

Take these and not `withSpan`. A `setTimeout` callback inherits the context that scheduled it, so a loop that arms itself
again inside its own span would grow one endless trace. `runJob` and `withEntryPointSpan` start a new one.

## Checklist

1. **Wrap the whole unit of work,** the reply included. What is left out ends up in another trace.
2. **Choose the kind on purpose:** `INTERNAL` (default) for a timer, `CONSUMER` for what arrived from outside, `CLIENT` for a
   call out.
3. **Keep every name in a constant** in one file of the app: span names, attribute keys, `job.name`. Dashboards query them,
   and a mistyped key is invisible instead of broken.
4. **No ids in a span name or a `job.name`.** `read meter`, not `read meter 442`. For MQTT give `topicTemplate`.
5. **Attribute names from the semantic conventions** where one exists (`server.address`, `messaging.*`), else below a prefix
   of the app.
6. **An identifier is a string, a quantity is a number.** An id that looks like a number is still a name.
7. **Record a fault that the code handles itself:** `recordSpanError` on the span, `recordItem('failure')` for the metric. A
   job that catches the faults of its items reports `success` for every run, also when each item fails.
8. **Record a run that did not happen** with `recordJobSkip`. Otherwise an idle job looks like a dead one.
9. **Assert the span and the metric in a spec.**

## Sample a loop that never stops

A loop of 5 seconds makes about 17 000 equal traces a day. Decide for each run and pass `suppressTrace`:

- **It is not the same as leaving the wrapper out.** Without a span and without suppression, every call below starts a trace
  of its own again.
- **Do not decide by time alone.** Trace at most one run per interval, and always a run that touches something already
  failing.
- **Never sample a metric.** `runJob` records it either way.
- **What a suppressed run causes is untraced too,** such as a message that it publishes.

## Traps

- **Use the exported `openTelemetry`** for start and shutdown. A new `OpenTelemetryService` knows nothing of the SDK that
  runs, so its shutdown does nothing and the last spans are lost.
- **Keep instruments in `MeterInstruments`** and call `get()` for each recording. One created before the SDK starts records
  nothing for good.
- **Pass the user properties of `withMqttPublishSpan` on as they are,** `undefined` included. MQTT.js drops a packet with an
  empty object there without an error.
- **Add no dependency to `@radoslavirha/otel` for an instrumentation.** The app passes it in through
  `extraInstrumentations`.
