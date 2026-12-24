import { describe, expect, it } from 'vitest';
import { CommonUtils } from './CommonUtils.js';

describe('CommonUtils', () => {

    describe('isEmpty', () => {
        it('check empty object', async () => {
            const response = CommonUtils.isEmpty({});

            expect(response).toBeTruthy();
        });

        it('check non-empty object', async () => {
            const response = CommonUtils.isEmpty({ key: 'value' });

            expect(response).toBeFalsy();
        });

        it('check empty array', async () => {
            const response = CommonUtils.isEmpty([]);

            expect(response).toBeTruthy();
        });

        it('check non-empty array', async () => {
            const response = CommonUtils.isEmpty([1, 2, 3]);

            expect(response).toBeFalsy();
        });

        it('check empty string', async () => {
            const response = CommonUtils.isEmpty('');

            expect(response).toBeTruthy();
        });

        it('check non-empty string', async () => {
            const response = CommonUtils.isEmpty('string');

            expect(response).toBeFalsy();
        });

        it('check empty Map', async () => {
            const response = CommonUtils.isEmpty(new Map());

            expect(response).toBeTruthy();
        });

        it('check non-empty Map', async () => {
            const map = new Map();
            map.set('key', 'value');
            const response = CommonUtils.isEmpty(map);

            expect(response).toBeFalsy();
        });

        it('check empty Set', async () => {
            const response = CommonUtils.isEmpty(new Set());

            expect(response).toBeTruthy();
        });

        it('check non-empty Set', async () => {
            const set = new Set();
            set.add('value');
            const response = CommonUtils.isEmpty(set);

            expect(response).toBeFalsy();
        });

        it('check null', async () => {
            const response = CommonUtils.isEmpty(null);

            expect(response).toBeTruthy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.isEmpty(undefined);

            expect(response).toBeTruthy();
        });

        it('check number (always non-empty)', async () => {
            const response = CommonUtils.isEmpty(0);

            expect(response).toBeTruthy();
        });

        it('check boolean (always non-empty)', async () => {
            const response = CommonUtils.isEmpty(false);

            expect(response).toBeTruthy();
        });
    });

    describe('isNil', () => {
        it('check null', async () => {
            const response = CommonUtils.isNil(null);

            expect(response).toBeTruthy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.isNil(undefined);

            expect(response).toBeTruthy();
        });

        it('check non-nil value', async () => {
            const response = CommonUtils.isNil('string');

            expect(response).toBeFalsy();
        });
    });

    describe('notNil', () => {
        it('check null', async () => {
            const response = CommonUtils.notNil(null);

            expect(response).toBeFalsy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.notNil(undefined);

            expect(response).toBeFalsy();
        });

        it('check non-nil value', async () => {
            const response = CommonUtils.notNil('string');

            expect(response).toBeTruthy();
        });
    });

    describe('isNull', () => {
        it('check number', async () => {
            const response = CommonUtils.isNull(24);

            expect(response).toBeFalsy();
        });

        it('check boolean', async () => {
            const response = CommonUtils.isNull(true);

            expect(response).toBeFalsy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.isNull(undefined);

            expect(response).toBeFalsy();
        });

        it('check null', async () => {
            const response = CommonUtils.isNull(null);

            expect(response).toBeTruthy();
        });
    });

    describe('notNull', () => {
        it('check string', async () => {
            const response = CommonUtils.notNull('string');

            expect(response).toBeTruthy();
        });

        it('check number', async () => {
            const response = CommonUtils.notNull(24);

            expect(response).toBeTruthy();
        });

        it('check boolean', async () => {
            const response = CommonUtils.notNull(true);

            expect(response).toBeTruthy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.notNull(undefined);

            expect(response).toBeTruthy();
        });

        it('check null', async () => {
            const response = CommonUtils.notNull(null);

            expect(response).toBeFalsy();
        });
    });

    describe('isUndefined', () => {

        it('check string', async () => {
            const response = CommonUtils.isUndefined('string');

            expect(response).toBeFalsy();
        });

        it('check number', async () => {
            const response = CommonUtils.isUndefined(24);

            expect(response).toBeFalsy();
        });

        it('check boolean', async () => {
            const response = CommonUtils.isUndefined(true);

            expect(response).toBeFalsy();
        });

        it('check null', async () => {
            const response = CommonUtils.isUndefined(null);

            expect(response).toBeFalsy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.isUndefined(undefined);

            expect(response).toBeTruthy();
        });
    });

    describe('notUndefined', () => {
        it('check string', async () => {
            const response = CommonUtils.notUndefined('string');

            expect(response).toBeTruthy();
        });

        it('check number', async () => {
            const response = CommonUtils.notUndefined(24);

            expect(response).toBeTruthy();
        });

        it('check boolean', async () => {
            const response = CommonUtils.notUndefined(true);

            expect(response).toBeTruthy();
        });

        it('check null', async () => {
            const response = CommonUtils.notUndefined(null);

            expect(response).toBeTruthy();
        });

        it('check undefined', async () => {
            const response = CommonUtils.notUndefined(undefined);

            expect(response).toBeFalsy();
        });
    });

    describe('buildModel', () => {
        class TestModel {
            public property!: string;
        }

        it('should build model', async () => {
            const model = CommonUtils.buildModel(TestModel, { property: 'value 1' });

            expect(model).toBeInstanceOf(TestModel);
            expect(model.property).toStrictEqual('value 1');
        });
    });

    describe('buildModelStrict', () => {
        class TestModel {
            public required!: string;
            public count!: number;
            public optional?: boolean;
        }

        it('should build model with all required properties', () => {
            const model = CommonUtils.buildModelStrict(TestModel, { required: 'value 1', count: 42 });

            expect(model).toBeInstanceOf(TestModel);
            expect(model.required).toStrictEqual('value 1');
            expect(model.count).toStrictEqual(42);
            expect(model.optional).toBeUndefined();
        });

        it('should build model with required and optional properties', () => {
            const model = CommonUtils.buildModelStrict(TestModel, { required: 'value 1', count: 42, optional: true });

            expect(model).toBeInstanceOf(TestModel);
            expect(model.required).toStrictEqual('value 1');
            expect(model.count).toStrictEqual(42);
            expect(model.optional).toStrictEqual(true);
        });
    });

    describe('buildModelPartial', () => {
        // count has a class-body default — safe to omit even though TS types it as required
        class TestModel {
            public required!: string;
            public count: number = 0;
            public optional?: boolean;
        }

        it('should build model omitting property that has class-body default', () => {
            const model = CommonUtils.buildModelPartial(TestModel, { required: 'value 1' });

            expect(model).toBeInstanceOf(TestModel);
            expect(model.required).toStrictEqual('value 1');
            // constructor default preserved because Object.assign only overwrites provided keys
            expect(model.count).toStrictEqual(0);
            expect(model.optional).toBeUndefined();
        });

        it('should override class-body default when property is provided', () => {
            const model = CommonUtils.buildModelPartial(TestModel, { required: 'value 1', count: 42, optional: true });

            expect(model).toBeInstanceOf(TestModel);
            expect(model.required).toStrictEqual('value 1');
            expect(model.count).toStrictEqual(42);
            expect(model.optional).toStrictEqual(true);
        });
    });

    describe('buildModelCore', () => {
        class TestModel {
            // auto-generated database fields
            public id!: string;
            public _id!: string;
            public createdAt!: Date;
            public updatedAt!: Date;
            // domain-owned fields
            public name!: string;
            public email!: string;
            public optional?: boolean;
            // field with class-body default
            public count: number = 0;
        }

        it('should return an instance of the model class', () => {
            const model = CommonUtils.buildModelCore(TestModel, { name: 'Alice', email: 'alice@example.com', count: 5 });

            expect(model).toBeInstanceOf(TestModel);
        });

        it('should assign provided domain properties', () => {
            const model = CommonUtils.buildModelCore(TestModel, { name: 'Alice', email: 'alice@example.com', count: 5 });

            expect(model.name).toStrictEqual('Alice');
            expect(model.email).toStrictEqual('alice@example.com');
            expect(model.count).toStrictEqual(5);
        });

        it('should not include auto-generated fields when they are not provided', () => {
            const model = CommonUtils.buildModelCore(TestModel, { name: 'Alice', email: 'alice@example.com', count: 5 });

            expect((model as TestModel).id).toBeUndefined();
            expect((model as TestModel)._id).toBeUndefined();
            expect((model as TestModel).createdAt).toBeUndefined();
            expect((model as TestModel).updatedAt).toBeUndefined();
        });

        it('should not assign auto-generated fields present on the data object', () => {
            const incoming: TestModel = {
                id: 'client-id',
                _id: 'client-_id',
                createdAt: new Date(0),
                updatedAt: new Date(0),
                name: 'Alice',
                email: 'alice@example.com',
                count: 5
            };

            const model = CommonUtils.buildModelCore(TestModel, incoming);

            // Only keys holding a value: whether declared-but-unset fields exist as own keys
            // depends on the compiler's class-field semantics, not on buildModelCore.
            const assigned = Object.entries(model).filter(([, value]) => value !== undefined).map(([key]) => key);

            expect(assigned.sort()).toStrictEqual(['count', 'email', 'name']);
        });

        it('should support optional domain properties', () => {
            const modelWithout = CommonUtils.buildModelCore(TestModel, { name: 'Alice', email: 'alice@example.com', count: 1 });
            const modelWith    = CommonUtils.buildModelCore(TestModel, { name: 'Bob', email: 'bob@example.com', count: 2, optional: true });

            expect(modelWithout.optional).toBeUndefined();
            expect(modelWith.optional).toStrictEqual(true);
        });

        it('should override class-body default when property is provided', () => {
            class ModelWithDefault {
                public id!: string;
                public createdAt!: Date;
                public updatedAt!: Date;
                public name!: string;
                public count: number = 99;
            }

            const model = CommonUtils.buildModelCore(ModelWithDefault, { name: 'Test', count: 42 });

            expect(model.count).toStrictEqual(42);
        });
    });

    describe('data with an own key __proto__', () => {
        class TestModel {
            public name!: string;

            public greet(): string {
                return `Hello ${this.name}`;
            }
        }

        const parse = (): TestModel => JSON.parse('{"name":"Alice","__proto__":{"isAdmin":true}}') as TestModel;

        it.each([
            ['buildModel', () => CommonUtils.buildModel(TestModel, parse())],
            ['buildModelStrict', () => CommonUtils.buildModelStrict(TestModel, parse())],
            ['buildModelPartial', () => CommonUtils.buildModelPartial(TestModel, parse())],
            ['buildModelCore', () => CommonUtils.buildModelCore(TestModel, parse())]
        ])('%s keeps the class and inherits nothing from the data', (_, build) => {
            const model = build() as TestModel;

            expect(Object.getPrototypeOf(model)).toBe(TestModel.prototype);
            expect(model.greet()).toBe('Hello Alice');
            expect(model).not.toHaveProperty('isAdmin');
        });
    });

    describe('isFunction', () => {
        it('returns true for an arrow function', () => {
            expect(CommonUtils.isFunction(() => 1)).toBe(true);
        });

        it('returns true for a class, which is callable', () => {
            expect(CommonUtils.isFunction(class Example {})).toBe(true);
        });

        it('returns false for a plain object', () => {
            expect(CommonUtils.isFunction({})).toBe(false);
        });

        it('returns false for null and undefined', () => {
            expect(CommonUtils.isFunction(null)).toBe(false);
            expect(CommonUtils.isFunction(undefined)).toBe(false);
        });
    });
});
