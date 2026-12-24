import { describe, expect, it } from 'vitest';
import { MongoConfigSchema } from './ConfigSchema.js';

describe('MongoConfigSchema', () => {
    it.each([
        ['nothing', {}],
        ['only a url', { url: 'mongodb://localhost:27017/test' }],
        ['enabled without a url', { enabled: true }]
    ])('rejects %s', (_, config) => {
        expect(MongoConfigSchema.safeParse(config).success).toBe(false);
    });

    it.each([
        ['switched off', { enabled: false }],
        ['switched on with a url', { enabled: true, url: 'mongodb://localhost:27017/test' }]
    ])('accepts %s', (_, config) => {
        expect(MongoConfigSchema.parse(config)).toStrictEqual(config);
    });
});
