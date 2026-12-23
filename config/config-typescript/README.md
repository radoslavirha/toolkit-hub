---
type: component
component: '@radoslavirha/config-typescript'
description: Strict base tsconfig presets for Ts.ED services, Node.js packages, React libraries and React Vite apps.
tags: [build-tooling, typescript]
---

# @radoslavirha/config-typescript

Strict TypeScript presets, one for each kind of package.

## Installation

```bash
pnpm --filter YOUR_PACKAGE add -D @radoslavirha/config-typescript typescript tslib
```

The [root README](../../README.md#installation) has the registry set-up.

## Presets

| Preset | For |
|---|---|
| `tsconfig.tsed.json` | Ts.ED services and packages: decorators with metadata |
| `tsconfig.node.json` | Node.js packages without decorators |
| `tsconfig.react.json` | React packages that are built and published |
| `tsconfig.react-app.json` | React apps that Vite bundles: no output, stricter checks |
| `tsconfig.base.json` | the shared base, for a preset of your own |
| `tsconfig.json` | an alias of `tsconfig.tsed.json`, kept for older projects |

The Ts.ED and Node.js presets set `rootDir` and `include` to the `src` folder of your package:

```json
{
    "extends": "@radoslavirha/config-typescript/tsconfig.tsed.json"
}
```

The React presets set neither, nor an `outDir`:

```json
{
    "extends": "@radoslavirha/config-typescript/tsconfig.react-app.json",
    "compilerOptions": {
        "types": ["vitest/globals", "node"]
    },
    "include": ["src", "vite.config.ts"]
}
```

## Dependency injection with the Ts.ED preset

`emitDecoratorMetadata` makes the build emit `design:paramtypes`, so Ts.ED injects constructor
parameters by their class type without `@Inject(Token)`. A parameter whose type is not a class (an
interface, type alias, options object, function or primitive) is emitted as `Object` or `Function`,
which DI cannot resolve: `Unable to inject dependency. Given token is undefined`. For each such
parameter in an injectable:

- **Provider options:** merge them, callbacks included, into one object parameter marked `@Opts`. Use
  `@Opts` once per constructor: it injects the same object into every parameter it marks, and a
  `Function`-typed parameter left outside it is filled with `new Function()`.
- **Anything else:** `@Inject(Token)`.
- **Types used only in signatures:** import them with `import type` or `import { type X }`. The metadata
  references every constructor parameter type at runtime, and a type-only export then fails the build
  with `MISSING_EXPORT`.
