---
name: using-config-typescript
description: Use when adding a tsconfig.json to a package or app, choosing which shared TypeScript config to extend, or setting rootDir and composite options. Names the available bases and what each targets.
---

# Using @radoslavirha/config-typescript

Every package extends a shared base rather than declaring compiler options itself:

```json
{
    "extends": "@radoslavirha/config-typescript/tsconfig.node.json"
}
```

## Which base

| Base | For |
|---|---|
| `tsconfig.base.json` | the common settings the others build on |
| `tsconfig.node.json` | Node library and service packages — the usual choice here |
| `tsconfig.tsed.json` | Ts.ED packages, which need decorator metadata |
| `tsconfig.react.json` / `tsconfig.react-app.json` | React libraries and applications |

Picking `tsconfig.node.json` for a Ts.ED package is the common mistake: decorators compile
but their metadata is missing, so dependency injection fails at runtime rather than at build
time.

## Constructor injection under `tsconfig.tsed.json`

The base emits decorator metadata, so DI resolves constructor parameters typed with a class.
Any other parameter type is emitted as `Object` or `Function` and DI cannot resolve it — the
error is `Unable to inject dependency. Given token is undefined`, at runtime:

| Parameter type | Fix |
|---|---|
| a class | nothing |
| provider options | merge them, callbacks included, into one object parameter marked `@Opts` |
| interface, type alias, function, primitive with its own provider | `@Inject(Token)` |

Use `@Opts` once per constructor: it injects the same options object into every parameter it
marks. A `Function`-typed parameter does not fail: DI fills it with `new Function()`, so keep
callbacks inside the `@Opts` object. Import types
used only in a constructor signature with `import type`; otherwise the build fails with
`MISSING_EXPORT`.

## What still belongs in the package

Genuinely package-specific flags such as extra `types` entries. With a React base also `include`
and, for a build with output, `rootDir` and `outDir`: the Ts.ED and Node.js bases set `rootDir` and
`include` to `src`, the React bases do not. Everything else — strictness, module resolution, target — comes from the base and
should not be restated, or packages drift apart silently.
