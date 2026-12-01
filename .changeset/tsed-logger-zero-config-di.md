---
"@radoslavirha/tsed-logger": minor
---

**Breaking:** the `Logger` constructor takes one object. `metaProvider` moved from the second argument into the options, typed by the new `LoggerConstructorOptions`. Migrate `super(options, metaProvider)` to `super({ ...options, metaProvider })`.

The single parameter is `@Opts`, so `Logger` resolves through Ts.ED DI from the published build with no override registered, including when the build emits decorator metadata: the defaults apply and there is no `metaProvider`. Before, with metadata emitted, DI failed with `Given token is undefined`, or filled `metaProvider` with `new Function()`.
