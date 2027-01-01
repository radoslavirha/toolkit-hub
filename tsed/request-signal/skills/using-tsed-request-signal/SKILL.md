---
name: using-tsed-request-signal
description: Use when a Ts.ED route does slow work for its caller - database queries, calls to other APIs, long loops - and should stop when the client disconnects, or when an AbortSignal has to get from a controller to a repository or an HTTP client, in any repo that depends on @radoslavirha/tsed-request-signal. Says how to pass the signal down and what must not be aborted.
---

# Using @radoslavirha/tsed-request-signal

`@RequestSignal()` gives a controller method an `AbortSignal` that aborts when the client leaves.
`node_modules/@radoslavirha/tsed-request-signal/README.md` says when exactly.

- **Pass it down as an argument,** optional and last: `findBySlug(slug, signal?)`. Services are singletons and cannot inject it.
- **It does nothing by itself.** Whatever does the I/O has to take it: a Mongoose query option, `signal` of an HTTP client,
  `execute(fn, signal)` of `@radoslavirha/resilience`. Check `signal.throwIfAborted()` in a long loop.
- **Behind a policy use the signal that `fn` receives,** not the one of the request. Only the first one also ends at the
  timeout.
- **Do not abort a write halfway.** An aborted write may have happened all the same, and work of several steps stops between
  two of them. Pass the signal to what comes before the first write.
- **Not for work that goes on after the answer.** It has to finish also when the client has left.
- **An abort is no failure.** Do not count it, retry it or log it as an error.
- **No timeout of your own around it.** A deadline belongs to the policy.
