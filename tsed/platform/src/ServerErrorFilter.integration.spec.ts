import { getSpec, SpecTypes } from '@tsed/schema';
import SuperTest from 'supertest';
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest';
import { BaseServer } from './BaseServer.js';
import { Platform } from './Platform.js';
import { TestDataController } from './test/TestDataController.js';
import { TestErrorController } from './test/TestErrorController.js';
import { silenceLogs } from './test/silenceLogs.js';

// Not PlatformTest: it sets Ts.ED's `env` itself, and these tests are about the answer not depending on it.
const start = (errorDetails?: boolean): ReturnType<typeof Platform.bootstrap> =>
    Platform.bootstrap({
        rootModule: BaseServer,
        api: { service: 'test', version: '0.0.1' },
        mount: { '/': [TestErrorController, TestDataController] },
        ...(errorDetails === undefined ? {} : { errorDetails })
    });

const INTERNAL_SERVER_ERROR = { name: 'INTERNAL_SERVER_ERROR', message: 'Internal Server Error', status: 500, errors: [] };

describe('ServerErrorFilter', () => {
    let platform: Awaited<ReturnType<typeof Platform.bootstrap>>;
    let stderr: MockInstance;

    const request = async (errorDetails?: boolean): Promise<ReturnType<typeof SuperTest>> => {
        platform = await start(errorDetails);
        await platform.listen(false);
        return SuperTest(platform.callback());
    };

    const requestLog = (): Record<string, string> =>
        stderr.mock.calls.map(([line]) => JSON.parse(String(line)) as Record<string, string>).find((line) => line.scope === 'HTTP_REQUEST')!;

    beforeEach(() => {
        stderr = silenceLogs().stderr;
    });

    afterEach(async () => {
        await platform.stop();
        vi.unstubAllEnvs();
        vi.restoreAllMocks();
    });

    describe.each([undefined, 'production', 'localhost', 'development', 'test'])('with NODE_ENV %s', (nodeEnv) => {
        beforeEach(() => {
            vi.stubEnv('NODE_ENV', nodeEnv);
        });

        it.each([undefined, false])('answers without details when errorDetails is %s', async (errorDetails) => {
            const agent = await request(errorDetails);

            const unexpected = await agent.get('/errors/unexpected');
            expect(unexpected.status).toBe(500);
            expect(unexpected.body).toStrictEqual(INTERNAL_SERVER_ERROR);

            const database = await agent.get('/errors/database');
            expect(database.status).toBe(500);
            expect(database.body).toStrictEqual(INTERNAL_SERVER_ERROR);

            const http = await agent.get('/errors/http');
            expect(http.status).toBe(404);
            expect(http.body).toStrictEqual({ name: 'NOT_FOUND', message: 'x', status: 404, errors: [] });
        });

        it('answers with message and stack when errorDetails is true', async () => {
            const agent = await request(true);

            const unexpected = await agent.get('/errors/unexpected');
            expect(unexpected.status).toBe(500);
            expect(unexpected.body).toStrictEqual({
                name: 'Error',
                message: 'broken inside',
                status: 500,
                errors: [],
                stack: expect.stringContaining('TestErrorController')
            });

            const database = await agent.get('/errors/database');
            expect(database.status).toBe(500);
            expect(database.body).toMatchObject({ message: 'broken inside', status: 500, stack: expect.stringContaining('TestErrorController') });

            const http = await agent.get('/errors/http');
            expect(http.status).toBe(404);
            expect(http.body).toMatchObject({ name: 'NOT_FOUND', message: 'x', status: 404, stack: expect.stringContaining('TestErrorController') });
        });
    });

    describe('for an unexpected error', () => {
        const CONFLICT = { name: 'CONFLICT', message: 'Conflict', status: 409, errors: [] };
        const BAD_REQUEST = { name: 'BAD_REQUEST', message: 'Bad Request', status: 400, errors: [] };

        it.each([
            ['of http-errors', '/errors/http-errors/409', CONFLICT],
            ['of http-errors with a status that is no error', '/errors/http-errors/200', INTERNAL_SERVER_ERROR],
            ['of http-errors with a status that HTTP does not know', '/errors/http-errors/499', INTERNAL_SERVER_ERROR],
            ['of anything else with a status', '/errors/with-status/409', INTERNAL_SERVER_ERROR],
            ['of an HTTP client with the status of an upstream', '/errors/upstream', INTERNAL_SERVER_ERROR],
            ['about a path that cannot be decoded', '/errors/with-status/%E0%A4%A', BAD_REQUEST],
            ['with data', '/errors/with-data', INTERNAL_SERVER_ERROR],
            ['that is a string', '/errors/text', INTERNAL_SERVER_ERROR],
            ['that is an object', '/errors/object', INTERNAL_SERVER_ERROR]
        ])('answers name and message of the status for one %s', async (_, path, answer) => {
            const response = await (await request()).get(path);

            expect(response.status).toBe(answer.status);
            expect(response.body).toStrictEqual(answer);
        });

        it.each([
            ['a string', '/errors/text', { name: 'INTERNAL_SERVER_ERROR', message: 'broken inside' }],
            ['an object', '/errors/object', { name: 'INTERNAL_SERVER_ERROR', message: 'Internal Server Error' }]
        ])('answers what is known about %s when errorDetails is true', async (_, path, answer) => {
            const response = await (await request(true)).get(path);

            expect(response.status).toBe(500);
            expect(response.body).toStrictEqual({ ...answer, status: 500, errors: [] });
        });

        it.each([
            ['a status that is no error', '/errors/http-errors/200'],
            ['a status that is not meant for the client', '/errors/with-status/409']
        ])('never answers with %s when errorDetails is true', async (_, path) => {
            const response = await (await request(true)).get(path);

            expect(response.status).toBe(500);
            expect(response.body).toMatchObject({ message: 'broken inside', status: 500 });
        });
    });

    describe('for a body that cannot be read', () => {
        const NOT_JSON = { name: 'BAD_REQUEST', message: 'The request body is not a valid JSON object or array.', status: 400, errors: [] };
        const UNSUPPORTED = { name: 'UNSUPPORTED_MEDIA_TYPE', message: 'Unsupported Media Type', status: 415, errors: [] };

        it.each([
            ['broken JSON', '{"color": rejected}', {}, NOT_JSON],
            ['JSON null', 'null', {}, NOT_JSON],
            ['a JSON string', '"rejected"', {}, NOT_JSON],
            [
                'too much JSON',
                JSON.stringify({ color: 'rejected'.repeat(20_000) }),
                {},
                { name: 'PAYLOAD_TOO_LARGE', message: 'Payload Too Large', status: 413, errors: [] }
            ],
            ['an unknown charset', '{}', { 'content-type': 'application/json; charset=rejected' }, UNSUPPORTED],
            ['an unknown encoding', '{}', { 'content-encoding': 'rejected' }, UNSUPPORTED]
        ])('answers without a part of it for %s', async (_, body, headers, answer) => {
            const response = await (await request()).post('/errors/body').type('application/json').set(headers).send(body);

            expect(response.status).toBe(answer.status);
            expect(response.body).toStrictEqual(answer);
        });

        it('answers with the message of the parser when errorDetails is true', async () => {
            const response = await (await request(true)).post('/errors/body').type('application/json').send('{"color": rejected}');

            expect(response.status).toBe(400);
            expect(response.body).toMatchObject({ name: 'SyntaxError', message: expect.stringContaining('JSON'), stack: expect.any(String) });
        });
    });

    describe('for an HTTP exception with data', () => {
        const DOCUMENT = { content: 'text', revision: 'v2' };

        it.each([
            ['an instance of the model', '/data/instance', DOCUMENT],
            ['a plain object', '/data/literal', DOCUMENT],
            ['a property of the parent class', '/data/inherited', DOCUMENT],
            ['a collection', '/data/list', [DOCUMENT]],
            ['a model with groups that the route does not return', '/data/groups', { content: 'text' }],
            ['a property without a decorator', '/data/undeclared', { count: 0 }]
        ])('answers with the data of %s', async (_, path, data) => {
            const response = await (await request()).get(path);

            expect(response.status).toBe(409);
            expect(response.body).toStrictEqual({ name: 'CONFLICT', message: 'changed', status: 409, errors: [], data });
        });

        it.each([
            ['the exception has none', '/data/empty'],
            ['only the inner error has some', '/data/origin']
        ])('answers without data when %s', async (_, path) => {
            const response = await (await request()).get(path);

            expect(response.body).toStrictEqual({ name: 'CONFLICT', message: expect.stringContaining('changed'), status: 409, errors: [] });
        });

        it('answers with data and stack when errorDetails is true', async () => {
            const response = await (await request(true)).get('/data/instance');

            expect(response.body).toStrictEqual({
                name: 'CONFLICT',
                message: 'changed',
                status: 409,
                errors: [],
                data: DOCUMENT,
                stack: expect.stringContaining('TestDataController')
            });
        });

        it('has the same fields in OpenAPI', () => {
            const { components, paths } = getSpec(TestDataController, { specType: SpecTypes.OPENAPI }) as unknown as {
                components: { schemas: Record<string, { properties: Record<string, object> }> };
                paths: Record<string, { get: { responses: Record<string, { content: Record<string, object> }> } }>;
            };

            expect(paths['/data/instance'].get.responses['409'].content['application/json']).toStrictEqual({
                schema: { $ref: '#/components/schemas/TestDocumentConflict' }
            });
            expect(components.schemas.TestDocumentConflict.properties.data).toStrictEqual({ $ref: '#/components/schemas/TestDocument' });
            expect(Object.keys(components.schemas.TestDocument.properties)).toStrictEqual(Object.keys(DOCUMENT));
        });
    });

    it.each([false, true])('answers with the name of the exception, not of its inner error, when errorDetails is %s', async (errorDetails) => {
        const response = await (await request(errorDetails)).get('/data/origin');

        expect(response.status).toBe(409);
        expect(response.body).toMatchObject({ name: 'CONFLICT', status: 409 });
    });

    describe.each([false, true])('for an HTTP exception with an inner error that has a list of errors, with errorDetails %s', (errorDetails) => {
        it.each([
            ['no errors when the exception has none', '/errors/inner-list', []],
            ['the errors of the exception only', '/errors/own-list', [{ message: 'first' }, { message: 'second' }]]
        ])('answers with %s', async (_, path, errors) => {
            const response = await (await request(errorDetails)).get(path);

            expect(response.status).toBe(502);
            expect(response.body).toMatchObject({ name: 'BAD_GATEWAY', status: 502 });
            expect(response.body.errors).toStrictEqual(errors);
            expect(response.text).not.toContain('hidden');
        });
    });

    it.each([
        ['a value of the wrong type', { count: 'rejected' }, 'AJV_VALIDATION_ERROR', { requestPath: 'body', dataPath: '.count', keyword: 'type' }],
        ['a missing body', undefined, 'REQUIRED_VALIDATION_ERROR', { requestPath: 'body', keyword: 'required' }]
    ])('names the kind of validation that failed and lists the failures for %s', async (_, body, name, failure) => {
        const response = await (await request()).post('/errors/body').send(body);

        expect(response.status).toBe(400);
        expect(response.body).toMatchObject({ name, status: 400, errors: [failure] });
    });

    it('sends the headers of an HTTP exception', async () => {
        const response = await (await request()).get('/errors/http');

        expect(response.headers['x-reason']).toBe('missing');
    });

    it.each([false, true])('sends no header of an inner error when errorDetails is %s', async (errorDetails) => {
        const response = await (await request(errorDetails)).get('/errors/inner-headers');

        expect(response.status).toBe(502);
        expect(response.headers['x-reason']).toBe('own');
        expect(response.headers).not.toHaveProperty('x-upstream');
    });

    it.each([false, true])('sends the headers of an error of http-errors when errorDetails is %s', async (errorDetails) => {
        const response = await (await request(errorDetails)).get('/errors/range');

        expect(response.status).toBe(416);
        expect(response.headers['content-range']).toBe('bytes */10');
    });

    it.each([false, true])('sends no header of any other unexpected error when errorDetails is %s', async (errorDetails) => {
        const response = await (await request(errorDetails)).get('/errors/upstream');

        expect(response.status).toBe(500);
        expect(response.headers).not.toHaveProperty('set-cookie');
        expect(response.headers).not.toHaveProperty('x-upstream');
    });

    it.each([false, true])('logs name, message and stack of an unexpected error when errorDetails is %s', async (errorDetails) => {
        await (await request(errorDetails)).get('/errors/unexpected');

        expect(requestLog()).toMatchObject({
            error_name: 'Error',
            error_message: 'broken inside',
            error_stack: expect.stringContaining('TestErrorController')
        });
    });

    it('logs a thrown string', async () => {
        await (await request()).get('/errors/text');

        expect(requestLog()).toMatchObject({ error_message: 'broken inside' });
    });

    describe.each([false, true])('for a body that fails validation, with errorDetails %s', (errorDetails) => {
        it.each([
            ['a field', { count: 'rejected' }, 'count', 'must be number'],
            ['an array item', { items: [1, 'rejected'] }, 'items', 'must be number'],
            ['an enum', { color: 'rejected' }, 'color', 'must be equal to one of the allowed values'],
            ['a discriminator', { shape: { kind: 'rejected' } }, 'shape', 'value of tag "kind" must be in oneOf']
        ])('names path and rule of %s and leaves out the value', async (_, body, path, rule) => {
            const response = await (await request(errorDetails)).post('/errors/body').send(body);
            const { response: logged, error_message, error_stack } = requestLog();

            expect(response.status).toBe(400);
            for (const text of [response.text, logged, error_message]) {
                expect(text).toContain(path);
                expect(text).toContain(rule.replaceAll('"', text === error_message ? '"' : '\\"'));
            }
            for (const text of [response.text, logged, error_message, error_stack]) {
                expect(text).not.toContain('rejected');
            }
        });
    });
});
