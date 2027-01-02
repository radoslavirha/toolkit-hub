# Testing the telemetry of an entry point

Without a running SDK the wrappers call their function and record nothing, so most specs need no setup. A spec that asserts
spans or metrics registers real providers, because the wrappers read the global ones.

Development dependencies: `@opentelemetry/context-async-hooks`, `@opentelemetry/sdk-metrics` and `@opentelemetry/sdk-trace`.

## Setup

```ts
import { context, metrics, trace } from '@opentelemetry/api';
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks';
import { MeterProvider, MetricReader } from '@opentelemetry/sdk-metrics';
import { InMemorySpanExporter, SimpleSpanProcessor, TracerProvider } from '@opentelemetry/sdk-trace';
import { afterEach, beforeEach } from 'vitest';

/** Collects on demand and starts no timer. */
class OnDemandMetricReader extends MetricReader {
    protected onForceFlush(): Promise<void> {
        return Promise.resolve();
    }

    protected onShutdown(): Promise<void> {
        return Promise.resolve();
    }
}

const exporter = new InMemorySpanExporter();
let reader: OnDemandMetricReader;

beforeEach(() => {
    trace.setGlobalTracerProvider(new TracerProvider({ spanProcessors: [new SimpleSpanProcessor({ exporter })] }));
    context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable());
    reader = new OnDemandMetricReader();
    metrics.setGlobalMeterProvider(new MeterProvider({ readers: [reader] }));
});

afterEach(() => {
    exporter.reset();
    trace.disable();
    context.disable();
    metrics.disable();
});
```

- **Without the context manager nothing nests,** and every span looks like a root.
- **Take a new `MeterProvider` for each test.** Counters never go down, so a shared one carries the counts of the test before.
- **A spec that follows a trace through a message** also sets `W3CTraceContextPropagator` with
  `propagation.setGlobalPropagator`, and undoes it with `propagation.disable()`.

## What to assert

1. The span of the entry point has no parent: `parentSpanContext` is `undefined`.
2. A span raised below it has its `spanId` as parent.
3. A run with `suppressTrace: true` emits no span and still records `job.run.duration`.
4. A handled fault shows: status `ERROR` on the span, `job.item.outcome` = `failure` in `job.run.items`.

```ts ignore
const { resourceMetrics } = await reader.collect();
const recorded = resourceMetrics.scopeMetrics.flatMap((scope) => scope.metrics).map((metric) => metric.descriptor.name);

expect(exporter.getFinishedSpans()).toHaveLength(0);
expect(recorded).toContain('job.run.duration');
```
