---
type: component
component: '@radoslavirha/utils'
description: Common TypeScript helpers for null and type guards, model building, object and array operations, mapping, numbers, geo distance and defaults.
tags: [typescript, validation]
---

# @radoslavirha/utils

Helpers that services would otherwise write by hand: guards that narrow types, building model
instances, mapping that keeps `null`, deep clone and merge, rounding, distances and defaults.

## Installation

```bash
pnpm --filter YOUR_PACKAGE add @radoslavirha/utils
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `CommonUtils` | guards for null, undefined, empty and functions; building model instances |
| `ObjectUtils` | object and date guards, typed keys and values, deep clone and merge, the `enabled` guard |
| `ArrayUtils` | the array guard, and turning a value into an array |
| `StringUtils` | guards for strings and non-empty strings |
| `BooleanUtils` | the boolean guard |
| `NumberUtils` | number guards, percentages, mean, min and max, rounding with a precision |
| `MappingUtils` | mapping models, arrays, maps and enums without a null check around each call |
| `GeoUtils` | the distance between two coordinates |
| `DefaultsUtil` | a fallback for a missing string or number |

All methods are static, except those of `MappingUtils`: construct it, or inject it.

```ts check
import { CommonUtils, MappingUtils, StringUtils } from '@radoslavirha/utils';

export function label(value: string | null | undefined): string {
    if (CommonUtils.isNil(value)) {
        return 'none';
    }
    return StringUtils.isNotEmpty(value) ? value.trim() : 'empty'; // value: string
}

class Model {
    name!: string;
}

const mapping = new MappingUtils();

// null stays null, and the return type says so
export const toLabel = (model: Model | null): Promise<string | null> =>
    mapping.mapOptionalModel(model, async ({ name }) => label(name));
```

### Building a model

| You have | Use |
|---|---|
| every required property | `buildModelStrict` |
| some, and the class has defaults for the rest | `buildModelPartial` |
| all but `id`, `_id`, `createdAt` and `updatedAt`, which the database adds | `buildModelCore` |

```ts check
import { CommonUtils } from '@radoslavirha/utils';

class Model {
    id!: string;
    name!: string;
    size: number = 10;
}

export const full = CommonUtils.buildModelStrict(Model, { id: '1', name: 'a', size: 1 });
export const partial = CommonUtils.buildModelPartial(Model, { id: '1', name: 'a' }); // size: 10
export const core = CommonUtils.buildModelCore(Model, { name: 'a', size: 1 }); // the type leaves out id
```

A property that is left out and has no default in the class is `undefined` at runtime. `buildModel` is
deprecated: it takes partial data and returns the full type.

### What the types do not show

- `ObjectUtils.mergeDeep` **concatenates arrays**, unlike lodash's `merge`. It is meant for plain,
  JSON-like objects such as configuration. Class instances, `Error`, `Buffer`, typed arrays, cyclic
  structures and arrays at the root get the behaviour of lodash's `merge`. Objects inside concatenated
  arrays are shared with the inputs.
- `ObjectUtils.cloneDeep` does not clone functions and `WeakMap`.
- `ObjectUtils.isEnabled` is true only for `enabled: true`, so a missing key counts as off.
- `CommonUtils.isEmpty` has the semantics of lodash: `null`, `undefined` and any number are empty.
- `NumberUtils.isNumber` accepts `NaN`, as `typeof` does. Before arithmetic use `isFiniteNumber`.
- `DefaultsUtil.string` treats `''` as missing; `DefaultsUtil.number` keeps `0`.
- `MappingUtils.mapEnum` maps by the **name** of the enum member, not by its value.
- `GeoUtils.calculateKmBetweenCoordinates` rounds to 4 decimals.

## ESLint rules

This package ships an opt-in flat config that flags hand-rolled equivalents of its own API:

```js
import { defineConfig } from 'eslint/config';
import Config from '@radoslavirha/config-eslint';
import PreferUtils from '@radoslavirha/utils/eslint';

export default defineConfig(...Config, ...PreferUtils);
```

| Flagged | Suggested |
|---|---|
| `x === null` / `x !== null` | `CommonUtils.isNull` / `notNull` |
| `x === undefined` / `x !== undefined` | `CommonUtils.isUndefined` / `notUndefined` (or `isNil` / `notNil`) |
| `typeof x === 'string'` | `StringUtils.isString` |
| `typeof x === 'boolean'` | `BooleanUtils.isBoolean` |
| `typeof x === 'number'` | `NumberUtils.isNumber` / `isFiniteNumber` |
| `typeof x === 'function'` | `CommonUtils.isFunction` |
| `x instanceof Date` | `ObjectUtils.isDate` |
| `Array.isArray(x)` | `ArrayUtils.isArray` / `toArray` |
| `JSON.parse(JSON.stringify(x))` | `ObjectUtils.cloneDeep` |
| importing `lodash` / `lodash-es` / `@types/lodash` | this package / `@radoslavirha/types` |

All rules are `warn`. `x == null` is deliberately not flagged — loose equality covers null and
undefined at once and is a deliberate choice. Spec files are excluded: an assertion like
`expect(Array.isArray(x)).toBe(true)` is checking a raw fact, and routing it through a guard
would partly test this package instead.

The rules live here rather than in `@radoslavirha/config-eslint` so that a rule and the method
it recommends are always released together. Do not enable them in a project that does not
depend on this package.
