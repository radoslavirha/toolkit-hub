---
name: using-tsed-mongoose
description: Use when writing or changing a Mongoose document, mapper or repository in a Ts.ED service — converting documents to API models, typing create/update payloads, handling refs and populated fields, adding a MongoDB health check, or extending MongoMapper / MongoRepository. Covers the three-layer contract, the members each base class requires, and the migration traps from the older mutating mapper API.
---

# Using @radoslavirha/tsed-mongoose

Each entity gets one class per layer, each with one job:

| Layer | Base class | Owns |
|---|---|---|
| Document | `BaseMongo` | the Mongoose shape — `_id` (exposed as `id`), `createdAt`, `updatedAt` |
| API model | `BaseModel` (from `@radoslavirha/tsed-common`) | what leaves the service |
| Translation | `MongoMapper<MONGO, MODEL>` | document ↔ model, in both directions |
| Data access | `MongoRepository<MONGO>` | queries |

Never let a document type reach a controller, and never let an API model reach Mongoose.
The mapper is the only place the two meet.

Adding an entity — copy and tick off:

```
- [ ] Document class extends BaseMongo, decorated with @Model({ collection, schemaOptions: { timestamps: true } })
- [ ] API model extends BaseModel, declares only its own fields
- [ ] Mapper sets `mongo` and `model`, implements mongoToModel, buildMongoCreate, buildMongoUpdate
- [ ] Repository sets `model` and `mongo`; every by-id query guarded with isValidId
- [ ] Service uses repository + mapper; nothing above it imports the document class
- [ ] Tests pass - with MongoDB testcontainers, Docker must be running (`docker info`)
```

## The members each base class requires

`MongoMapper` declares two abstract **properties** — not methods — and the compiler will not
let you forget them:

```ts ignore
protected mongo = ItemMongo;   // the Mongoose document class
protected model = ItemModel;   // the API model class
```

`MongoRepository` needs the injected model plus the document class:

```ts ignore
@Inject(ItemMongo) protected model!: MongooseModel<ItemMongo>;
protected mongo = ItemMongo;
```

## The mapper

`MongoMapper` extends `MappingUtils`, so the null-safe mapping helpers
(`this.mapOptionalModel`, `this.mapArray`, …) are already available on `this`. Do not import
`MappingUtils` separately or hand-roll null checks around a mapper call.

- `mongoToModelBase(mongo)` **returns** `{ id, createdAt, updatedAt }` — spread it into your
  model. It does not mutate.
- `buildMongoPayload(data)` builds a create payload; `buildMongoUpdatePayload(data)` builds an
  update payload.
- `getModelValue(model, key)` reads a property applying its `@Default`; pass `true` as the
  third argument to omit undefined instead — that is the PATCH behaviour.

```ts
import { Inject, Injectable } from '@tsed/di';
import { Model, MongooseModel } from '@tsed/mongoose';
import { Property, Required } from '@tsed/schema';
import { BaseModel } from '@radoslavirha/tsed-common';
import { CommonUtils } from '@radoslavirha/utils';
import { BaseMongo, MongoCreate, MongoMapper, MongoRepository, MongoUpdate } from '@radoslavirha/tsed-mongoose';

@Model({ collection: 'items', schemaOptions: { timestamps: true } })
class ItemMongo extends BaseMongo {
    @Required() name!: string;
}

class ItemModel extends BaseModel {
    @Property() name!: string;
}

@Injectable()
class ItemMapper extends MongoMapper<ItemMongo, ItemModel> {
    protected mongo = ItemMongo;
    protected model = ItemModel;

    public mongoToModel(mongo: ItemMongo): ItemModel {
        return CommonUtils.buildModelStrict(ItemModel, {
            ...this.mongoToModelBase(mongo),
            name: mongo.name
        });
    }

    public buildMongoCreate(model: ItemModel): MongoCreate<ItemMongo> {
        return this.buildMongoPayload({ name: this.getModelValue(model, 'name') });
    }

    public buildMongoUpdate(model: ItemModel): MongoUpdate<ItemMongo> {
        return this.buildMongoUpdatePayload({ name: this.getModelValue(model, 'name', true) });
    }
}

@Injectable()
class ItemRepository extends MongoRepository<ItemMongo> {
    @Inject(ItemMongo) protected model!: MongooseModel<ItemMongo>;
    protected mongo = ItemMongo;

    public async findAll(): Promise<ItemMongo[]> {
        return this.deserializeArray(await this.model.find().lean().exec());
    }

    public async findById(id: string): Promise<ItemMongo | null> {
        if (!this.isValidId(id)) {
            return null;
        }
        return this.deserialize(await this.model.findById(id).lean<ItemMongo>().exec());
    }
}
```

## Payload types

`MongoCreate<T>` and `MongoUpdate<T>` strip `id`, `_id`, `createdAt` and `updatedAt`, so the
compiler rejects an attempt to write a field the database owns. `MongoFilter<T>` does the same
for queries. Use them as the return types of your mapper's build methods — that is what keeps
the repository free of casts.

Types do not hold for data that comes from outside. `buildMongoPayload` and
`buildMongoUpdatePayload` therefore drop the four fields at runtime too, and every top-level key
that starts with `$`. Write an operator such as `$unset` in the repository, never in a payload.

## Null and missing values

A stored field is a value, `null`, or missing (legacy documents; `lean()` applies no
defaults). The domain keeps one "no value": `null`, never `undefined`.

| Field kind | In `mongoToModel` | In `buildMongoUpdatePayload` |
|---|---|---|
| Nullable scalar | `MappingUtils.toNullable(mongo.x)` | `null` is stored; an `undefined` key is dropped by Mongoose = keep |
| Non-nullable array | `ArrayUtils.toArray(mongo.x)` | whole value replaced |
| Nullable array | `MappingUtils.toNullable(mongo.x)` — `null` stays `null` | `null` is stored |
| Map | `new Map(...)` from the document value | whole value replaced |

## The repository owns its queries

`MongoRepository` enforces nothing: it supplies the injection point, the document type, and
deserialization helpers (`deserialize`, `deserializeArray`,
`convertHydratedDocumentToObject`). Every `find`, `create`, `update` and `delete` is written by
the subclass. Always pass lean/plain results through the deserialize helpers so callers get
typed class instances rather than plain objects.

Guard every by-id query (`findById`, `findByIdAndUpdate`, `findByIdAndDelete`,
`deleteOne({ _id: id })`) with the protected `isValidId(id)` helper and resolve `null` — or a
no-op delete result — when it returns `false`. A caller-supplied id such as `not-an-id` otherwise
makes Mongoose throw a `CastError`, which escapes a service that only maps `null` to `NotFound`.
Do not hand-write `Types.ObjectId.isValid` in each repository.

## Lost updates: optimistic concurrency

Plain updates are last-write-wins. When two clients may edit the same document, expose a
repository method over the protected `updateByIdIfUnmodified(id, expectedUpdatedAt, data)`. It
applies `$set` only if `updatedAt` still equals the value the caller read, and resolves
`{ status: MongoOperationStatus.UPDATED, value }`, `{ status: MongoOperationStatus.CONFLICT }` or `{ status: MongoOperationStatus.NOT_FOUND }`. Have the
service map `CONFLICT` to 409/412 and `NOT_FOUND` to 404. Over HTTP, send `updatedAt` as the
`ETag` and take the precondition from `If-Match` / `If-Unmodified-Since`. It needs
`timestamps: true`; precision is one millisecond. An `Invalid Date` precondition (e.g. a
malformed `If-Unmodified-Since`) resolves `CONFLICT`, it does not throw. Opt-in per method — existing updates are
unchanged.

## References and populated fields

A `Ref<T>` may hold an id or a populated document. Do not test for that by hand:

- `canBePopulated(value)` — is it safe to treat as populated?
- `getPopulated(value)` — the populated document
- `getIdFromPotentiallyPopulated(value)` — the id, either way; `undefined` for an unset ref

## Storage DTOs: null and collections

Pinned by `src/storage.integration.spec.ts` (Mongoose 9, @tsed/mongoose 8, real MongoDB):

- Never put `@Nullable(String)` / `@Nullable(Date)` on a scalar — Mongoose makes the path `Mixed`:
  no casting, no validation, date strings stored as strings. Use `@Property(T)` with TS `x?: T | null`.
- Declare collections explicitly: `@CollectionOf(X, Array | Map)`. Make them nullable with
  `@Schema({ nullable: true })`; that keeps the `Array` / `Map` types, stores `null` and validates subdocuments.
- Arrays get an implicit `[]` default, so "not provided" becomes "empty" on create. Where `null` or
  absent must differ from `[]`, add `@NoDefault()`. `@MongooseSchema({ default: undefined })` is silently stripped.
- Store `null` for "no value". Indexed fields are required and non-nullable: a sparse unique index
  allows two missing values but two `null` values collide (E11000).
- Updates do not validate by default: `$set: { required: null }` and `$unset` persist. Pass
  `{ runValidators: true }`; valid updates still pass. `$set: { x: undefined }` is stripped, `null` is stored.
- Updates replace whole values (`$set: { field: value }`). Per-key writes into nested models or maps are
  unsafe: a partial subdocument missing required fields is persisted, and a `null` parent gives a 500.
- Map keys containing `.` or starting with `$` throw a cast error — reject them at the API edge.
  Enum keys are not enforced by Mongo.
- `lean()` returns maps as plain objects; `MongoRepository.deserialize` restores `Map` and class instances.

## Health check

For the health endpoints of `@radoslavirha/tsed-health` write no check of your own: export `MongoHealthCheck` of
`@radoslavirha/tsed-mongoose/health` from the file that registers the checks. It comes from that entry only, because
`@radoslavirha/tsed-health` is an optional peer.

## Migration traps

These signatures changed and the old shapes still circulate:

| Gone | Now |
|---|---|
| `mongoToModelBase(model, mongo)` mutating the model | `mongoToModelBase(mongo)` returning `{ id, createdAt, updatedAt }` to spread |
| `modelToMongoCreateObject` / `modelToMongoUpdateObject` | `buildMongoPayload` / `buildMongoUpdatePayload` |
| `protected type: Type<T> = T` on the repository | `protected mongo = T` |
