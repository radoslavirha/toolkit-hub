import type { AjvErrorObject } from '@tsed/ajv';
import { describe, expect, it } from 'vitest';
import { formatValidationError } from './ValidationErrorFormatter.js';

const createError = (error: Partial<AjvErrorObject>): AjvErrorObject => ({
    keyword: 'type',
    instancePath: '/name',
    schemaPath: '#/properties/name/type',
    params: { type: 'string' },
    message: 'must be string',
    modelName: 'Item',
    ...error
});

describe('formatValidationError', () => {
    it('returns the path and the rule without the rejected value', () => {
        expect(formatValidationError(createError({ data: 'rejected' }))).toBe('Item.name must be string');
    });

    it('returns the path of an item in a collection', () => {
        const error = createError({ instancePath: '/0/name', collectionName: 'Array', data: 'rejected' });

        expect(formatValidationError(error)).toBe('Item[0].name must be string');
    });

    it('keeps a message that quotes a value by itself', () => {
        const error = createError({ message: 'must be short. Given value: long', data: 'rejected' });

        expect(formatValidationError(error)).toBe('Item.name must be short. Given value: long');
    });

    it('removes the rejected value from the error and keeps the rest', () => {
        const error = createError({ data: 'rejected' });
        formatValidationError(error);

        expect(error).not.toHaveProperty('data');
        expect(error).toMatchObject({ keyword: 'type', dataPath: '.name', params: { type: 'string' }, message: 'must be string' });
    });

    it('removes the rejected value of a discriminator', () => {
        const error = createError({ keyword: 'discriminator', params: { error: 'mapping', tag: 'type', tagValue: 'rejected' } });
        formatValidationError(error);

        expect(error.params).toStrictEqual({ error: 'mapping', tag: 'type' });
    });

    it('removes the rejected value from the errors behind a custom message', () => {
        const inner = createError({ data: 'rejected' });
        const error = createError({ keyword: 'errorMessage', params: { errors: [inner] }, message: 'Name is wrong' });

        expect(formatValidationError(error)).toBe('Item.name Name is wrong');
        expect(JSON.stringify(error)).not.toContain('rejected');
    });

    it('formats an error of a custom keyword that has no params', () => {
        const error: Partial<AjvErrorObject> = createError({ message: 'must be even', data: 3 });
        delete error.params;

        expect(formatValidationError(error as AjvErrorObject)).toBe('Item.name must be even');
        expect(error).not.toHaveProperty('data');
    });
});
