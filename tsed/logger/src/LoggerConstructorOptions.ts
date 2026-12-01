import type { LoggerMetadata } from './LoggerMetadata.js';
import type { LoggerOptionsInput } from './RequestLogOptions.schema.js';

/**
 * Everything `Logger` is constructed from, in one object so Ts.ED can inject it with a
 * single `@Opts` parameter.
 *
 * - The {@link LoggerOptionsInput} fields: serialisable configuration, validated and
 *   defaulted by `LoggerOptionsSchema`.
 * - `metaProvider`: optional callback invoked on every log call to supply base attributes
 *   (e.g. request-id, trace-id). Not serialisable, so it is kept out of the schema.
 */
export type LoggerConstructorOptions = LoggerOptionsInput & {
    metaProvider?: () => Partial<LoggerMetadata>;
};
