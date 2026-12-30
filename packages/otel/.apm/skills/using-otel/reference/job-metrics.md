# The `job.*` metrics

`runJob` and `recordJobSkip` record them. Never call the metric API in a job.

## Contents

- [The set](#the-set)
- [Rules for a further instrument](#rules-for-a-further-instrument)
- [Cardinality](#cardinality)
- [The shape of the scheduler](#the-shape-of-the-scheduler)
- [Why not `faas.*`](#why-not-faas)

## The set

| Metric | Instrument | Unit | Attributes |
|---|---|---|---|
| `job.run.duration` | Histogram | `s` | `job.name`, `job.run.outcome` = `success` or `failure` |
| `job.run.skips` | Counter | `{skip}` | `job.name`, `job.skip.reason` = `nothing_due` or `overrun` |
| `job.run.items` | Counter | `{item}` | `job.name`, `job.item.outcome` = `success` or `failure` |

- **There is no counter of runs.** The count of the histogram is the run rate, and its split by outcome the failure rate.
- **`job.run.items` is for a job that handles faults per item.** One that throws at the first fault does not need it: the
  outcome of the run says it.
- **`job.run.skips` tells idle from dead.** When nothing is due, the histogram stops moving and only this counter goes on.

## Rules for a further instrument

- **The name is `area.metric`,** without unit or `_total`. The unit goes into the metadata of the instrument.
- **Durations are in seconds, with explicit buckets.** The default buckets are made for milliseconds: all runs below a
  second land in the first ones.
- **A sum over all attributes has to mean something.** Do not count an inventory, such as the subscriptions loaded at
  start, as items handled.
- **Keep it in a `MeterInstruments`.**

## Cardinality

`job.name` is one value per job, chosen when the job is written. Never an id, a topic or a tenant: each value multiplies the
series of all three instruments, about 30 per job and pod. `runJob` does not copy the span attributes to the metrics, so an
id on the span does no harm.

## The shape of the scheduler

| | Arms itself again | Fixed rate |
|---|---|---|
| Code | `setTimeout` in a `finally`, after the work | `setInterval`, or a scheduler outside |
| Two runs at once | impossible | possible |
| `overrun` | never emit it, it can only be zero | emit it, or skipped runs are invisible |
| When a run is slow | the next one is late | the next one is dropped |

A job that arms itself again has no deadline, so its delay has no metric. The number to watch is the real period, which the
metrics have already. Compare it with the configured one:

```promql
1 / (
  sum(rate(job_run_duration_seconds_count{job_name="import_orders"}[5m]))
+ sum(rate(job_run_skips_total{job_name="import_orders"}[5m]))
)
```

## Why not `faas.*`

OpenTelemetry has no convention for a job inside a process. `faas.*` describes a function as a service: its required
attributes have no honest value for a timer, and the series would mix with those of real functions. `cicd.pipeline.run.*`
has the same shape but means a pipeline. `job.*` takes that shape, so a later standard is a rename.
