import { BaseModel } from '@radoslavirha/tsed-common';
import { Type } from '@tsed/core';
import { ArrayUtils, CommonUtils, MappingUtils, ObjectUtils } from '@radoslavirha/utils';
import { MongooseDocumentMethods, Ref } from '@tsed/mongoose';
import { Types } from 'mongoose';
import { getPropertiesStores } from '@tsed/schema';
import { BaseMongo } from '../models/BaseMongo.js';
import { MongoCreate } from '../types/MongoCreate.js';
import { MongoUpdate } from '../types/MongoUpdate.js';


/**
 * Abstract base mapper for converting between Mongoose documents and application models.
 * 
 * Provides a standardized interface and utility methods for bidirectional mapping between:
 * - Mongoose documents (database layer) that extend BaseMongo
 * - Application models (business logic layer) that extend BaseModel
 * 
 * This pattern ensures consistent data transformation across all entities and handles
 * common Mongoose-specific concerns like populated references and default values.
 * 
 * @template MONGO The Mongoose document type extending BaseMongo
 * @template MODEL The application model type extending BaseModel
 * 
 * @abstract
 * 
 * @example
 * ```typescript
 * import { MongoMapper } from '@radoslavirha/tsed-mongoose';
 * import { CommonUtils } from '@radoslavirha/utils';
 * import { Item } from './models/Item.mongo';
 * import { ItemModel } from './models/Item.model';
 * 
 * export class ItemMapper extends MongoMapper<Item, ItemModel> {
 *   protected mongo = Item;
 *   protected model = ItemModel;
 *
 *   async mongoToModel(mongo: Item): Promise<ItemModel> {
 *     return CommonUtils.buildModelStrict(ItemModel, {
 *       ...this.mongoToModelBase(mongo),
 *       name: mongo.name,
 *     });
 *   }
 * }
 * ```
 * 
 * @remarks
 * - Subclasses must declare the `mongo` and `model` properties; the mapping methods themselves are yours to define
 * - Base methods handle common fields like id, createdAt, and updatedAt
 * - Helper methods simplify handling of Mongoose references and populated documents
 * - Supports extracting default values from JSON Schema decorators
 */
export abstract class MongoMapper<MONGO extends BaseMongo, MODEL extends BaseModel> extends MappingUtils {
    /**
     * The Mongoose document class constructor.
     * Used by `buildMongoPayload` and `buildMongoUpdatePayload` to construct typed payloads.
     *
     * @example `protected mongo = UserMongo;`
     */
    protected abstract mongo: Type<MONGO>;

    /**
     * The application model class constructor.
     * Declares the model type associated with this mapper.
     *
     * @example `protected model = UserModel;`
     */
    protected abstract model: Type<MODEL>;

    /**
     * Extracts and returns only the base fields from a Mongoose document.
     *
     * Returns a `BaseModel` instance typed as `Pick<MODEL, 'id' | 'createdAt' | 'updatedAt'>`,
     * containing only the three standard BaseMongo fields mapped to their model equivalents:
     * - `_id` → `id`
     * - `createdAt` → `createdAt`
     * - `updatedAt` → `updatedAt`
     *
     * **Why this return type?**  Returning only the base fields — not the full `MODEL` —
     * is intentional. When you spread the result into `CommonUtils.buildModelStrict`, TypeScript
     * sees that only `id`, `createdAt`, and `updatedAt` are satisfied and requires you to
     * explicitly provide every remaining domain field. This gives compile-time exhaustiveness
     * checking: if you add a field to your model and forget to map it, TypeScript errors.
     *
     * @param mongo The Mongoose document containing source data
     * @returns Plain object with only the three base fields populated
     *
     * @example
     * ```typescript
     * public mongoToModel(mongo: Item): ItemModel {
     *   return CommonUtils.buildModelStrict(ItemModel, {
     *     ...this.mongoToModelBase(mongo), // provides id, createdAt, updatedAt
     *     name: mongo.name,               // domain fields must be explicit
     *     status: mongo.status,           // TypeScript errors if any are missing
     *   });
     * }
     * ```
     */
    public mongoToModelBase(mongo: MONGO): Pick<MODEL, 'id' | 'createdAt' | 'updatedAt'> {
        return CommonUtils.buildModelStrict(this.model, {
            id: mongo._id,
            createdAt: mongo.createdAt,
            updatedAt: mongo.updatedAt
        });
    }

    /**
     * Mongoose references can exist in two states:
     * - Unpopulated: Just the ObjectID string
     * - Populated: Full document object with all fields
     * 
     * This method safely extracts the ID string from either state.
     * 
     * @template T The type of the referenced document extending BaseMongo
     * @param value The Mongoose reference (populated or unpopulated)
     * @returns The string representation of the document ID, or `undefined` when the reference is unset (`null`/`undefined`)
     * @protected
     * 
     * @example
     * ```typescript
     * // Handle potentially populated author reference
     * async mongoToModel(mongo: Post): Promise<PostModel> {
     *   const model = new PostModel();
     *   model.authorId = this.getIdFromPotentiallyPopulated(mongo.author);
     *   return model;
     * }
     * ```
     */
    protected getIdFromPotentiallyPopulated<T extends BaseMongo>(value: Ref<T>): string;
    protected getIdFromPotentiallyPopulated<T extends BaseMongo>(value: Ref<T> | null | undefined): string | undefined;
    protected getIdFromPotentiallyPopulated<T extends BaseMongo>(value: Ref<T> | null | undefined): string | undefined {
        if (CommonUtils.isNil(value)) {
            return undefined;
        }

        return this.canBePopulated(value)
            ? String((value as unknown as T)._id)
            : String(value);
    }

    /**
     * Retrieves the populated document from a Mongoose reference.
     * 
     * Assumes the reference has been populated. Use canBePopulated() first
     * to check if the reference is populated before calling this method.
     * Hydrated documents are converted with `toClass()`; documents populated
     * through `.lean()` (and `deserialize()`) are returned as they are.
     * 
     * @template T The type of the referenced document
     * @param value The populated Mongoose reference
     * @returns The populated document as a plain object
     * @protected
     * 
     * @example
     * ```typescript
     * if (this.canBePopulated(mongo.author)) {
     *   const author = this.getPopulated(mongo.author);
     *   model.authorName = author.name;
     * }
     * ```
     */
    protected getPopulated<T>(value: Ref<T>): T {
        const document = value as Partial<MongooseDocumentMethods<T>>;

        return CommonUtils.isFunction(document.toClass)
            ? document.toClass()
            : value as T;
    }

    /**
     * Checks whether a Mongoose reference has been populated.
     * 
     * A reference is populated when it is an object other than an `ObjectId` —
     * either a hydrated document or a plain object read through `.lean()`.
     * An unpopulated reference is just the ID (`ObjectId` or string).
     * 
     * @template T The type of the referenced document
     * @param value The Mongoose reference to check
     * @returns true if the reference is populated, false otherwise
     * @protected
     * 
     * @example
     * ```typescript
     * if (this.canBePopulated(mongo.author)) {
     *   // Use populated data
     *   model.authorName = this.getPopulated(mongo.author).name;
     * } else {
     *   // Just get the ID
     *   model.authorId = String(mongo.author);
     * }
     * ```
     */
    protected canBePopulated<T>(value: Ref<T>): boolean {
        return ObjectUtils.isObject(value) && !(value instanceof Types.ObjectId);
    }

    /**
     * Builds a typed Mongoose create payload using `buildModelCore`, with TypeScript
     * enforcing that `data` cannot include base fields (`id`, `_id`, `createdAt`, `updatedAt`).
     * Data without a type may carry them all the same, so they are dropped at runtime too, and so
     * is every top-level key that starts with `$`.
     *
     * The `as` cast is encapsulated here once so concrete mapper implementations
     * remain cast-free. Call sites are protected at compile time by
     * `D extends MongoCreate<MONGO>`.
     *
     * @param data The create payload — base fields are forbidden by the type constraint
     * @returns A typed `MongoCreate<MONGO>` payload
     *
     * @example
     * ```typescript
     * buildMongoCreate(model: ItemModel): MongoCreate<Item> {
     *   return this.buildMongoPayload({
     *     name: this.getModelValue(model, 'name'),
     *   });
     * }
     * ```
     */
    protected buildMongoPayload<D extends MongoCreate<MONGO>>(data: D): MongoCreate<MONGO> {
        return this.buildPayload(data) as MongoCreate<MONGO>;
    }

    /**
     * Builds a typed Mongoose update payload using `buildModelCore`, with TypeScript
     * enforcing that `data` cannot include base fields (`id`, `_id`, `createdAt`, `updatedAt`).
     * Data without a type may carry them all the same, so they are dropped at runtime too, and so
     * is every top-level key that starts with `$`.
     *
     * The `as` cast is encapsulated here once so concrete mapper implementations
     * remain cast-free. Call sites are protected at compile time by
     * `D extends MongoUpdate<MONGO>`.
     *
     * @param data The update payload — base fields are forbidden by the type constraint
     * @returns A typed `MongoUpdate<MONGO>` payload
     *
     * @example
     * ```typescript
     * buildMongoUpdate(model: ItemModel): MongoUpdate<Item> {
     *   return this.buildMongoUpdatePayload({
     *     name: this.getModelValue(model, 'name', true),
     *   });
     * }
     * ```
     */
    protected buildMongoUpdatePayload<D extends MongoUpdate<MONGO>>(data: D): MongoUpdate<MONGO> {
        return this.buildPayload(data) as MongoUpdate<MONGO>;
    }

    /** Keys starting with `$` are operators of MongoDB, not fields. `buildModelCore` drops the base fields. */
    private buildPayload(data: object): object {
        const fields = Object.fromEntries(Object.entries(data).filter(([key]) => !key.startsWith('$')));

        return CommonUtils.buildModelCore(this.mongo, fields as unknown as MONGO);
    }

    /**
     * Gets a model property value with fallback to default value from schema.
     * 
     * Retrieves the value of a property from the model. If the value is undefined,
     * attempts to retrieve the default value from the model's JSON Schema definition.
     * 
     * Useful when converting models to Mongoose objects where you want to ensure
     * default values are applied.
     * 
     * @template PROPERTY The property key of the model
     * @param model The application model
     * @param property The property name to retrieve
     * @param patch If true, returns undefined for missing values instead of defaults (for partial updates)
     * @returns The property value, its default value, or undefined
     * @protected
     * 
     * @example
     * ```typescript
     * buildMongoCreate(model: ItemModel): MongoCreate<Item> {
     *   return this.buildMongoPayload({
     *     name: this.getModelValue(model, 'name'),
     *     status: this.getModelValue(model, 'status'), // Uses default if undefined
     *   });
     * }
     * 
     * // For updates, use patch mode to avoid overwriting with defaults
     * buildMongoUpdate(model: ItemModel): MongoUpdate<Item> {
     *   return this.buildMongoUpdatePayload({
     *     name: this.getModelValue(model, 'name', true), // Won't use default
     *   });
     * }
     * ```
     */
    public getModelValue<PROPERTY extends keyof MODEL>(
        model: MODEL,
        property: PROPERTY,
        patch: boolean = false
    ): MODEL[PROPERTY] | undefined {
        if (!CommonUtils.isUndefined(model[property])) {
            return model[property];
        } else if (!patch) {
            return this.getModelDefault(property);
        }
        return undefined;
    }

    /**
     * Retrieves the default value for a model property from its Ts.ED metadata.
     * 
     * Extracts the default value defined in the @tsed/schema decorators of the mapper's
     * declared `model` class, so it also works when the value is a plain object (e.g. a spread copy).
     * Used internally by getModelValue().
     * 
     * @template PROPERTY The property key of the model
     * @param property The property name to get the default for
     * @returns The default value from schema, or undefined if no default is defined
     * @private
     */
    private getModelDefault<PROPERTY extends keyof MODEL>(property: PROPERTY): MODEL[PROPERTY] | undefined {
        // getPropertiesStores walks ancestors, so a @Default declared on a parent model is found
        // read the metadata, not the rendered schema: Ts.ED renders nested models, collections and grouped properties in shapes that drop the default
        const store = getPropertiesStores(this.model).get(property as string);

        const stored = store?.schema?.get('default') ?? store?.itemSchema?.get('default') ?? undefined;

        // Ts.ED accepts a factory `@Default(() => value)`; call it so the factory's result is used
        const value = CommonUtils.isFunction(stored) ? stored() : stored;

        // the schema is cached by Ts.ED; hand out a copy so callers can't change the default for later calls
        return ObjectUtils.isObject(value) || ArrayUtils.isArray(value) ? ObjectUtils.cloneDeep(value) : value;
    }
}
