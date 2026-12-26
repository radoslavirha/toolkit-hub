import { describe, beforeEach, afterEach, expect, it, vi } from 'vitest';
import { Logger as BaseLogger, LogLevel } from '@radoslavirha/logger';
import { DITest, inject, runInContext } from '@tsed/di';
import type { PlatformContext } from '@tsed/platform-http';
import { PlatformTest } from '@tsed/platform-http/testing';
import { Ignore, Name, Property } from '@tsed/schema';

import { LoggerOptionsSchema } from './RequestLogOptions.schema.js';
import type { LoggerOptions, LoggerOptionsInput } from './RequestLogOptions.schema.js';
import { Logger } from './Logger.js';
import { TestDependentLogger, TestLoggerDependency } from './test/TestDependentLogger.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Parses raw LoggerOptions input into the fully-defaulted constructor shape. */
const getOptions = (opts: LoggerOptionsInput = {}): LoggerOptions => LoggerOptionsSchema.parse(opts);

/**
 * tsed-logger wraps @radoslavirha/logger for Ts.ED DI injection.
 *
 * Core log-output behaviour is already tested exhaustively in @radoslavirha/logger.
 * Here we only verify the DI-specific concerns:
 *   - Logger is a subclass of BaseLogger
 *   - Logger consumes parsed LoggerOptions
 *   - child() returns a Logger instance (not just BaseLogger)
 *   - The @Injectable({token: Logger, scope: ProviderScope.SINGLETON}) pattern is the intended API-side setup
 */
const consoleLike = console as unknown as { _stdout: NodeJS.WriteStream; _stderr: NodeJS.WriteStream };

/** Private members of Logger the tests reach into. */
type LoggerInternal = {
    $onResponse: ($ctx: PlatformContext) => void;
    httpLog: {
        info: (message: string, attributes: Record<string, unknown>) => void;
        warn: (message: string, attributes: Record<string, unknown>) => void;
        error: (message: string, attributes: Record<string, unknown>) => void;
    };
    redaction: { collect: (sources: Record<string, unknown>) => Record<string, unknown> };
};

/** Fires the Logger's `$onResponse` hook inside the request's async context, as Ts.ED does. */
const respond = (logger: LoggerInternal, ctx: PlatformContext): Promise<void> =>
    runInContext(ctx, () => logger.$onResponse(ctx));

const buildLogger = (opts: LoggerOptionsInput = {}): LoggerInternal =>
    new Logger(getOptions(opts)) as unknown as LoggerInternal;

describe('Logger (tsed-logger)', () => {
    let $ctx: PlatformContext;

    beforeEach(() => {
        vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
        vi.spyOn(consoleLike._stderr, 'write').mockImplementation(() => true);
        $ctx = PlatformTest.createRequestContext();
        $ctx.data = { ok: true };
    });

    afterEach(async () => {
        vi.restoreAllMocks();
        await $ctx.destroy();
    });

    it('is an instance of BaseLogger', () => {
        const logger = new Logger(getOptions({ level: LogLevel.INFO }));
        expect(logger).toBeInstanceOf(BaseLogger);
    });

    it('is an instance of Logger (tsed subclass)', () => {
        const logger = new Logger(getOptions({ level: LogLevel.INFO }));
        expect(logger).toBeInstanceOf(Logger);
    });

    it('child() returns a BaseLogger instance', () => {
        const logger = new Logger(getOptions({ level: LogLevel.INFO }));
        const child = logger.child('UserService');
        expect(child).toBeInstanceOf(BaseLogger);
    });

    it('accepts level option without throwing', () => {
        expect(() => {
            new Logger(getOptions({ level: LogLevel.DEBUG }));
        }).not.toThrow();
    });

    it('all log-level methods are callable without throwing', () => {
        const logger = new Logger(getOptions({ level: LogLevel.TRACE }));
        expect(() => {
            logger.fatal('m');
            logger.error('m');
            logger.warn('m');
            logger.info('m');
            logger.debug('m');
            logger.trace('m');
        }).not.toThrow();
    });

    it('log methods accept optional attributes without throwing', () => {
        const logger = new Logger(getOptions({ level: LogLevel.INFO }));
        expect(() => {
            logger.info('with attrs', { userId: 'abc', nested: { x: 1 } });
        }).not.toThrow();
    });

    it('logs response body when content-type header is missing', async () => {
        const logger = buildLogger({ requests: { enabled: true, response: { enabled: true } } });
        const infoSpy = vi.spyOn(logger.httpLog, 'info');

        await respond(logger, $ctx);

        expect(infoSpy).toHaveBeenCalledTimes(1);
        const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
        expect(args[0]).toBe('Request completed');
        expect(args[1]['response']).toBe('{"ok":true}');
    });

    describe('response content-type', () => {
        it.each([
            'application/problem+json',
            'application/vnd.api+json',
            'application/hal+json; charset=utf-8',
            'application/atom+xml'
        ])('logs the response body for structured-syntax suffix %s', async (contentType) => {
            const logger = buildLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.response.setHeader('content-type', contentType);

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['response']).toBe('{"ok":true}');
        });

        it.each([
            'application/octet-stream',
            'application/jsonp',
            'application/vnd.ms-excel'
        ])('logs [[ BINARY ]] for non-text type %s', async (contentType) => {
            const logger = buildLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.response.setHeader('content-type', contentType);

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['response']).toBe('[[ BINARY ]]');
        });
    });

    describe('response serialisation', () => {
        class UserResponse {
            @Property(String)
            public email: string;

            @Ignore()
            public passwordHash: string;

            @Name('access_token')
            public accessToken: string;
        }

        it('logs the response as sent, without fields the model excludes from serialisation', async () => {
            const logger = buildLogger({ requests: { enabled: true, response: { enabled: true, redactPaths: ['access_token'] } } });
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.response.setHeader('content-type', 'application/json');
            $ctx.data = Object.assign(new UserResponse(), { email: 'a@b.c', passwordHash: '$2b$10$hash', accessToken: 's3cret' });

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['response']).toBe('{"email":"a@b.c","access_token":"***"}');
        });

        it('serialises through the endpoint response options, honouring ?includes', async () => {
            const logger = buildLogger({ requests: { enabled: true, response: { enabled: true } } });
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            const getResponseOptions = vi.fn().mockReturnValue({ type: UserResponse });
            $ctx.response.setHeader('content-type', 'application/json');
            $ctx.request.raw.query = { includes: ['a,b', 'c'] };
            Object.defineProperty($ctx, 'endpoint', { value: { getResponseOptions }, configurable: true });
            $ctx.data = Object.assign(new UserResponse(), { email: 'a@b.c', passwordHash: 'h', accessToken: 't' });

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(getResponseOptions).toHaveBeenCalledWith($ctx.response.statusCode, { includes: ['a', 'b', 'c'] });
            expect(args[1]['response']).toBe('{"email":"a@b.c","access_token":"t"}');
        });
    });

    describe('Buffer bodies', () => {
        it('logs a text-safe Buffer response as text, not a JSON byte array', async () => {
            const logger = buildLogger({ requests: { enabled: true, response: { enabled: true } } });
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.response.setHeader('content-type', 'text/csv; charset=utf-8');
            $ctx.data = Buffer.from('id,email\n1,a@b.c\n');

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['response']).not.toContain('"type":"Buffer"');
            expect(args[1]['response']).toContain('a@b.c');
        });

        it('applies response redactPaths to a JSON body returned as a Buffer', async () => {
            const logger = buildLogger({ requests: { enabled: true, response: { enabled: true, redactPaths: ['token'] } } });
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.response.setHeader('content-type', 'application/json');
            $ctx.data = Buffer.from('{"token":"s3cret"}');

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['response']).toBe('{"token":"***"}');
        });

        it('applies request redactPaths to a JSON body parsed as a Buffer', async () => {
            const logger = buildLogger({ requests: { enabled: true, request: { enabled: true, redactPaths: ['token'] } } });
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.request.raw.body = Buffer.from('{"token":"s3cret"}');

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['request']).toBe('{"token":"***"}');
        });
    });

    describe('binary request bodies', () => {
        it('logs [[ BINARY ]] for a request body whose Content-Type is not text', async () => {
            const logger = buildLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');
            $ctx.request.raw.headers['content-type'] = 'image/png';
            $ctx.request.raw.body = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0xff, 0xfe]);

            await respond(logger, $ctx);

            const args = infoSpy.mock.calls[0] as [string, Record<string, unknown>];
            expect(args[1]['request']).toBe('[[ BINARY ]]');
        });
    });

    describe('requests.ignorePaths', () => {
        const buildIgnoringLogger = (ignorePaths?: string[]): LoggerInternal =>
            buildLogger({ requests: { enabled: true, ...(ignorePaths ? { ignorePaths } : {}) } });

        it('suppresses a path under a default ignore entry', async () => {
            const logger = buildIgnoringLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/health/live';
            await respond(logger, $ctx);

            expect(infoSpy).not.toHaveBeenCalled();
        });

        it('still logs a path outside the ignore list', async () => {
            const logger = buildIgnoringLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/api/things';
            await respond(logger, $ctx);

            expect(infoSpy).toHaveBeenCalledTimes(1);
        });

        it('strips the query string before matching', async () => {
            const logger = buildIgnoringLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/health/ready?verbose=1';
            await respond(logger, $ctx);

            expect(infoSpy).not.toHaveBeenCalled();
        });

        it('matches only on a path-segment boundary', async () => {
            const logger = buildIgnoringLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/healthchecks-admin';
            await respond(logger, $ctx);

            expect(infoSpy).toHaveBeenCalledTimes(1);
        });

        it('is case-sensitive', async () => {
            const logger = buildIgnoringLogger();
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/Health/live';
            await respond(logger, $ctx);

            expect(infoSpy).toHaveBeenCalledTimes(1);
        });

        it('logs every path when ignorePaths is empty', async () => {
            const logger = buildIgnoringLogger([]);
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/health/live';
            await respond(logger, $ctx);

            expect(infoSpy).toHaveBeenCalledTimes(1);
        });

        it('does no redaction work for a suppressed request', async () => {
            const logger = buildIgnoringLogger();
            const collectSpy = vi.spyOn(logger.redaction, 'collect');

            $ctx.request.raw.url = '/health/live';
            await respond(logger, $ctx);

            expect(collectSpy).not.toHaveBeenCalled();
        });

        it('suppresses a failed request on an ignored path — the filter is about the path, not the outcome', async () => {
            const logger = buildIgnoringLogger();
            const errorSpy = vi.spyOn(logger.httpLog, 'error');

            $ctx.request.raw.url = '/health/ready';
            $ctx.response.status(503);
            await respond(logger, $ctx);

            expect(errorSpy).not.toHaveBeenCalled();
        });

        it('suppresses paths under an entry written with a trailing slash', async () => {
            const logger = buildIgnoringLogger(['/metrics/']);
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/metrics/prometheus';
            await respond(logger, $ctx);

            expect(infoSpy).not.toHaveBeenCalled();
        });

        it('suppresses the entry path itself for a trailing-slash entry', async () => {
            const logger = buildIgnoringLogger(['/metrics/']);
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/metrics';
            await respond(logger, $ctx);

            expect(infoSpy).not.toHaveBeenCalled();
        });

        it('keeps the segment boundary for a trailing-slash entry', async () => {
            const logger = buildIgnoringLogger(['/metrics/']);
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/metrics-admin';
            await respond(logger, $ctx);

            expect(infoSpy).toHaveBeenCalledTimes(1);
        });

        it('treats "/" as matching every path', async () => {
            const logger = buildIgnoringLogger(['/']);
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/anything/here';
            await respond(logger, $ctx);
            $ctx.request.raw.url = '/';
            await respond(logger, $ctx);

            expect(infoSpy).not.toHaveBeenCalled();
        });
    });

    describe('failed request error fields', () => {
        const failWith = async (thrown: unknown): Promise<Record<string, unknown>> => {
            const logger = buildLogger({ requests: { enabled: true } });
            const errorSpy = vi.spyOn(logger.httpLog, 'error');

            $ctx.response.status(500);
            ($ctx as unknown as { error: unknown }).error = thrown;
            await respond(logger, $ctx);

            return (errorSpy.mock.calls[0] as [string, Record<string, unknown>])[1];
        };

        it('keeps the message of a thrown string', async () => {
            const meta = await failWith('upstream timed out');

            expect(meta['error_message']).toBe('upstream timed out');
        });

        it('serialises a thrown plain object without a message', async () => {
            const meta = await failWith({ reason: 'upstream timed out' });

            expect(meta['error_message']).toBe('{"reason":"upstream timed out"}');
        });

        it('reads name and message from a thrown error-like object', async () => {
            const meta = await failWith({ name: 'UpstreamError', message: 'upstream timed out' });

            expect(meta['error_name']).toBe('UpstreamError');
            expect(meta['error_message']).toBe('upstream timed out');
        });

        it('reads name, message and stack from a thrown Error', async () => {
            const meta = await failWith(new TypeError('boom'));

            expect(meta['error_name']).toBe('TypeError');
            expect(meta['error_message']).toBe('boom');
            expect(meta['error_stack']).toContain('TypeError: boom');
        });
    });

    describe('aborted request', () => {
        it('keeps the status of a response whose headers were already sent', async () => {
            const logger = buildLogger({ requests: { enabled: true } });
            const warnSpy = vi.spyOn(logger.httpLog, 'warn');

            vi.spyOn($ctx.response, 'getRes').mockReturnValue({ writableFinished: false, headersSent: true } as never);
            $ctx.response.status(206);
            await respond(logger, $ctx);

            const meta = (warnSpy.mock.calls[0] as [string, Record<string, unknown>])[1];
            expect(meta['status']).toBe(206);
            expect(meta).not.toHaveProperty('response');
        });
    });

    describe('url field', () => {
        it('does not leak query string values via url', async () => {
            const logger = buildLogger({
                requests: { enabled: true, query: { enabled: true, redactPaths: ['token'] } }
            });
            const infoSpy = vi.spyOn(logger.httpLog, 'info');

            $ctx.request.raw.url = '/cb?code=abc&token=s3cret';
            $ctx.request.raw.query = { code: 'abc', token: 's3cret' };
            await respond(logger, $ctx);

            const meta = (infoSpy.mock.calls[0] as [string, Record<string, unknown>])[1];
            expect(meta['url']).toBe('/cb');
            expect(JSON.stringify(meta)).not.toContain('s3cret');
        });
    });

    describe('metaProvider', () => {
        afterEach(() => vi.restoreAllMocks());

        it('adds the metaProvider attributes to every log line', () => {
            const stdout = vi.spyOn(consoleLike._stdout, 'write').mockImplementation(() => true);
            const logger = new Logger({ metaProvider: () => ({ requestId: 'r-1' }) as object });

            logger.info('hello');

            expect(JSON.parse(String(stdout.mock.calls[0]?.[0]))).toMatchObject({ message: 'hello', requestId: 'r-1' });
        });

        it('keeps metaProvider out of the parsed options', () => {
            const logger = new Logger({ level: LogLevel.DEBUG, metaProvider: () => ({}) });

            expect(Reflect.get(logger, 'options')).toStrictEqual(getOptions({ level: LogLevel.DEBUG }));
        });
    });

    describe('DI resolution', () => {
        beforeEach(() => DITest.create());
        afterEach(() => DITest.reset());

        it('resolves with zero config and the default options', () => {
            const logger = inject(Logger);

            expect(logger).toBeInstanceOf(Logger);
            expect(Reflect.get(logger, 'options')).toStrictEqual(getOptions());
        });

        it('resolves as a singleton', () => {
            expect(inject(Logger)).toBe(inject(Logger));
        });

        it('resolves without a metaProvider', () => {
            const logger = inject(Logger);

            expect(Reflect.get(logger, 'metaProvider')).toBeUndefined();
        });

        it('gives a subclass its own class-typed dependency', () => {
            const logger = inject(TestDependentLogger);

            expect(logger.dependency).toBeInstanceOf(TestLoggerDependency);
            expect(Reflect.get(logger, 'options')).toStrictEqual(getOptions({ level: LogLevel.DEBUG }));
        });
    });
});
