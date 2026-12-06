---
type: component
component: '@radoslavirha/utils'
description: Common TypeScript helpers for null and type guards, model building, object and array operations, mapping, numbers, geo distance and defaults.
tags: [typescript, validation]
---

# @radoslavirha/utils

A collection of TypeScript utility functions providing common operations, object manipulation, mapping helpers, number calculations, geographic utilities, and default value handling. Built on lodash with additional specialized functionality.

---

## Contents

- [🤖 Quick Reference for AI Agents](#-quick-reference-for-ai-agents)
- [Installation](#installation)
- [What's Included](#whats-included)
- [Usage](#usage)
- [API Reference](#api-reference)
- [ESLint rules](#eslint-rules)
- [See Also](#see-also)
- [Related Packages](#related-packages)

## 🤖 Quick Reference for AI Agents

**Purpose:** Common utility functions - ALWAYS use instead of reimplementing.

**Install in pnpm monorepo:**
```bash
pnpm --filter YOUR_SERVICE_NAME add @radoslavirha/utils
```

**Essential Usage:**
```typescript
import { CommonUtils, ObjectUtils, MappingUtils, NumberUtils, GeoUtils, DefaultsUtil } from '@radoslavirha/utils';

// CommonUtils - Type checking and model building
CommonUtils.isEmpty(value);              // Empty check (objects, arrays, strings)
CommonUtils.isNil(value);                // null/undefined check (type guard)
CommonUtils.notNil(value);               // non-null/non-undefined (type guard)
CommonUtils.isNull(value);               // null check (type guard)
CommonUtils.notNull(value);              // non-null (type guard)
CommonUtils.isUndefined(value);          // undefined check (type guard)
CommonUtils.notUndefined(value);         // defined check (type guard)
CommonUtils.buildModelStrict(Class, data);   // All required properties must be provided
CommonUtils.buildModelPartial(Class, data);  // Omit properties that have class-body defaults
CommonUtils.buildModelCore(Class, data);     // Like buildModelPartial but id/_id/createdAt/updatedAt are excluded from required props

// ObjectUtils - Deep operations
ObjectUtils.keys(obj);                   // Object keys
ObjectUtils.values(obj);                 // Object / enum values
ObjectUtils.cloneDeep(obj);              // Deep clone
ObjectUtils.mergeDeep(target, source);   // Deep merge (arrays concatenate!)
ObjectUtils.isEnabled(feature);          // Type guard: non-null and enabled === true

// MappingUtils - Null-safe mapping helpers
const mappingUtils = new MappingUtils();
await mappingUtils.mapOptionalModel(model, asyncMapper);
await mappingUtils.mapArray(items, asyncMapper);
mappingUtils.mapEnum({ SourceEnum }, { TargetEnum }, SourceEnum.A);

// NumberUtils - All number operations
NumberUtils.getPercentFromValue(100, 25);    // 25% (25 is 25% of 100)
NumberUtils.getValueFromPercent(100, 25);    // 25 (25% of 100)
NumberUtils.mean([10, 20, 30]);              // 20 (average)
NumberUtils.round(3.14159, 2);               // 3.14
NumberUtils.floor(3.99, 1);                  // 3.9
NumberUtils.ceil(3.01, 1);                   // 3.1
NumberUtils.min([5, 2, 8, 1, 9]);            // 1
NumberUtils.max([5, 2, 8, 1, 9]);            // 9

// GeoUtils - Geographic calculations
GeoUtils.calculateKmBetweenCoordinates(lat1, lon1, lat2, lon2);  // Distance in km
GeoUtils.degToRad(180);                      // Convert degrees to radians

// DefaultsUtil - Safe default values
DefaultsUtil.string(value, 'default');       // Returns default if value is nil/empty
DefaultsUtil.number(value, 0);               // Returns default if value is nil
```

**Complete method list:**
- **CommonUtils:** isEmpty, isNil, notNil, isNull, notNull, isUndefined, notUndefined, isFunction, buildModel *(deprecated)*, buildModelStrict, buildModelPartial, buildModelCore
- **ObjectUtils:** isObject, isPlainObject, isDate, keys, values, cloneDeep, mergeDeep, isEnabled — plus the `Enabled<T>` type
- **ArrayUtils:** isArray, toArray
- **StringUtils:** isString, isNotEmpty
- **BooleanUtils:** isBoolean
- **MappingUtils** *(instance methods — construct it)*: mapOptionalModel, mapArray, mapOptionalArray, mapMap, mapOptionalMap, mapEnum, mapOptionalEnum, toNullable
- **NumberUtils:** isNumber, isFiniteNumber, getPercentFromValue, getValueFromPercent, mean, round, floor, ceil, min, max
- **GeoUtils:** calculateKmBetweenCoordinates, degToRad
- **DefaultsUtil:** string, number

**❌ DON'T reimplement:** Type checks, null checks, deep clone/merge, percentage calculations, rounding, distance calculations, default values
**✅ DO use:** the utilities above — they are tested, typed as predicates so narrowing survives, and keep behaviour consistent across services

**Full documentation below** ↓

---

## Installation

```bash
# Simple repository
pnpm add @radoslavirha/utils

# Monorepo - install in specific workspace package
pnpm --filter my-service add @radoslavirha/utils

# Monorepo - install in all workspace packages (if shared)
pnpm -r add @radoslavirha/utils
```

See [root README](../../README.md#-installation) for registry setup and monorepo details.

**Dependencies:**
- `lodash` - Core utility functions
- `@radoslavirha/types` - TypeScript utility types

## What's Included

- **CommonUtils** - General purpose utilities (isEmpty, isNil, type checks)
- **ObjectUtils** - Object keys, deep cloning, and merging with array concatenation
- **MappingUtils** - Null-safe async mapping for models, arrays, maps, and enums
- **NumberUtils** - Percentage calculations, rounding, statistical operations
- **GeoUtils** - Geographic distance calculations (Haversine formula)
- **DefaultsUtil** - Safe default value handling for strings and numbers

## Usage

### CommonUtils

General purpose utility functions for common operations.

```typescript
import { CommonUtils } from '@radoslavirha/utils';

// Empty checks
CommonUtils.isEmpty([]);           // true
CommonUtils.isEmpty({ key: 'value' }); // false

// Null/undefined checks (type guards)
CommonUtils.isNil(null);           // true
CommonUtils.isNil(undefined);      // true
CommonUtils.notNil('value');       // true (type guard)

CommonUtils.isNull(null);          // true
CommonUtils.notNull('value');      // true (type guard)

CommonUtils.isUndefined(undefined); // true
CommonUtils.notUndefined('value');  // true (type guard)

// Strict model instantiation — all TypeScript-required properties must be provided
class Model {
  name!: string;
  email!: string;
  tags?: string[];
}
const model = CommonUtils.buildModelStrict(Model, { name: 'John', email: 'john@example.com' });
// Returns a Model instance; optional tags can be omitted

// Partial model instantiation — for classes with constructor-level defaults
class Config {
  host: string = 'localhost';  // has class-body default
  port: number = 3000;         // has class-body default
  debug?: boolean;
}
const config = CommonUtils.buildModelPartial(Config, { host: 'prod.example.com' });
// port retains its constructor default (3000); TypeScript narrows host to string, port to number | undefined

// Core model instantiation — for entities with auto-generated database fields
class UserModel {
  id!: string;
  createdAt!: Date;
  updatedAt!: Date;
  name!: string;
  email!: string;
}
// TypeScript requires name + email but forbids passing id/createdAt/updatedAt
const core = CommonUtils.buildModelCore(UserModel, { name: 'Alice', email: 'alice@example.com' });
// Returns instance with name/email set; id/createdAt/updatedAt are absent
```

**API:**
- `isEmpty<T>(value: T): boolean` - Checks if value is empty (objects, arrays, strings, etc.)
- `isNil<T>(value: T): value is Extract<T, null | undefined>` - Type guard for null or undefined
- `notNil<T>(value: T): value is NonNullable<T>` - Type guard for non-null/non-undefined values
- `isNull<T>(value: T): value is Extract<T, null>` - Type guard for null
- `notNull<T>(value: T): value is Exclude<T, null>` - Type guard for non-null values
- `isUndefined<T>(value: T): value is Extract<T, undefined>` - Type guard for undefined
- `notUndefined<T>(value: T): value is Exclude<T, undefined>` - Type guard for defined values
- `buildModel<T>(type: { new (): T }, data: Partial<T>): T` - *(deprecated)* Use `buildModelStrict` or `buildModelPartial`
- `buildModelStrict<T>(type: { new (): T }, data: T): T` - Strict instantiation; all TypeScript-required properties must be provided
- `buildModelPartial<T, D extends Partial<T>>(type: { new (): T }, data: D): Pick<T, Extract<keyof D, keyof T>> & Partial<Omit<T, keyof D>>` - Partial instantiation for classes with constructor-level defaults; TypeScript tracks exactly which keys were provided
- `buildModelCore<T, D extends Omit<T, 'id' | '_id' | 'createdAt' | 'updatedAt'>>(type: { new (): T }, data: D): Omit<T, 'id' | '_id' | 'createdAt' | 'updatedAt'>` - Like `buildModelPartial` but auto-generated DB fields (`id`, `_id`, `createdAt`, `updatedAt`) are excluded from the required data; useful for building create payloads

---

### ObjectUtils

Object manipulation utilities with deep operations.

```typescript
import { ObjectUtils } from '@radoslavirha/utils';

// Object values
const config = { host: 'localhost', port: 3000 };
ObjectUtils.values(config); // ['localhost', 3000] as (string | number)[]

// Enum values (string enum)
enum Direction { Up = 'UP', Down = 'DOWN' }
ObjectUtils.values(Direction); // ['UP', 'DOWN']

// Dictionary values
const dict: Record<string, number> = { a: 1, b: 2 };
ObjectUtils.values(dict); // [1, 2] as number[]

// Deep clone
const original = { nested: { array: [1, 2, 3] } };
const clone = ObjectUtils.cloneDeep(original);
clone.nested.array.push(4); // original unchanged

// Deep merge with array concatenation
const target = { 
    name: 'App', 
    features: ['auth', 'api'],
    config: { port: 3000 }
};
const source = { 
    features: ['logging'],
    config: { host: 'localhost' }
};
const merged = ObjectUtils.mergeDeep(target, source);
// Result: {
//   name: 'App',
//   features: ['auth', 'api', 'logging'],  // Arrays concatenated!
//   config: { port: 3000, host: 'localhost' }
// }
```

**API:**
- `keys<T extends object>(object: T | null | undefined): Array<Extract<keyof T, string>>` - Returns typed object keys
- `keys<T>(object: Dictionary<T> | null | undefined): string[]` - Returns dictionary keys
- `values<T extends object>(object: T | null | undefined): Array<T[keyof T]>` - Returns typed object/enum values
- `values<T>(object: Dictionary<T> | null | undefined): T[]` - Returns dictionary values
- `cloneDeep<T>(object: T): T` - Creates a deep clone (arrays, class instances, dates, maps, sets and errors; functions and WeakMaps are not cloneable)
- `mergeDeep<T>(target: T, source: FullPartial<T>): T` - Deep merge with array concatenation
- `isEnabled<T extends { enabled?: boolean }>(value: T | null | undefined): value is Enabled<T>` - Type guard: returns `true` when value is non-null/undefined and `enabled === true`, narrowing to `Enabled<T>`
- `Enabled<T>` *(type)* - T with `enabled` narrowed to literal `true`; produced by `isEnabled`

**Usage example for `isEnabled`:**
```typescript
class Feature {
  constructor(public name: string, public enabled?: boolean) {}
}

const f = new Feature('dark-mode', true);
if (ObjectUtils.isEnabled(f)) {
  f.enabled; // type: true
  f.name;    // type: string
}

ObjectUtils.isEnabled(new Feature('x', false)); // false
ObjectUtils.isEnabled(new Feature('x'));         // false (enabled is undefined)
ObjectUtils.isEnabled(null);                     // false
ObjectUtils.isEnabled(undefined);                // false

// Works on nested class instances:
class Parent {
  constructor(public child: Feature | null) {}
}
const p = new Parent(new Feature('child', true));
if (ObjectUtils.isEnabled(p.child)) {
  p.child.enabled; // type: true
}
```

**Note:** Unlike lodash's `merge`, `mergeDeep` concatenates arrays instead of replacing them.
`mergeDeep` is meant for plain, JSON-like objects such as configuration. Class instances, `Error`, `Buffer`/typed arrays, cyclic structures and root-level arrays are **out of scope** and get plain lodash `merge` semantics; objects inside concatenated arrays are shared by reference with the inputs.

---

Null-safe mapping utilities for models, arrays, maps, and enums.

```typescript
import { MappingUtils } from '@radoslavirha/utils';

const mappingUtils = new MappingUtils();

// Model mapping with preserved null/undefined
const dto = await mappingUtils.mapOptionalModel(model, async (item) => ({ id: item.id }));

// Array mapping
const items = await mappingUtils.mapArray([1, 2, 3], async (value) => value * 2); // [2, 4, 6]

// Enum mapping by key name
enum SourceEnum { A = 'A', B = 'B' }
enum TargetEnum { A = 'ONE', B = 'TWO' }
const enumValue = mappingUtils.mapEnum({ SourceEnum }, { TargetEnum }, SourceEnum.A); // 'ONE'

// Normalise a value read from storage (null or missing) to null
mappingUtils.toNullable(undefined); // null
mappingUtils.toNullable('x');       // 'x'
```

**API:**
- `toNullable<T>(value: T | null | undefined): T | null`
- `mapOptionalModel<TValue extends object | null | undefined, TOut, TArgs extends unknown[] = []>(model: TValue, mapper: (model: NonNullable<TValue>, ...mapperArgs: TArgs) => Promise<TOut>, ...mapperArgs: TArgs): Promise<Result<TValue, TOut>>`
- `mapArray<TValue extends unknown[] | null, TOut, TArgs extends unknown[] = []>(models: TValue, mapper: (model: ArrayElement<NonNullable<TValue>>, ...mapperArgs: TArgs) => Promise<TOut>, ...mapperArgs: TArgs): Promise<Result<TValue, TOut[]>>`
- `mapOptionalArray<TValue extends unknown[] | null | undefined, TOut, TArgs extends unknown[] = []>(models: TValue, mapper: (model: ArrayElement<NonNullable<TValue>>, ...mapperArgs: TArgs) => Promise<TOut>, ...mapperArgs: TArgs): Promise<Result<TValue, TOut[]>>`
- `mapMap<TValue extends Map<unknown, unknown> | null, TKeyOut, TValueOut>(source: TValue, mapper: (key: MapKey<NonNullable<TValue>>, value: MapValue<NonNullable<TValue>>) => Promise<[TKeyOut, TValueOut]>): Promise<Result<TValue, Map<TKeyOut, TValueOut>>>`
- `mapOptionalMap<TValue extends Map<unknown, unknown> | null | undefined, TKeyOut, TValueOut>(source: TValue, mapper: (key: MapKey<NonNullable<TValue>>, value: MapValue<NonNullable<TValue>>) => Promise<[TKeyOut, TValueOut]>): Promise<Result<TValue, Map<TKeyOut, TValueOut>>>`
- `mapEnum<TSource extends Record<string, string | number>, TTarget extends Record<string, string | number>, TValue extends TSource[keyof TSource] | null>(sourceTypeObject: Record<string, TSource>, targetTypeObject: Record<string, TTarget>, value: TValue, ignoreUnknownKeys?: boolean): Result<TValue, TTarget[keyof TTarget]>`
- `mapOptionalEnum<TSource extends Record<string, string | number>, TTarget extends Record<string, string | number>, TValue extends TSource[keyof TSource] | null | undefined>(sourceTypeObject: Record<string, TSource>, targetTypeObject: Record<string, TTarget>, value: TValue, ignoreUnknownKeys?: boolean): Result<TValue, TTarget[keyof TTarget]>`

---

### NumberUtils

Number operations including percentages, rounding, and statistics.

```typescript
import { NumberUtils } from '@radoslavirha/utils';

// Percentage calculations
NumberUtils.getPercentFromValue(200, 50);  // 25 (50 is 25% of 200)
NumberUtils.getValueFromPercent(200, 25);  // 50 (25% of 200 is 50)

// Statistical operations
NumberUtils.mean([10, 20, 30, 40, 50]);   // 30

// Rounding operations
NumberUtils.round(3.14159, 2);    // 3.14
NumberUtils.floor(3.99, 1);       // 3.9
NumberUtils.ceil(3.01, 1);        // 3.1

// Min/Max
NumberUtils.min([5, 2, 8, 1, 9]); // 1
NumberUtils.max([5, 2, 8, 1, 9]); // 9
```

**API:**
- `getPercentFromValue(maxValue: number, value: number): number` - Calculate percentage
- `getValueFromPercent(maxValue: number, percent: number): number` - Calculate value from percentage
- `mean(values: number[]): number` - Calculate mean/average
- `round(value: number, precision?: number): number` - Round to precision (default: 0)
- `floor(value: number, precision?: number): number` - Floor to precision
- `ceil(value: number, precision?: number): number` - Ceil to precision
- `min(values: number[]): number` - Find minimum value
- `max(values: number[]): number` - Find maximum value

---

### GeoUtils

Geographic calculations using the Haversine formula.

```typescript
import { GeoUtils } from '@radoslavirha/utils';

// Calculate distance between two coordinates
const distance = GeoUtils.calculateKmBetweenCoordinates(
    40.7128, -74.0060,  // New York City
    51.5074, -0.1278    // London
);
console.log(distance); // ~5570.2464 km (rounded to 4 decimal places)

// Convert degrees to radians (utility method)
const radians = GeoUtils.degToRad(180); // 3.14159...
```

**API:**
- `calculateKmBetweenCoordinates(lat1: number, lon1: number, lat2: number, lon2: number): number` - Distance in kilometers (rounded to 4 decimals)
- `degToRad(deg: number): number` - Convert degrees to radians

**Use Cases:**
- Distance-based search (find nearby locations)
- Travel distance calculations
- Geofencing logic
- Route optimization

---

### DefaultsUtil

Safe default value handling for optional parameters.

```typescript
import { DefaultsUtil } from '@radoslavirha/utils';

// String defaults
DefaultsUtil.string(null, 'default');      // 'default'
DefaultsUtil.string(undefined, 'default'); // 'default'
DefaultsUtil.string('', 'default');        // 'default' (empty string → default)
DefaultsUtil.string('value', 'default');   // 'value'

// Number defaults
DefaultsUtil.number(null, 42);      // 42
DefaultsUtil.number(undefined, 42); // 42
DefaultsUtil.number(0, 42);         // 0 (zero is valid)
DefaultsUtil.number(100, 42);       // 100

// Practical usage in functions
function greet(name?: string): string {
    const userName = DefaultsUtil.string(name, 'Guest');
    return `Hello, ${userName}!`;
}

function paginate(page?: number, pageSize?: number) {
    const currentPage = DefaultsUtil.number(page, 1);
    const size = DefaultsUtil.number(pageSize, 20);
    return { page: currentPage, size };
}
```

**API:**
- `string(value: string | undefined | null, defaultValue: string): string` - Returns default if value is nil or empty
- `number(value: number | undefined | null, defaultValue: number): number` - Returns default if value is nil

**Note:** For strings, empty string (`''`) is considered "no value" and returns the default. For numbers, `0` is a valid value.

## API Reference

| Utility Class | Purpose |
|---------------|---------|
| CommonUtils | Null/undefined/empty/callable guards and model instantiation (`buildModelStrict`, `buildModelPartial`, `buildModelCore`; `buildModel` is deprecated) |
| ObjectUtils | Object and Date type guards, typed keys/values, deep clone, deep merge, `enabled` type guard |
| ArrayUtils | Array type guard and normalising a value to an array |
| StringUtils | String type guard, and a non-empty string guard |
| BooleanUtils | Boolean type guard |
| MappingUtils | Null-safe mapping for models, arrays, maps and enums (instance methods — construct it) |
| NumberUtils | Number and finite-number guards, percentages, mean, min/max, rounding with precision |
| GeoUtils | Haversine distance between coordinates, degree conversion |
| DefaultsUtil | Fallback values for nullable strings and numbers |

Every class exposes static methods except `MappingUtils`. For the exact method list and
signatures, read the type declarations — they cannot go stale.

---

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

## See Also

For integration patterns and architecture guidance, see [AGENTS.md](../../AGENTS.md)

## Related Packages

- [@radoslavirha/types](../types/) - TypeScript utility types used by ObjectUtils and MappingUtils
