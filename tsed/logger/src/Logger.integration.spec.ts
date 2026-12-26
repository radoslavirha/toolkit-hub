import { beforeEach, afterEach, describe, expect, it, vi, MockInstance } from 'vitest';
import { PlatformApplication } from '@tsed/platform-http';
import { PlatformTest } from '@tsed/platform-http/testing';
import SuperTest from 'supertest';

import { TestLoggerProvider } from './test/TestLoggerProvider.js';
import { TestServer } from './test/TestServer.js';

// ---------------------------------------------------------------------------
// Helper — parse captured stdout / stderr writes into JSON log objects.
// Non-JSON writes (Ts.ED internal output) are silently discarded.
//
// Note: Winston's Console transport calls `console._stdout.write()` / `console._stderr.write()` directly.
// In Vitest's worker thread `console._stdout !== process.stdout`, so spies must
// target `console._stdout` / `console._stderr` to intercept Winston output.
// ---------------------------------------------------------------------------

const consoleLike = console as unknown as { _stdout: NodeJS.WriteStream; _stderr: NodeJS.WriteStream };

const parseLogs = (spy: { mock: { calls: unknown[][] } }): unknown[] =>
    spy.mock.calls
        .flatMap(([chunk]) => {
            try {
                return [JSON.parse(String(chunk))];
            } catch {
                return [];
            }
        });



// ---------------------------------------------------------------------------
// Integration tests
// ---------------------------------------------------------------------------

/**
 * Logger integration tests.
 *
 * Every test bootstraps a real Ts.ED server (TestServer) and makes HTTP calls
 * via SuperTest. The Logger's `$onResponse` is exercised through the actual
 * Ts.ED request lifecycle — it is never called directly in these tests.
 *
 * Log output is captured by spying on `console._stdout` / `console._stderr`
 * (the streams Winston writes to directly) immediately before each HTTP call.
 * Winston's Console transport operates synchronously, so all entries are present
 * by the time the SuperTest `await` resolves.
 *
 * `$onResponse` is never called directly in these tests — Ts.ED automatically
 * invokes it on the registered TestLoggerProvider singleton after each HTTP response.
 *
 * The `@Injectable({token: Logger, scope: ProviderScope.SINGLETON})` override itself lives in
 * `./test/TestLoggerProvider.ts` — the only place in this suite that references it directly.
 * Its options are set via the static `configure()` method in each inner `beforeEach` BEFORE
 * bootstrapping the platform, so there is no shared mutable state that could leak between
 * test suites.
 */
describe('Logger (integration)', () => {
    describe('with all request logging options enabled', () => {
        let request: SuperTest.Agent;
        let stdoutSpy: MockInstance;
        let stderrSpy: MockInstance;

        beforeEach(async () => {
            stdoutSpy = vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
            stderrSpy = vi.spyOn(consoleLike._stderr, 'write').mockImplementation(() => true);
            TestLoggerProvider.configure({
                enabled: true,
                requests: {
                    enabled: true,
                    headers: { enabled: true },
                    query: { enabled: true },
                    request: { enabled: true },
                    response: { enabled: true },
                    stack: true
                }
            });
            await PlatformTest.bootstrap(TestServer)();
            request = SuperTest(PlatformTest.callback());
            stdoutSpy.mockClear();
            stderrSpy.mockClear();
        });

        afterEach(async () => {
            vi.restoreAllMocks();
            await PlatformTest.reset();
        });

        it('logs a completed request at INFO level on a 2xx response', async () => {
            await request.get('/test/success');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => {
                return (l as Record<string, unknown>)?.['message'] === 'Request completed'
                    && (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST';
            }) as Record<string, unknown> | undefined;

            expect(entry).toBeDefined();
            expect(entry?.['level']).toBe('info');
        });

        it('emits one Request completed log per successful request', async () => {
            await request.get('/test/success');

            const logs = parseLogs(stdoutSpy);
            const completed = logs.filter((l: unknown) => {
                return (l as Record<string, unknown>)?.['message'] === 'Request completed'
                    && (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST';
            });

            expect(completed).toHaveLength(1);
        });

        it('includes method, url, status, and duration in the completed log', async () => {
            await request.get('/test/success');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            expect(entry).toMatchObject({
                method: 'GET',
                url: '/test/success',
                status: 200
            });
            expect(typeof entry['duration']).toBe('number');
            expect(Number(entry['duration'])).toBeGreaterThanOrEqual(0);
        });

        it('includes stringified headers, query, request, and response in the completed log', async () => {
            await request.get('/test/success').query({ page: '1' }).set('x-request-source', 'integration');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            expect(typeof entry['headers']).toBe('string');
            expect(typeof entry['query']).toBe('string');
            expect(typeof entry['response']).toBe('string');

            expect(JSON.parse(String(entry['headers']))).toMatchObject({ 'x-request-source': 'integration' });
            expect(JSON.parse(String(entry['query']))).toMatchObject({ page: '1' });
            expect(JSON.parse(String(entry['response']))).toMatchObject({ ok: true });
        });

        // This suite configures `headers: { enabled: true }` and no `redactPaths` at all —
        // the shape almost every service ships. Credential headers must still not reach the log.
        it('redacts credential-bearing headers when no redactPaths are configured', async () => {
            await request
                .get('/test/success')
                .set('authorization', 'Bearer supersecrettokenvalue123')
                .set('cookie', 'session=abc')
                .set('x-api-key', 'k-123')
                .set('x-request-source', 'integration');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;
            const headers = JSON.parse(String(entry['headers'])) as Record<string, unknown>;

            expect(headers['authorization']).toBe('***');
            expect(headers['cookie']).toBe('***');
            expect(headers['x-api-key']).toBe('***');
            expect(headers['x-request-source']).toBe('integration');
        });

        it('redacts credential-bearing headers on a failed request too', async () => {
            await request.get('/test/error').set('authorization', 'Bearer supersecrettokenvalue123');

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;

            expect(entry['level']).toBe('error');
            expect(JSON.parse(String(entry['headers']))['authorization']).toBe('***');
            expect(String(entry['headers'])).not.toContain('supersecrettokenvalue123');
        });

        it('logs parsed POST payload and response body for JSON requests', async () => {
            const payload: Record<string, unknown> = {
                user: { id: 'u-1' },
                enabled: true
            };
            const response = await request
                .post('/test/echo')
                .query({ source: 'post' })
                .set('x-api-key', 'token')
                .send(payload);

            expect(response.status).toBe(200);
            expect(response.body).toMatchObject({
                ok: true,
                method: 'POST',
                body: payload
            });

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            expect(JSON.parse(String(entry['query']))).toMatchObject({ source: 'post' });
            expect(JSON.parse(String(entry['request']))).toMatchObject(payload);
            expect(JSON.parse(String(entry['response']))).toMatchObject({
                ok: true,
                method: 'POST',
                body: payload
            });
        });

        it('logs parsed PATCH payload and response body for JSON requests', async () => {
            const payload: Record<string, unknown> = {
                status: 'active'
            };
            const response = await request
                .patch('/test/echo')
                .query({ source: 'patch' })
                .send(payload);

            expect(response.status).toBe(200);
            expect(response.body).toMatchObject({
                ok: true,
                method: 'PATCH',
                body: payload
            });

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            expect(JSON.parse(String(entry['query']))).toMatchObject({ source: 'patch' });
            expect(JSON.parse(String(entry['request']))).toMatchObject(payload);
            expect(JSON.parse(String(entry['response']))).toMatchObject({
                ok: true,
                method: 'PATCH',
                body: payload
            });
        });

        it('logs a failed request at ERROR level on a 5xx response', async () => {
            await request.get('/test/error');

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => {
                return (l as Record<string, unknown>)?.['message'] === 'Request failed'
                    && (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST';
            }) as Record<string, unknown> | undefined;

            expect(entry).toBeDefined();
            expect(entry?.['level']).toBe('error');
        });

        it('includes error_name, error_message, and error_stack in the failed request log', async () => {
            await request.get('/test/error');

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;
            const errorStack = entry['error_stack'];

            expect(entry).toMatchObject({
                error_name: 'Error',
                error_message: 'Something went wrong'
            });
            expect(typeof errorStack).toBe('string');
            expect(String(errorStack).startsWith('Error: Something went wrong')).toBe(true);
        });

        it('uses error.code as error_name when error.name is undefined', async () => {
            await request.get('/test/code-error');

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;

            expect(entry['error_name']).toBe('ENOENT');
        });

        it('logs the error body the client receives as response on a failed request', async () => {
            const res = await request.get('/test/error');

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;

            expect(res.body).toMatchObject({ name: 'Error', message: 'Something went wrong', status: 500 });
            expect(entry['response']).toBe(JSON.stringify(res.body));
        });

        it('logs a 4xx response without error fields when $ctx.error is null', async () => {
            const res = await request.get('/test/handled-error');
            expect(res.status).toBe(400);

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;

            expect(entry).toBeDefined();
            expect(entry).not.toHaveProperty('error_name');
            expect(entry).not.toHaveProperty('error_message');
        });

        it('logs [[ BINARY ]] as response when Content-Type is application/octet-stream', async () => {
            await request.get('/test/binary');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            expect(entry).toMatchObject({
                response: '[[ BINARY ]]'
            });
        });

        it('logs stringified response when Content-Type is application/json', async () => {
            await request.get('/test/success');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;
            const responseBody = entry['response'];

            expect(typeof responseBody).toBe('string');
            expect(JSON.parse(String(responseBody))).toMatchObject({ ok: true });
        });

        it('logs the request without rejecting when the includes query parameter is an object', async () => {
            PlatformTest.get<PlatformApplication>(PlatformApplication).getApp().set('query parser', 'extended');
            const rejections: unknown[] = [];
            const onRejection = (reason: unknown): void => {
                rejections.push(reason);
            };
            process.on('unhandledRejection', onRejection);

            await request.get('/test/success?includes[a]=b');
            await new Promise((resolve) => setTimeout(resolve, 50));
            process.off('unhandledRejection', onRejection);

            const logs = parseLogs(stdoutSpy).concat(parseLogs(stderrSpy));
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST');

            expect(rejections).toEqual([]);
            expect(entry).toBeDefined();
        });

        it('logs a request whose response cannot be serialised without rejecting', async () => {
            const rejections: unknown[] = [];
            const onRejection = (reason: unknown): void => {
                rejections.push(reason);
            };
            process.on('unhandledRejection', onRejection);

            const response = await request.get('/test/circular');
            await new Promise((resolve) => setTimeout(resolve, 50));
            process.off('unhandledRejection', onRejection);

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST') as Record<string, unknown> | undefined;

            expect(response.status).toBe(500);
            expect(rejections).toEqual([]);
            expect(entry).toMatchObject({ message: 'Request failed', status: 500, url: '/test/circular' });
        });

        it('logs a request the client aborted as aborted, without a status or a response', async () => {
            await expect(request.get('/test/slow').timeout(100)).rejects.toThrow('Timeout');
            await new Promise((resolve) => setTimeout(resolve, 400));

            const logs = parseLogs(stdoutSpy).concat(parseLogs(stderrSpy));
            const entries = logs.filter((l: unknown) => (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST') as Record<string, unknown>[];

            expect(entries).toHaveLength(1);
            expect(entries[0]).toMatchObject({ level: 'warn', message: 'Request aborted', url: '/test/slow' });
            expect(entries[0]).not.toHaveProperty('status');
            expect(entries[0]).not.toHaveProperty('response');
        });

        it('logs the time the request took as duration', async () => {
            await request.get('/test/slow');

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST') as Record<string, unknown>;

            expect(entry['url']).toBe('/test/slow');
            expect(Number(entry['duration'])).toBeGreaterThanOrEqual(250);
        });
    });

    describe('with per-source redaction selectors', () => {
        let request: SuperTest.Agent;
        let stdoutSpy: MockInstance;
        let stderrSpy: MockInstance;

        beforeEach(async () => {
            stdoutSpy = vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
            stderrSpy = vi.spyOn(consoleLike._stderr, 'write').mockImplementation(() => true);
            TestLoggerProvider.configure({
                enabled: true,
                requests: {
                    enabled: true,
                    headers: { enabled: true, redactPaths: ['authorization'] },
                    query: { enabled: true, redactPaths: ['token'] },
                    request: { enabled: true, redactPaths: ['user.id', 'status'] },
                    response: { enabled: true, redactPaths: ['body.user.id', 'body.status'] },
                    stack: true
                }
            });
            await PlatformTest.bootstrap(TestServer)();
            request = SuperTest(PlatformTest.callback());
            stdoutSpy.mockClear();
            stderrSpy.mockClear();
        });

        afterEach(async () => {
            vi.restoreAllMocks();
            await PlatformTest.reset();
        });

        it('redacts only selectors configured for each source', async () => {
            const payload: Record<string, unknown> = {
                user: { id: 'u-1' },
                status: 'active',
                enabled: true
            };

            const response = await request
                .post('/test/echo')
                .query({ token: 'sensitive', page: '1' })
                .set('authorization', 'Bearer secret')
                .set('x-api-key', 'visible')
                .send(payload);

            expect(response.status).toBe(200);

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            const headers = JSON.parse(String(entry['headers'])) as Record<string, unknown>;
            const query = JSON.parse(String(entry['query'])) as Record<string, unknown>;
            const requestBody = JSON.parse(String(entry['request'])) as Record<string, unknown>;
            const responseBody = JSON.parse(String(entry['response'])) as Record<string, unknown>;

            expect(headers['authorization']).toBe('***');
            expect(headers['x-api-key']).toBe('visible');

            expect(query['token']).toBe('***');
            expect(query['page']).toBe('1');

            const requestUser = requestBody['user'] as Record<string, unknown>;
            expect(requestUser['id']).toBe('***');
            expect(requestBody['status']).toBe('***');
            expect(requestBody['enabled']).toBe(true);

            const responsePayload = responseBody['body'] as Record<string, unknown>;
            const responseUser = responsePayload['user'] as Record<string, unknown>;
            expect(responseUser['id']).toBe('***');
            expect(responsePayload['status']).toBe('***');
            expect(responsePayload['enabled']).toBe(true);
        });

        it('does not leak a redacted query value through the 404 of an unknown route', async () => {
            const response = await request
                .get('/test/unknown')
                .query({ token: 's3cret-token' });

            expect(response.status).toBe(404);

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;

            expect(JSON.parse(String(entry['query']))).toEqual({ token: '***' });
            expect(JSON.stringify(entry)).not.toContain('s3cret-token');
        });
    });

    describe('with request logging disabled', () => {
        let request: SuperTest.Agent;
        let stdoutSpy: MockInstance;
        let stderrSpy: MockInstance;

        beforeEach(async () => {
            stdoutSpy = vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
            stderrSpy = vi.spyOn(consoleLike._stderr, 'write').mockImplementation(() => true);
            TestLoggerProvider.configure({ requests: { enabled: false } });
            await PlatformTest.bootstrap(TestServer)();
            request = SuperTest(PlatformTest.callback());
            stdoutSpy.mockClear();
            stderrSpy.mockClear();
        });

        afterEach(async () => {
            vi.restoreAllMocks();
            await PlatformTest.reset();
        });

        it('does not emit any HTTP_REQUEST log when requests.enabled is false', async () => {
            await request.get('/test/success');
            await request.get('/test/error');

            const all = [...parseLogs(stdoutSpy), ...parseLogs(stderrSpy)];
            const httpLogs = all.filter((l: unknown) => (l as Record<string, unknown>)?.['scope'] === 'HTTP_REQUEST');

            expect(httpLogs).toHaveLength(0);
        });
    });

    describe('with all sub-options disabled', () => {
        let request: SuperTest.Agent;
        let stdoutSpy: MockInstance;
        let stderrSpy: MockInstance;

        beforeEach(async () => {
            stdoutSpy = vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
            stderrSpy = vi.spyOn(consoleLike._stderr, 'write').mockImplementation(() => true);
            TestLoggerProvider.configure({
                requests: {
                    enabled: true,
                    headers: { enabled: false },
                    query: { enabled: false },
                    request: { enabled: false },
                    response: { enabled: false },
                    stack: false
                }
            });
            await PlatformTest.bootstrap(TestServer)();
            request = SuperTest(PlatformTest.callback());
            stdoutSpy.mockClear();
            stderrSpy.mockClear();
        });

        afterEach(async () => {
            vi.restoreAllMocks();
            await PlatformTest.reset();
        });

        it('omits headers, query, request, and response from the completed log', async () => {
            await request.get('/test/success').query({ page: '1' });

            const logs = parseLogs(stdoutSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request completed') as Record<string, unknown>;

            expect(entry).toBeDefined();
            expect(entry).not.toHaveProperty('headers');
            expect(entry).not.toHaveProperty('query');
            expect(entry).not.toHaveProperty('request');
            expect(entry).not.toHaveProperty('response');
        });

        it('omits error_stack from the failed request log', async () => {
            await request.get('/test/error');

            const logs = parseLogs(stderrSpy);
            const entry = logs.find((l: unknown) => (l as Record<string, unknown>)?.['message'] === 'Request failed') as Record<string, unknown>;

            expect(entry).toBeDefined();
            expect(entry).not.toHaveProperty('error_stack');
        });
    });
});

