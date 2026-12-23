---
type: component
component: '@radoslavirha/tsed-common'
description: Base models, typed serialization and AJV/Zod schema validation for Ts.ED applications.
tags: [tsed, validation]
---

# @radoslavirha/tsed-common

Building blocks for the models of a Ts.ED service: a base model, decorators for cases that Ts.ED handles
wrongly or loosely, typed serialization, and validation outside of a request.

## Installation

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/tsed-common @tsed/core @tsed/json-mapper @tsed/schema zod
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `BaseModel` | API models with `id`, `createdAt` and `updatedAt` |
| `ArrayOf`, `MapOf`, `EnumMapOf` | collections, also nullable ones or with restricted keys |
| `NullableEnum`, `NullableDateTime`, `NullableOf` | an enum, date or model that may be `null` |
| `ResourceId`, `ResourceIdPattern` | rejecting a malformed id with 400 |
| `Serializer` | converting between model instances and plain objects |
| `JSONSchemaValidator` | validating any input against a Ts.ED model |
| `ZodValidator` | validating any input against a Zod schema |

```ts check
import {
    ArrayOf, BaseModel, EnumMapOf, MapOf, NullableDateTime, NullableEnum, NullableOf
} from '@radoslavirha/tsed-common';
import { Property, Required } from '@tsed/schema';

enum Color {
    RED = 'RED',
    BLUE = 'BLUE'
}

class Child {
    @Required()
    name!: string;
}

export class ItemModel extends BaseModel {
    @Property()
    name!: string;

    @NullableEnum(Color)
    color?: Color | null;

    @NullableDateTime()
    deletedAt?: Date | null;

    @NullableOf(Child)
    child?: Child | null;

    @ArrayOf(Child, { nullable: true })
    children!: Child[] | null;

    @MapOf(Number, { mongoSafeKeys: true })
    scores!: Map<string, number>;

    @EnumMapOf(Color, Number, { name: 'ColorCounts' })
    counts!: Record<Color, number>;

    @EnumMapOf(Color, Child, { name: 'ColorChildren', partial: true, nullable: true, nullableValues: true })
    childByColor?: Partial<Record<Color, Child | null>> | null;
}
```

### Collections

TypeScript emits the type `Object` for any `X | null`, so `@CollectionOf` silently stops working on a nullable
collection. `ArrayOf` and `MapOf` name the collection type themselves.

- **`MapOf`:** `nullable` is about the whole map, `nullableValues` about its values, and only for scalars: a
  model class throws when the class is loaded. `mongoSafeKeys` rejects keys that MongoDB cannot store,
  those with a `.` or a leading `$`.
- **`EnumMapOf`** is not a `Map`. It generates a model with one property for each enum value, so OpenAPI lists
  every key, unknown keys are rejected and, without `partial`, each key is required.
  - `name` is the name of the OpenAPI component. Using it again for a different enum map throws.
  - Enum values must look like identifiers, for example `UPPER_SNAKE_CASE`. Others throw when the class is
    loaded, because the JSON mapper of Ts.ED cannot map them.
  - `EnumMapModel` returns the generated class, for example for `@Returns`.

### Nullable properties

| Instead of | Use | Because |
|---|---|---|
| `@Nullable(String) @Enum(E)` | `@NullableEnum(E)` | `null` is missing from the enum, so it is rejected |
| `@Nullable(Date)` | `@NullableDateTime()` | without a format any string is accepted |
| `@Nullable(Child)` | `@NullableOf(Child)` | it validates, but OpenAPI 3.0 describes it as matching anything, which gives generated clients odd types |

### Resource ids

```ts
import { ResourceId, ResourceIdPattern } from '@radoslavirha/tsed-common';
import { Controller } from '@tsed/di';
import { PathParams } from '@tsed/platform-params';
import { Get } from '@tsed/schema';

@Controller('/items')
export class ItemController {
    @Get('/:id')
    get(@PathParams('id') @ResourceId(ResourceIdPattern.UUID) id: string): string {
        return id;
    }
}
```

Instead of a preset you can pass your own pattern as a string, or as a `RegExp` without flags: one with
flags throws. A well-formed id that matches nothing is still for the service to answer with 404.

### Serialization and validation

`Serializer` wraps `@tsed/json-mapper` and makes the model class a required argument. In the original it is an
option, and forgetting it silently loses data.

```ts check
import { JSONSchemaValidator, Serializer, ZodValidator } from '@radoslavirha/tsed-common';
import { Property, Required } from '@tsed/schema';
import { z } from 'zod';

class ItemRequest {
    @Required()
    name!: string;

    @Property()
    size?: number;
}

const request = JSONSchemaValidator.validate(ItemRequest, { name: 'first', size: 3 });
const plain = Serializer.serialize(request, ItemRequest);
const items = Serializer.deserializeArray([plain], ItemRequest);

const settings = ZodValidator.validate(z.object({ url: z.string() }), { url: 'mqtt://host' });
```

- **`JSONSchemaValidator`** throws the array of AJV errors, not an `Error`, and it holds all of them. Unlike the
  request validation of Ts.ED it never converts a value: `"3"` is no number. It resolves models with a
  discriminator to their subtype.
- **`ZodValidator`** throws the `ZodError`.
- Both take `true` as the last argument to print the raw input to the console. Do not leave it on where
  the input may hold a secret.

For models stored in MongoDB see [@radoslavirha/tsed-mongoose](../mongoose/README.md).
