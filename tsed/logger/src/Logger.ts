import { isSerializable } from '@tsed/core';
import { Injectable, Opts, ProviderScope, Scope } from '@tsed/di';
import { serialize } from '@tsed/json-mapper';
import { PlatformContext } from '@tsed/platform-http';
import { Logger as BaseLogger, LogErrorUtils } from '@radoslavirha/logger';
import { CommonUtils, ObjectUtils, StringUtils } from '@radoslavirha/utils';

import { RedactionProfile, RedactionUtils } from '@radoslavirha/redaction';

import { LoggerOptionsSchema, type LoggerOptions } from './RequestLogOptions.schema.js';
import type { LoggerConstructorOptions } from './LoggerConstructorOptions.js';
import type { LoggerMetadata } from './LoggerMetadata.js';

type RequestLogSource = 'headers' | 'query' | 'request' | 'response';

/**
 * Ts.ED injectable singleton logger.
 *
 * Extends {@link BaseLogger} from `@radoslavirha/logger` with Ts.ED DI support.
 * Inject into any service or controller and call `.child('MyClass')` to pin `scope`
 * on every log line emitted from that class.
 *
 * `Logger` is the shared DI token across all packages. The API overrides it using
 * `@Injectable({token: Logger, scope: ProviderScope.SINGLETON})` so every injectable — including shared library packages —
 * receives the single API-configured instance.
 *
 * ## API-side setup
 *
 * In the API, create a `LoggerService` that extends `Logger` and reads options
 * from `ConfigService`. Decorate it with `@Injectable({token: Logger, scope: ProviderScope.SINGLETON})` so the DI
 * container substitutes it everywhere `Logger` is injected:
 *
 * ```typescript
 * // API — LoggerService.ts
 * import { Logger } from '@radoslavirha/tsed-logger';
 *
 * \@Injectable({token: Logger, scope: ProviderScope.SINGLETON})
 * export class LoggerService extends Logger {
 *   constructor(readonly configService: ConfigService) {
 *     // options come from JSON config; metaProvider is not serialisable, so it is added here
 *     super({ ...configService.config.logger, metaProvider: () => ({ requestId: getRequestId() }) });
 *   }
 * }
 * ```
 *
 * Do not also decorate `LoggerService` with `@Injectable()`: `@Injectable({token: Logger, scope: ProviderScope.SINGLETON})`
 * already replaces the Logger provider token, and registering the override as a second
 * injectable provider registers lifecycle hooks twice.
 *
 * ## Shared library packages
 *
 * Any `@Injectable` in any package just injects `Logger` and calls `.child()`:
 *
 * ```typescript
 * \@Injectable()
 * export class SomeService {
 *   private readonly log: Logger;
 *
 *   constructor(logger: Logger) {
 *     this.log = logger.child('SomeService');
 *   }
 * }
 * ```
 *
 * ## Zero-config resolution
 *
 * Without an override, the DI container constructs `Logger` itself. Its single constructor
 * parameter is `@Opts`, so it receives the provider options — none, so the defaults apply and
 * there is no `metaProvider`. `@Opts` scopes the class `INSTANCE`; the `@Scope` below runs
 * after it and keeps `Logger` a singleton.
 */
@Injectable()
@Scope(ProviderScope.SINGLETON)
export class Logger extends BaseLogger<LoggerMetadata> {
    private readonly httpLog: BaseLogger;
    private readonly options: LoggerOptions;
    private readonly redaction: RedactionProfile<RequestLogSource>;
    private readonly ignorePaths: readonly string[];

    /**
     * @param options - Logger configuration, validated and defaulted via
     *   {@link LoggerOptionsSchema}, plus an optional `metaProvider` callback.
     *   See {@link LoggerConstructorOptions}.
     */
    public constructor(@Opts options: LoggerConstructorOptions = {}) {
        const { metaProvider, ...config } = options;
        const resolved: LoggerOptions = LoggerOptionsSchema.parse(config);
        super({
            enabled: resolved.enabled,
            level: resolved.level,
            metaProvider
        });
        this.httpLog = this.child('HTTP_REQUEST');
        this.options = resolved;
        // Compiled once here — never per request.
        this.redaction = new RedactionProfile<RequestLogSource>({
            headers: resolved.requests.headers,
            query: resolved.requests.query,
            request: resolved.requests.request,
            response: resolved.requests.response
        });
        // Resolved once here — never per request.
        // Trailing slashes are dropped so `/metrics/` behaves like `/metrics`; `/` becomes `''`, matching every path.
        this.ignorePaths = resolved.requests.ignorePaths.map((entry) => entry.replace(/\/+$/, ''));
    }

    /**
     * Anchored, case-sensitive prefix match on a path-segment boundary: `/health`
     * matches `/health` and `/health/live`, but not `/healthchecks-admin`.
     * The query string is stripped before matching.
     */
    private isIgnoredPath(url: string): boolean {
        if (this.ignorePaths.length === 0) {
            return false;
        }

        const path = url.split('?')[0] as string;

        return this.ignorePaths.some((entry) => path === entry || path.startsWith(`${entry}/`));
    }

    /**
     * A `Buffer` / `Uint8Array` body would serialise as `{"type":"Buffer","data":[…]}`, which hides
     * the payload's keys from `redactPaths`. Decode it to UTF-8 so JSON text is redacted like any other.
     */
    private static decodeBinary(body: unknown): unknown {
        return body instanceof Uint8Array ? Buffer.from(body).toString('utf8') : body;
    }

    /**
     * Structured-syntax suffixes (RFC 6839): application/problem+json, application/vnd.api+json, …
     * A missing content type counts as text.
     */
    private static isTextSafe(contentType: unknown): boolean {
        const mediaType = String(contentType ?? '').split(';')[0]!.trim();

        return !mediaType || /^(text\/|application\/(json|xml|graphql|javascript|x-www-form-urlencoded)$|application\/[\w.+-]+\+(json|xml)$)/i.test(mediaType);
    }

    /**
     * `$ctx.data` is the handler's raw return value; Ts.ED serialises it only when flushing and never
     * writes the result back. Apply the same serialisation (`@Ignore`, `@Name`, `@Groups`) so the log
     * shows what the client receives and `redactPaths` match wire names.
     */
    private static responseBody($ctx: PlatformContext, status: number): unknown {
        // A handler that threw never set $ctx.data; the error body Ts.ED sent is on the response.
        return CommonUtils.isUndefined($ctx.data) && status >= 400 ? Logger.stripQueryString($ctx.response.data, $ctx.request.url) : Logger.serializeResponse($ctx);
    }

    /**
     * Ts.ED error messages embed `request.url` (e.g. `ResourceNotFound`), query string included.
     * Replace it with the path alone so the `query` redaction options cannot be bypassed.
     */
    private static stripQueryString(body: unknown, url: string): unknown {
        const [path] = url.split('?') as [string];

        if (path === url) {
            return body;
        }

        if (StringUtils.isString(body)) {
            return (body as string).split(url).join(path);
        }

        if (CommonUtils.isNil(body) || typeof body !== 'object') {
            return body;
        }

        try {
            const escape = (value: string): string => JSON.stringify(value).slice(1, -1);
            const text = JSON.stringify(body).split(escape(url)).join(escape(path));

            return JSON.parse(text) as unknown;
        } catch {
            return body;
        }
    }

    private static serializeResponse($ctx: PlatformContext): unknown {
        try {
            return Logger.serializeResponseUnsafe($ctx);
        } catch {
            // Ts.ED answered the same unserialisable data with a 500; logging must never reject $ctx.finish().
            return '[[ UNSERIALIZABLE ]]';
        }
    }

    private static serializeResponseUnsafe($ctx: PlatformContext): unknown {
        const data = $ctx.data;

        if (!$ctx.endpoint || $ctx.endpoint.view || !isSerializable(data)) {
            return Logger.serializePlain(data);
        }

        const { response, endpoint } = $ctx;
        const include = $ctx.request.query.includes;
        const includes = include ? ([] as string[]).concat(include as string | string[]).filter(StringUtils.isString).flatMap((entry) => entry.split(',')) : undefined;

        return serialize(data, { useAlias: true, ...endpoint.getResponseOptions(response.statusCode, { includes }), endpoint: true });
    }

    private static serializePlain(data: unknown): unknown {
        return isSerializable(data) ? serialize(data, { useAlias: true }) : data;
    }

    /**
     * `$ctx.error` is whatever the handler threw, unwrapped — not necessarily an `Error`.
     * Error-like values keep `name` / `message` / `stack`; anything else (a string, a plain
     * object without `message`) is stringified into `error_message` so the failure isn't lost.
     */
    private errorFields(error: unknown): Record<string, unknown> {
        if (CommonUtils.isNil(error)) {
            return {};
        }

        if (error instanceof Error || StringUtils.isString((error as { message?: unknown }).message)) {
            return { ...LogErrorUtils.toFields(error as Error & { code?: string }, { stack: this.options.requests.stack }) };
        }

        return { error_message: RedactionUtils.stringifyForLog(error) };
    }

    private $onRequest($ctx: PlatformContext): void {
        // `$ctx.dateStart` belongs to the context logger, which Ts.ED creates on first access. Read it here,
        // or `$onResponse` may be that first access and `duration` would start at the end of the request.
        void $ctx.dateStart;
    }

    private $onResponse($ctx: PlatformContext): void {
        if (!ObjectUtils.isEnabled(this.options.requests)) {
            return;
        }

        if (this.isIgnoredPath($ctx.request.url)) {
            return;
        }

        const status = $ctx.response.statusCode as number;
        // Ts.ED calls this hook on `close`, which also fires when the client leaves before the response is finished.
        // Until the headers are sent, `statusCode` is only Node's default and `$ctx.data` may not be set yet.
        const res = $ctx.response.getRes();
        const isAborted = res.writableFinished === false;
        const duration = Date.now() - $ctx.dateStart.getTime();
        const meta: Record<string, unknown> = {
            reqId: $ctx.id,
            method: $ctx.request.method,
            url: ($ctx.request.url).split('?')[0],
            ...(isAborted && !res.headersSent ? {} : { status }),
            duration
        };

        const isTextSafe = Logger.isTextSafe($ctx.response.getHeaders()['content-type']);
        const isRequestTextSafe = Logger.isTextSafe($ctx.request.headers['content-type']);

        Object.assign(meta, this.redaction.collect({
            headers: $ctx.request.headers,
            query: $ctx.request.query,
            ...(isRequestTextSafe ? { request: Logger.decodeBinary($ctx.request.body) } : {}),
            ...(isTextSafe && !isAborted ? { response: Logger.decodeBinary(Logger.responseBody($ctx, status)) } : {})
        }));

        if (!isRequestTextSafe && this.redaction.isEnabled('request')) {
            meta.request = '[[ BINARY ]]';
        }

        if (!isTextSafe && !isAborted && this.redaction.isEnabled('response')) {
            meta.response = '[[ BINARY ]]';
        }

        if (isAborted) {
            this.httpLog.warn('Request aborted', {
                ...meta,
                ...this.errorFields($ctx.error)
            });
        } else if (status >= 400) {
            this.httpLog.error('Request failed', {
                ...meta,
                ...this.errorFields($ctx.error)
            });
        } else {
            this.httpLog.info('Request completed', meta);
        }
    }
}
