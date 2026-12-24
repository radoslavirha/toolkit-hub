import SuperTest from 'supertest';
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest';
import { BaseServer } from './BaseServer.js';
import { Platform } from './Platform.js';
import { TestErrorController } from './test/TestErrorController.js';
import { silenceLogs } from './test/silenceLogs.js';

// Not PlatformTest: it sets Ts.ED's `env` itself, and these tests are about the answer not depending on it.
const start = (errorDetails?: boolean): ReturnType<typeof Platform.bootstrap> =>
    Platform.bootstrap({
        rootModule: BaseServer,
        api: { service: 'test', version: '0.0.1' },
        mount: { '/': [TestErrorController] },
        ...(errorDetails === undefined ? {} : { errorDetails })
    });

// `InternalServerError` is sent as `application/json`, as Ts.ED does, and SuperTest cannot parse it.
const getText = (agent: ReturnType<typeof SuperTest>, path: string): SuperTest.Test =>
    agent.get(path).buffer(true).parse((response, done) => {
        let text = '';
        response.on('data', (chunk) => (text += String(chunk)));
        response.on('end', () => done(null, text));
    });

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

            const unexpected = await getText(agent, '/errors/unexpected');
            expect(unexpected.status).toBe(500);
            expect(unexpected.body).toBe('InternalServerError');

            const database = await getText(agent, '/errors/database');
            expect(database.status).toBe(500);
            expect(database.body).toBe('InternalServerError');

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

    it('keeps the status an unexpected error carries', async () => {
        const response = await getText(await request(), '/errors/with-status');

        expect(response.status).toBe(409);
        expect(response.body).toBe('InternalServerError');
    });

    it('sends the headers of an HTTP exception', async () => {
        const response = await (await request()).get('/errors/http');

        expect(response.headers['x-reason']).toBe('missing');
    });

    it.each([false, true])('logs name, message and stack of an unexpected error when errorDetails is %s', async (errorDetails) => {
        await getText(await request(errorDetails), '/errors/unexpected');

        expect(requestLog()).toMatchObject({
            error_name: 'Error',
            error_message: 'broken inside',
            error_stack: expect.stringContaining('TestErrorController')
        });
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
