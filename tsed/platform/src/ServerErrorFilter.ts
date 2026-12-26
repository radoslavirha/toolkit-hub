import { STATUS_CODES } from 'node:http';
import { classOf } from '@tsed/core';
import { type BaseContext, constant } from '@tsed/di';
import { Exception } from '@tsed/exceptions';
import { serialize } from '@tsed/json-mapper';
import { Catch, ErrorFilter } from '@tsed/platform-exceptions';
import { getPropertiesStores } from '@tsed/schema';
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

    public override catch(error: Exception | UnexpectedError, ctx: BaseContext): void {
        const answer = error instanceof Exception ? this.answerException(error) : this.answerUnexpected(error);

        if (this.details && !StringUtils.isString(error)) {
            answer.stack = error.stack;
        }

        ctx.response
            .setHeaders(this.getHeaders(error))
            .status(answer.status)
            .contentType('application/json')
            .body(answer);
    }

    private answerException(error: Exception & { data?: unknown }): ErrorAnswer {
        const { name, message, status, errors } = this.mapError(error);
        const answer: ErrorAnswer = { name, message, status, errors };

        if (!CommonUtils.isUndefined(error.data)) {
            // The declared type, so that the decorators of the model also hold for a plain object
            const type = getPropertiesStores(classOf(error)).get('data')?.getBestType();
            answer.data = serialize(error.data, { type });
        }

        return answer;
    }

    private answerUnexpected(error: UnexpectedError): ErrorAnswer {
        const { name, message, status: own, errors } = this.mapError(error);
        const status = Number(own) >= 400 && STATUS_CODES[own] ? Number(own) : 500;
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
