import { type OutgoingHttpHeaders, STATUS_CODES } from 'node:http';
import { classOf } from '@tsed/core';
import { constant } from '@tsed/di';
import { Exception } from '@tsed/exceptions';
import { serialize } from '@tsed/json-mapper';
import { Catch, ErrorFilter } from '@tsed/platform-exceptions';
import type { PlatformContext } from '@tsed/platform-http';
import { ParamValidationError } from '@tsed/platform-params';
import { getPropertiesStores } from '@tsed/schema';
import { isHttpError } from 'http-errors';
import { CommonUtils, StringUtils } from '@radoslavirha/utils';

type ErrorAnswer = { name: string; message: string; status: number; errors: unknown[]; data?: unknown; stack?: string };

/** What a handler, a middleware or a library may throw besides an HTTP exception. */
type UnexpectedError = string | (Partial<Error> & { type?: unknown });

/** `type` that `body-parser` gives an error about a body it could not parse. */
const PARSE_FAILED = 'entity.parse.failed';

/**
 * Replacement for Ts.ED's error filters, registered by {@link BaseServer}. Every answer is a JSON object with name,
 * message, status and errors.
 *
 * - An HTTP exception answers with its own, and with its `data` if it has any.
 * - Any other error is unexpected. The setting `errorDetails` decides what its answer says: `false`, the default, gives
 *   name and message of the HTTP status and nothing of the error; `true` gives name and message of the error.
 *
 * With `errorDetails` on, both also have the stack.
 *
 * The types are those that Ts.ED answers with a filter of its own. The two names stand for database errors, which are
 * unexpected errors like any other.
 */
@Catch(Error, Exception, String, 'MongooseError', 'MongoError')
export class ServerErrorFilter extends ErrorFilter {
    private readonly details = constant<boolean>('errorDetails', false);

    public override catch(error: Exception | UnexpectedError, ctx: PlatformContext): void {
        const answer = error instanceof Exception ? this.answerException(error, ctx) : this.answerUnexpected(error);

        if (this.details && !StringUtils.isString(error)) {
            answer.stack = error.stack;
        }

        ctx.response
            .setHeaders(this.getHeaders(error))
            .status(answer.status)
            .contentType('application/json')
            .body(answer);
    }

    /**
     * Ts.ED sends the headers of any error, and those of the inner error over the exception's own. They can be the ones an
     * upstream answered with. Only an HTTP exception and an error of `http-errors`, which Express uses, have them for the client.
     */
    protected override getHeaders(error: Exception | UnexpectedError): OutgoingHttpHeaders {
        return error instanceof Exception || isHttpError(error) ? { ...error.headers } : {};
    }

    private answerException(error: Exception & { data?: unknown }, ctx: PlatformContext): ErrorAnswer {
        // Ts.ED answers with the name of the inner error and adds its `errors`. Both are for the client in a failed validation only,
        // where they say what failed. The list of any other error can hold internal details, such as the address of an upstream.
        const { name, message, status, errors } = this.mapError(
            error instanceof ParamValidationError
                ? error
                : { name: error.name, message: error.message, status: error.status, errors: error.errors }
        );
        const answer: ErrorAnswer = { name, message, status, errors };

        if (!CommonUtils.isUndefined(error.data)) {
            // The declared type, so that the decorators of the model also hold for a plain object
            const type = getPropertiesStores(classOf(error)).get('data')?.getBestType();
            // An error of a middleware or an unknown route has no endpoint
            const groups = (ctx.endpoint as PlatformContext['endpoint'] | undefined)?.getResponseOptions(status).groups;
            answer.data = serialize(error.data, { type, groups });
        }

        return answer;
    }

    private answerUnexpected(error: UnexpectedError): ErrorAnswer {
        const { name, message, status: own, errors } = this.mapError(error);
        // An HTTP client keeps the status of the upstream's answer on its error, so only the errors of Express count: those of
        // `http-errors`, and the one of its router about a path that it cannot decode.
        const forClient = isHttpError(error) || error instanceof URIError;
        const status = forClient && Number(own) >= 400 && STATUS_CODES[own] ? Number(own) : 500;
        const answer: ErrorAnswer = { name: new Exception(status).name, message: STATUS_CODES[status]!, status, errors: [] };

        if (this.details) {
            return {
                name: name ?? answer.name,
                message: (StringUtils.isString(error) ? error : message) ?? answer.message,
                status,
                errors
            };
        }
        if (!StringUtils.isString(error) && error.type === PARSE_FAILED) {
            // The message of the parser quotes the body
            answer.message = 'The request body is not a valid JSON object or array.';
        }

        return answer;
    }
}
