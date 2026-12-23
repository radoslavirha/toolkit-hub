---
type: component
component: '@radoslavirha/types'
description: TypeScript utility types for dictionaries, enum dictionaries, nullable properties and deep partial objects.
tags: [typescript]
---

# @radoslavirha/types

TypeScript utility types, so that the same shapes are not declared again in each package and no
type has to come from lodash. Types only: nothing ships to runtime.

## Installation

```bash
pnpm --filter YOUR_PACKAGE add @radoslavirha/types
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `Dictionary<T>` | a string-keyed map, in place of `lodash.Dictionary` |
| `EnumDictionary<TKey, TType>` | a lookup that must have an entry for every enum member |
| `NullableProperty<T>` | a property where `null` is an intended value, not an accident |
| `FullPartial<T>` | a patch in which every property is optional, at every depth |

```ts check
import type { Dictionary, EnumDictionary, FullPartial, NullableProperty } from '@radoslavirha/types';

enum Status {
    Active = 'ACTIVE',
    Archived = 'ARCHIVED'
}

interface Item {
    name: string;
    archivedAt: NullableProperty<Date>;
    settings: { theme: string; limits: { max: number; min: number } };
}

export const counts: Dictionary<number> = { a: 1, b: 2 };

// Does not compile until each member of Status has an entry
export const labels: EnumDictionary<Status, string> = {
    [Status.Active]: 'Active',
    [Status.Archived]: 'Archived'
};

// Partial<Item> would ask for the whole `settings` object
export const patch: FullPartial<Item> = { settings: { limits: { max: 10 } } };
```

`FullPartial` leaves `Date`, `RegExp`, `Map`, `Set` and functions as they are.
