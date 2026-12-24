import type { MongooseModel } from '@tsed/mongoose';
import { PlatformTest } from '@tsed/platform-http/testing';
import { TestContainersMongo } from '@tsed/testcontainers-mongo';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Types } from 'mongoose';
import { BaseModel } from '@radoslavirha/tsed-common';
import { CollectionOf, Default, Name, Property } from '@tsed/schema';
import { TestModel } from '../test/TestModel.js';
import { MongoMapper } from './MongoMapper.js';
import { TestMongoMapper } from '../test/TestMongoMapper.js';
import { TestModelChildMongo, TestModelMongo } from '../test/TestMongoModel.js';
import { TestMongoRepository } from '../test/TestMongoRepository.js';

describe('MongoMapper', () => {
    let mapper: TestMongoMapper;
    let repository: TestMongoRepository;

    beforeEach(() => TestContainersMongo.create());
    beforeEach(() => {
        mapper = PlatformTest.get<TestMongoMapper>(TestMongoMapper);
        repository = PlatformTest.get<TestMongoRepository>(TestMongoRepository);
    });
    afterEach(() => TestContainersMongo.reset());

    it('mongoToModelBase - maps id, createdAt, updatedAt from mongo', async () => {
        const mongo = new TestModelMongo();
        mongo._id = new Types.ObjectId('654bcd82bba81536a4ed4df3').toHexString();
        mongo.createdAt = new Date('2023-12-09T21:08:36.576Z');
        mongo.updatedAt = new Date('2023-12-10T10:00:00.000Z');

        expect.assertions(3);

        const result = mapper.mongoToModelBase(mongo);

        expect(result.id).toStrictEqual('654bcd82bba81536a4ed4df3');
        expect(result.createdAt).toStrictEqual(new Date('2023-12-09T21:08:36.576Z'));
        expect(result.updatedAt).toStrictEqual(new Date('2023-12-10T10:00:00.000Z'));
    });

    it('mongoToModelBase - returns a BaseModel instance, not a POJO', async () => {
        const mongo = new TestModelMongo();
        mongo._id = new Types.ObjectId('654bcd82bba81536a4ed4df3').toHexString();
        mongo.createdAt = new Date('2023-12-09T21:08:36.576Z');
        mongo.updatedAt = new Date('2023-12-09T21:08:36.576Z');

        expect.assertions(1);

        const result = mapper.mongoToModelBase(mongo);

        expect(result).toBeInstanceOf(BaseModel);
    });

    it('mongoToModelBase - returns only base fields, not domain fields', async () => {
        const mongo = new TestModelMongo();
        mongo._id = new Types.ObjectId('654bcd82bba81536a4ed4df3').toHexString();
        mongo.createdAt = new Date('2023-12-09T21:08:36.576Z');
        mongo.updatedAt = new Date('2023-12-09T21:08:36.576Z');
        mongo.label = 'test-label';

        expect.assertions(2);

        const result = mapper.mongoToModelBase(mongo);

        // Only the 3 base fields are returned — domain fields must be mapped explicitly
        // via buildModelStrict, which enforces compile-time exhaustiveness
        expect(Object.keys(result)).toStrictEqual(['id', 'createdAt', 'updatedAt']);
        expect((result as Record<string, unknown>)['label']).toBeUndefined();
    });

    it('canBePopulated - false', async () => {
        const Model = PlatformTest.get<MongooseModel<TestModelMongo>>(TestModelMongo);

        const mongo = new Model({
            createdAt: new Date('2023-12-09T21:08:36.576Z'),
            updatedAt: new Date('2023-12-09T21:08:36.576Z'),
            child_id: new Types.ObjectId()
        });

        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.canBePopulated(mongo.child_id);

        expect(response).toStrictEqual(false);
    });

    it('canBePopulated - true', async () => {
        const Model = PlatformTest.get<MongooseModel<TestModelMongo>>(TestModelMongo);
        const ModelChild = PlatformTest.get<MongooseModel<TestModelChildMongo>>(TestModelChildMongo);

        const mongo = new Model({
            createdAt: new Date('2023-12-09T21:08:36.576Z'),
            updatedAt: new Date('2023-12-09T21:08:36.576Z'),
            child_id: new ModelChild()
        });

        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.canBePopulated(mongo.child_id);

        expect(response).toStrictEqual(true);
    });

    it('getPopulated', async () => {
        const Model = PlatformTest.get<MongooseModel<TestModelMongo>>(TestModelMongo);
        const ModelChild = PlatformTest.get<MongooseModel<TestModelChildMongo>>(TestModelChildMongo);

        const mongo = new Model({
            createdAt: new Date('2023-12-09T21:08:36.576Z'),
            updatedAt: new Date('2023-12-09T21:08:36.576Z'),
            child_id: new ModelChild()
        });

        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.getPopulated(mongo.child_id);

        expect(response).toBeInstanceOf(TestModelChildMongo);
    });

    it('getIdFromPotentiallyPopulated', async () => {
        const childId = '654bcd82bba81536a4ed4df3';
        const Model = PlatformTest.get<MongooseModel<TestModelMongo>>(TestModelMongo);

        const mongo = new Model({
            _id: 'test',
            createdAt: new Date('2023-12-09T21:08:36.576Z'),
            updatedAt: new Date('2023-12-09T21:08:36.576Z'),
            child_id: new Types.ObjectId(childId)
        });

        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.getIdFromPotentiallyPopulated(mongo.child_id);

        expect(response).toStrictEqual(childId);
    });

    it('getIdFromPotentiallyPopulated - from populated', async () => {
        const childId: string = '654bcd82bba81536a4ed4df3';
        const Model = PlatformTest.get<MongooseModel<TestModelMongo>>(TestModelMongo);
        const ModelChild = PlatformTest.get<MongooseModel<TestModelChildMongo>>(TestModelChildMongo);

        const mongo = new Model({
            _id: 'test',
            createdAt: new Date('2023-12-09T21:08:36.576Z'),
            updatedAt: new Date('2023-12-09T21:08:36.576Z'),
            child_id: new ModelChild({
                _id: childId
            })
        });

        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.getIdFromPotentiallyPopulated(mongo.child_id);

        expect(response).toStrictEqual(childId);
    });

    describe('populated refs read via lean() + deserialize()', () => {
        async function findPopulatedLean(): Promise<{ mongo: TestModelMongo; childId: string }> {
            const Child = PlatformTest.get<MongooseModel<TestModelChildMongo>>(TestModelChildMongo);
            const child = await Child.create({ label: 'child' });
            const parent = await repository.create({ label: 'parent', child_id: String(child._id) });

            // @ts-expect-error protected member
            const lean = await repository.model.findById(parent._id).populate('child_id').lean<TestModelMongo>();
            // @ts-expect-error protected method
            const mongo = repository.deserialize(lean)!;

            return { mongo, childId: String(child._id) };
        }

        it('canBePopulated - returns true', async () => {
            const { mongo } = await findPopulatedLean();

            expect.assertions(1);

            // @ts-expect-error protected method
            expect(mapper.canBePopulated(mongo.child_id)).toBe(true);
        });

        it('getPopulated - returns the populated document', async () => {
            const { mongo, childId } = await findPopulatedLean();

            expect.assertions(2);

            // @ts-expect-error protected method
            const response = mapper.getPopulated(mongo.child_id);

            expect(response).toBeInstanceOf(TestModelChildMongo);
            expect(String(response._id)).toBe(childId);
        });

        it('getIdFromPotentiallyPopulated - returns the child id', async () => {
            const { mongo, childId } = await findPopulatedLean();

            expect.assertions(1);

            expect(mapper.mongoToModel(mongo).child_id).toBe(childId);
        });
    });

    it('getIdFromPotentiallyPopulated - unset optional ref maps to undefined, not the string "undefined"', async () => {
        const doc = await repository.create({ label: 'no-child' });
        const mongo = (await repository.findById(doc._id))!;

        expect.assertions(1);

        expect(mapper.mongoToModel(mongo).child_id).toBeUndefined();
    });

    it('getIdFromPotentiallyPopulated - null ref returns undefined, not the string "null"', async () => {
        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.getIdFromPotentiallyPopulated(null);

        expect(response).toBeUndefined();
    });

    it('getModelValue - POST with value', async () => {
        const model = new TestModel();
        model.label = 'tester';
        const spy = vi.spyOn(mapper, 'getModelDefault');

        expect.assertions(2);

        const response = mapper.getModelValue(model, 'label');

        expect(response).toStrictEqual('tester');
        expect(spy).not.toHaveBeenCalled();
    });

    it('getModelValue - POST with undefined', async () => {
        const model = new TestModel();
        const spy = vi.spyOn(mapper, 'getModelDefault').mockReturnValue('mocked');

        expect.assertions(2);

        const response = mapper.getModelValue(model, 'label');

        expect(response).toStrictEqual('mocked');
        expect(spy).toHaveBeenCalledWith('label');
    });

    it('getModelValue - PATCH with value', async () => {
        const model = new TestModel();
        model.label = 'tester';
        const spy = vi.spyOn(mapper, 'getModelDefault');

        expect.assertions(2);

        const response = mapper.getModelValue(model, 'label', true);

        expect(response).toStrictEqual('tester');
        expect(spy).not.toHaveBeenCalled();
    });

    it('getModelValue - PATCH with undefined', async () => {
        const model = new TestModel();
        const spy = vi.spyOn(mapper, 'getModelDefault');

        expect.assertions(2);

        const response = mapper.getModelValue(model, 'label', true);

        expect(response).toBeUndefined();
        expect(spy).not.toHaveBeenCalled();
    });

    it('getModelValue - POST with undefined on a plain-object model resolves @Default', async () => {
        const model = { ...new TestModel(), child_id: 'abc' } as TestModel;

        expect.assertions(1);

        const response = mapper.getModelValue(model, 'label');

        expect(response).toStrictEqual('label');
    });

    it('getModelDefault', async () => {
        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.getModelDefault('label');

        expect(response).toStrictEqual('label');
    });

    it('getModelDefault - no default value', async () => {
        expect.assertions(1);

        // @ts-expect-error protected method
        const response = mapper.getModelDefault('child_id');

        expect(response).toBeUndefined();
    });

    it('getModelValue - POST with undefined resolves @Default of a property renamed with @Name', () => {
        class AliasedModel extends BaseModel {
            @Name('display_name')
            @Property(String)
            @Default('anonymous')
            displayName!: string;
        }

        class AliasedMapper extends MongoMapper<TestModelMongo, AliasedModel> {
            protected mongo = TestModelMongo;
            protected model = AliasedModel;
        }

        expect.assertions(1);

        const response = new AliasedMapper().getModelValue(new AliasedModel(), 'displayName');

        expect(response).toStrictEqual('anonymous');
    });

    it('getModelValue - POST with undefined resolves @Default declared on a parent model', () => {
        class LabelledModel extends BaseModel {
            @Property(String)
            @Default('parent')
            label!: string;
        }

        class ChildModel extends LabelledModel {
            @Property(String)
            other!: string;
        }

        class ChildMapper extends MongoMapper<TestModelMongo, ChildModel> {
            protected mongo = TestModelMongo;
            protected model = ChildModel;
        }

        expect.assertions(1);

        const response = new ChildMapper().getModelValue(new ChildModel(), 'label');

        expect(response).toStrictEqual('parent');
    });

    it('getModelValue - POST with undefined resolves @Default of an array property', () => {
        class TaggedModel extends BaseModel {
            @CollectionOf(String)
            @Default(['new'])
            tags!: string[];
        }

        class TaggedMapper extends MongoMapper<TestModelMongo, TaggedModel> {
            protected mongo = TestModelMongo;
            protected model = TaggedModel;
        }

        expect.assertions(1);

        const response = new TaggedMapper().getModelValue(new TaggedModel(), 'tags');

        expect(response).toStrictEqual(['new']);
    });

    it('getModelValue - POST with undefined resolves @Default of a Map property', () => {
        class LabelledModel extends BaseModel {
            @CollectionOf(String)
            @Default({ a: 'b' })
            labels!: Map<string, string>;
        }

        class LabelledMapper extends MongoMapper<TestModelMongo, LabelledModel> {
            protected mongo = TestModelMongo;
            protected model = LabelledModel;
        }

        expect.assertions(1);

        const response = new LabelledMapper().getModelValue(new LabelledModel(), 'labels');

        expect(response).toStrictEqual({ a: 'b' });
    });

    it('getModelValue - POST with undefined returns a fresh copy of an object @Default', () => {
        class SettingsModel extends BaseModel {
            @Property(Object)
            @Default({ theme: 'light' })
            settings!: Record<string, string>;
        }

        class SettingsMapper extends MongoMapper<TestModelMongo, SettingsModel> {
            protected mongo = TestModelMongo;
            protected model = SettingsModel;
        }

        const settingsMapper = new SettingsMapper();

        expect.assertions(1);

        const first = settingsMapper.getModelValue(new SettingsModel(), 'settings')!;
        first.owner = 'tenant-a';

        const second = settingsMapper.getModelValue(new SettingsModel(), 'settings');

        expect(second).toStrictEqual({ theme: 'light' });
    });

    it('getModelValue - POST with undefined resolves a factory @Default to its value', () => {
        class TaggedModel extends BaseModel {
            @CollectionOf(String)
            @Default(() => ['new'])
            tags!: string[];
        }

        class TaggedMapper extends MongoMapper<TestModelMongo, TaggedModel> {
            protected mongo = TestModelMongo;
            protected model = TaggedModel;
        }

        expect.assertions(1);

        const response = new TaggedMapper().getModelValue(new TaggedModel(), 'tags');

        expect(response).toStrictEqual(['new']);
    });

    it('getModelValue - POST with undefined resolves @Default of a nested model property', () => {
        class Address {
            @Property(String)
            city!: string;
        }

        class ProfileModel extends BaseModel {
            @Property(Address)
            @Default({ city: 'Prague' })
            address!: Address;
        }

        class ProfileMapper extends MongoMapper<TestModelMongo, ProfileModel> {
            protected mongo = TestModelMongo;
            protected model = ProfileModel;
        }

        expect.assertions(1);

        const response = new ProfileMapper().getModelValue(new ProfileModel(), 'address');

        expect(response).toStrictEqual({ city: 'Prague' });
    });

    it('getModelValue - POST with undefined resolves @Default of an array of nested models', () => {
        class Address {
            @Property(String)
            city!: string;
        }

        class ProfileModel extends BaseModel {
            @CollectionOf(Address)
            @Default([{ city: 'Prague' }])
            addresses!: Address[];
        }

        class ProfileMapper extends MongoMapper<TestModelMongo, ProfileModel> {
            protected mongo = TestModelMongo;
            protected model = ProfileModel;
        }

        expect.assertions(1);

        const response = new ProfileMapper().getModelValue(new ProfileModel(), 'addresses');

        expect(response).toStrictEqual([{ city: 'Prague' }]);
    });

    describe.each(['buildMongoPayload', 'buildMongoUpdatePayload'] as const)('%s', (build) => {
        it('drops base fields and operators that data without a type carries', () => {
            const data = JSON.parse(`{
                "id": "1", "_id": "2", "createdAt": "2023-12-09T21:08:36.576Z", "updatedAt": "2023-12-09T21:08:36.576Z",
                "$unset": { "label": 1 }, "label": "kept $value"
            }`);

            expect.assertions(2);

            const payload = mapper[build](data);

            expect(payload).toBeInstanceOf(TestModelMongo);
            expect(Object.entries(payload).filter(([, value]) => value !== undefined)).toStrictEqual([['label', 'kept $value']]);
        });
    });

    describe('mongoToModel', () => {
        it('maps all fields from a mongo document', async () => {
            const childId = '654bcd82bba81536a4ed4df3';
            const mongo = new TestModelMongo();
            mongo._id = '654bcd82bba81536a4ed4df4';
            mongo.createdAt = new Date('2023-12-09T21:08:36.576Z');
            mongo.updatedAt = new Date('2023-12-10T10:00:00.000Z');
            mongo.label = 'test-label';
            mongo.child_id = childId as unknown as TestModelMongo['child_id'];

            expect.assertions(5);

            const result = mapper.mongoToModel(mongo);

            expect(result).toBeInstanceOf(TestModel);
            expect(result.id).toBe('654bcd82bba81536a4ed4df4');
            expect(result.label).toBe('test-label');
            expect(result.child_id).toBe(childId);
            expect(result.createdAt).toStrictEqual(new Date('2023-12-09T21:08:36.576Z'));
        });
    });

    describe('mapMany', () => {
        it('maps an empty array', () => {
            expect.assertions(1);

            const result = mapper.mapMany([]);

            expect(result).toStrictEqual([]);
        });

        it('maps multiple documents', () => {
            const childId = '654bcd82bba81536a4ed4df3';

            const mongo1 = new TestModelMongo();
            mongo1._id = 'id1';
            mongo1.createdAt = new Date('2023-12-09T21:08:36.576Z');
            mongo1.updatedAt = new Date('2023-12-09T21:08:36.576Z');
            mongo1.label = 'first';
            mongo1.child_id = childId as unknown as TestModelMongo['child_id'];

            const mongo2 = new TestModelMongo();
            mongo2._id = 'id2';
            mongo2.createdAt = new Date('2023-12-09T21:08:36.576Z');
            mongo2.updatedAt = new Date('2023-12-09T21:08:36.576Z');
            mongo2.label = 'second';
            mongo2.child_id = childId as unknown as TestModelMongo['child_id'];

            expect.assertions(3);

            const result = mapper.mapMany([mongo1, mongo2]);

            expect(result).toHaveLength(2);
            expect(result[0].label).toBe('first');
            expect(result[1].label).toBe('second');
        });
    });

    describe('buildMongoCreate', () => {
        it('builds payload with domain fields', () => {
            const model = new TestModel();
            model.label = 'my-label';
            model.child_id = '654bcd82bba81536a4ed4df3';

            expect.assertions(2);

            const result = mapper.buildMongoCreate(model);

            expect(result.label).toBe('my-label');
            expect(result.child_id).toBe('654bcd82bba81536a4ed4df3');
        });

        it('applies default value for missing field', () => {
            const model = new TestModel();
            model.child_id = '654bcd82bba81536a4ed4df3';

            expect.assertions(1);

            const result = mapper.buildMongoCreate(model);

            expect(result.label).toBe('label');
        });

        it('does not include base fields', () => {
            const model = new TestModel();
            model.label = 'my-label';
            model.child_id = '654bcd82bba81536a4ed4df3';

            expect.assertions(4);

            const result = mapper.buildMongoCreate(model);

            expect(result['id']).toBeUndefined();
            expect(result['_id']).toBeUndefined();
            expect(result['createdAt']).toBeUndefined();
            expect(result['updatedAt']).toBeUndefined();
        });
    });

    describe('buildMongoUpdate', () => {
        it('builds patch payload with provided field', () => {
            const model = new TestModel();
            model.label = 'updated-label';

            expect.assertions(1);

            const result = mapper.buildMongoUpdate(model);

            expect(result.label).toBe('updated-label');
        });

        it('omits undefined field in patch mode', () => {
            const model = new TestModel();

            expect.assertions(1);

            const result = mapper.buildMongoUpdate(model);

            expect(result['label']).toBeUndefined();
        });

        it('keeps null so that it is stored', () => {
            const model = new TestModel();
            (model as { label: unknown }).label = null;

            expect.assertions(2);

            const result = mapper.buildMongoUpdate(model);

            expect(result).toHaveProperty('label');
            expect(result.label).toBeNull();
        });

        it('does not include base fields', () => {
            const model = new TestModel();
            model.label = 'test';

            expect.assertions(4);

            const result = mapper.buildMongoUpdate(model);

            expect(result['id']).toBeUndefined();
            expect(result['_id']).toBeUndefined();
            expect(result['createdAt']).toBeUndefined();
            expect(result['updatedAt']).toBeUndefined();
        });
    });
});
