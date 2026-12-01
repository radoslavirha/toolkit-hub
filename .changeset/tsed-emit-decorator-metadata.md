---
"@radoslavirha/config-typescript": minor
---

`tsconfig.tsed.json` now sets `emitDecoratorMetadata`, so a build emits `design:paramtypes` and Ts.ED injects constructor parameters typed with a class without `@Inject(Token)`.

Migration for Ts.ED services and packages extending it: a constructor parameter of an injectable whose type is not a class (interface, type alias, options object, primitive) is now emitted as `Object`, and DI fails with `Unable to inject dependency. Given token is undefined`. Merge provider options, callbacks included, into one object parameter marked `@Opts` (once per constructor: it injects the same object into every parameter it marks); give other parameters `@Inject(Token)`. A `Function`-typed parameter is filled with `new Function()` instead of failing. Import types used only in a constructor signature with `import type`, or the build fails with `MISSING_EXPORT`.
