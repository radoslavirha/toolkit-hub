---
type: component
component: '@radoslavirha/tsed-mongoose'
description: Clean-architecture MongoDB integration for Ts.ED, with Mongoose repositories and mappers that keep database documents apart from API models, and a health check for the connection.
tags: [tsed, mongodb, health]
---

# @radoslavirha/tsed-mongoose

Base classes that keep MongoDB documents apart from the models of an API: a mapper translates between the
two, and a repository owns the queries. For another database use another package.

## Installation

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/tsed-mongoose @radoslavirha/tsed-common @radoslavirha/utils \
    @tsed/core @tsed/di @tsed/mongoose @tsed/schema mongoose zod
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

| Export | For |
|---|---|
| `BaseMongo` | documents, with `_id`, `createdAt` and `updatedAt` |
| `MongoMapper` | translating between document and model |
| `MongoRepository` | queries that return instances of the document class |
| `MongoCreate`, `MongoUpdate` | payloads in which `_id`, `createdAt` and `updatedAt` cannot be set |
| `MongoFilter` | typing a filter, instead of `QueryFilter` of Mongoose, which does not fit `BaseMongo` |
| `MongoDeleteResult`, `MongoUpdateResult` | what a repository method that deletes or updates returns |
| `MongoConcurrentUpdateResult`, `MongoOperationStatus` | the outcome of `updateByIdIfUnmodified` |
| `NoDefault` | an array that may be `null` or missing |
| `MongoConfigSchema` | the MongoDB part of the configuration schema of a service |

```
Controller  →  Service  ─┬→  Mapper      (document ↔ model)
                         └→  Repository  →  Mongoose
```

A document never reaches a controller, and a model never reaches Mongoose. The service has no base class: it
injects the repository and the mapper, and they do not know each other.

```ts check
import { BaseModel } from '@radoslavirha/tsed-common';
import {
    BaseMongo, MongoCreate, MongoDeleteResult, MongoFilter, MongoMapper, MongoRepository, MongoUpdate
} from '@radoslavirha/tsed-mongoose';
import { CommonUtils } from '@radoslavirha/utils';
import { Inject, Injectable } from '@tsed/di';
import { Model, MongooseModel } from '@tsed/mongoose';
import { Default, Property, Required } from '@tsed/schema';

@Model({ collection: 'items', schemaOptions: { timestamps: true } })
export class ItemMongo extends BaseMongo {
    @Required()
    name!: string;

    @Property()
    status!: string;
}

export class ItemModel extends BaseModel {
    @Required()
    name!: string;

    @Property()
    @Default('active')
    status!: string;
}

@Injectable()
export class ItemMapper extends MongoMapper<ItemMongo, ItemModel> {
    protected mongo = ItemMongo;
    protected model = ItemModel;

    public mongoToModel(mongo: ItemMongo): ItemModel {
        return CommonUtils.buildModelStrict(ItemModel, {
            ...this.mongoToModelBase(mongo), // id, createdAt, updatedAt
            name: mongo.name,
            status: mongo.status
        });
    }

    public buildMongoCreate(model: ItemModel): MongoCreate<ItemMongo> {
        return this.buildMongoPayload({
            name: this.getModelValue(model, 'name'),
            status: this.getModelValue(model, 'status') // undefined → the value of @Default()
        });
    }

    public buildMongoUpdate(model: ItemModel): MongoUpdate<ItemMongo> {
        return this.buildMongoUpdatePayload({
            name: this.getModelValue(model, 'name', true), // undefined → not changed
            status: this.getModelValue(model, 'status', true)
        });
    }
}

@Injectable()
export class ItemRepository extends MongoRepository<ItemMongo> {
    @Inject(ItemMongo)
    protected model!: MongooseModel<ItemMongo>;
    protected mongo = ItemMongo;

    public async findByStatus(status: string): Promise<ItemMongo[]> {
        return this.deserializeArray(
            await this.model.find({ status } satisfies MongoFilter<ItemMongo>).lean<ItemMongo[]>()
        );
    }

    public async findById(id: string): Promise<ItemMongo | null> {
        if (!this.isValidId(id)) {
            return null;
        }
        return this.deserialize(await this.model.findById(id).lean<ItemMongo>());
    }

    public async create(data: MongoCreate<ItemMongo>): Promise<ItemMongo> {
        const document = await this.model.create(data);
        return this.deserialize(this.convertHydratedDocumentToObject(document));
    }

    public async update(id: string, data: MongoUpdate<ItemMongo>): Promise<ItemMongo | null> {
        if (!this.isValidId(id)) {
            return null;
        }
        return this.deserialize(
            await this.model
                .findByIdAndUpdate(id, { $set: data }, { returnDocument: 'after', runValidators: true })
                .lean<ItemMongo>()
        );
    }

    public async delete(id: string): Promise<MongoDeleteResult> {
        if (!this.isValidId(id)) {
            return { deleted: false, deletedCount: 0 };
        }
        const { deletedCount } = await this.model.deleteOne({ _id: id } satisfies MongoFilter<ItemMongo>);
        return { deleted: deletedCount > 0, deletedCount };
    }
}

@Injectable()
export class ItemService {
    constructor(
        private readonly repository: ItemRepository,
        private readonly mapper: ItemMapper
    ) {}

    public async findById(id: string): Promise<ItemModel | null> {
        const mongo = await this.repository.findById(id);
        return mongo ? this.mapper.mongoToModel(mongo) : null;
    }

    public async create(model: ItemModel): Promise<ItemModel> {
        return this.mapper.mongoToModel(await this.repository.create(this.mapper.buildMongoCreate(model)));
    }
}
```

- **Spread `mongoToModelBase` into `buildModelStrict`.** It returns only the three base fields, so the compiler
  still reports each field of the model that you forgot.
- **Build payloads with `buildMongoPayload` and `buildMongoUpdatePayload`.** Data without a type may carry more than
  the types allow. Both drop `id`, `_id`, `createdAt`, `updatedAt` and every top-level key that starts with `$`, so
  an operator such as `$unset` belongs in the repository.
- **Guard every query by id with `isValidId`.** For an id like `not-an-id` Mongoose throws a `CastError`, and the
  caller gets an error instead of "not found".
- **Read with `.lean()` and pass the result through `deserialize`.** `create` has no `.lean()`, so it needs
  `convertHydratedDocumentToObject` first.
- **Updates do not validate by default.** Pass `runValidators: true`.
- `MongoMapper` extends `MappingUtils` of [@radoslavirha/utils](../../packages/utils/README.md), so its null-safe
  helpers are there on `this`.

## Lost updates

With a plain update the last writer wins. Where two clients may edit the same document, build the repository
method on `updateByIdIfUnmodified(id, expectedUpdatedAt, data)`. It writes only if `updatedAt` is still the value
that the caller has read, and resolves to one of three statuses:

| `status` | Meaning | HTTP |
|---|---|---|
| `MongoOperationStatus.UPDATED` | written, the new document is in `value` | 200 |
| `MongoOperationStatus.CONFLICT` | changed in between, or `expectedUpdatedAt` is no valid date | 409 or 412 |
| `MongoOperationStatus.NOT_FOUND` | no such document, or a malformed id | 404 |

A value that the schema forbids rejects with the `ValidationError` of Mongoose. The document needs
`timestamps: true`. Two writes within one millisecond cannot be told apart. Over HTTP, send `updatedAt` as the
`ETag` and read it back from `If-Match` or `If-Unmodified-Since`.

## References

A `Ref<T>` holds an id or, after `populate`, the document. In the mapper:

```ts
authorId: this.getIdFromPotentiallyPopulated(mongo.author), // works for both, undefined when unset
authorName: this.canBePopulated(mongo.author) ? this.getPopulated(mongo.author).name : undefined
```

`getPopulated` does not check anything itself: ask `canBePopulated` first.

## Null, arrays and maps

- **Nullable scalar:** `@Property(String)` with the type `string | null`. With `@Nullable(String)` Mongoose
  stores the field as `Mixed`, without casting or validation.
- **Nullable array:** Mongoose gives every array the default `[]`, so "not provided" becomes "empty".
  `@NoDefault()` turns that off:

  ```ts
  @Schema({ nullable: true })
  @CollectionOf(String, Array)
  @NoDefault()
  tags?: string[] | null;
  ```

- **Unique index:** the field must be required and not nullable. A sparse index allows several documents
  without the field, but two `null` values collide.
- **Map keys** with a `.` or a leading `$` are rejected when written. Refuse them in the API model, with `MapOf`
  of [@radoslavirha/tsed-common](../common/README.md).

## Configuration

```ts
import { BaseConfig } from '@radoslavirha/tsed-configuration';
import { MongoConfigSchema } from '@radoslavirha/tsed-mongoose';

export const AppConfigSchema = BaseConfig.extend({ mongodb: MongoConfigSchema });
```

`enabled` is required, and `url` too when it is `true`. The schema does not connect: pass the values to the `mongoose`
setting of Ts.ED.

## Health check

`MongoHealthCheck` reports the connection to the endpoints of [@radoslavirha/tsed-health](../health/README.md). Exporting
it from the file that registers the checks of the app is enough:

```ts
// src/health/index.ts
export { MongoHealthCheck } from '@radoslavirha/tsed-mongoose/health';
```

- **An entry of its own,** because `@radoslavirha/tsed-health` is an optional peer: install it for this check. The main
  entry does not load it.
- **It is critical,** so a lost connection takes the pod out of service until the driver is connected again. Nothing
  restarts.
- **It reads the state of the connection and sends no `ping`,** which would be a round trip for every probe.
- **An app without a configured connection passes,** with the detail `disabled`.

## Transactions

Start the session in the repository, with `this.model.db.startSession()`, and pass it to each query. With a session
`create` takes an array: `this.model.create([data], { session })`.

## Tests

Use a real MongoDB: the global setup of
[@radoslavirha/config-vitest](../../config/config-vitest/README.md#mongodb-global-setup) starts one in Docker.
