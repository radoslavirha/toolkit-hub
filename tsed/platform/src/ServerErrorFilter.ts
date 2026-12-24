import { type BaseContext, constant } from '@tsed/di';
import { Exception } from '@tsed/exceptions';
import { Catch, ErrorFilter } from '@tsed/platform-exceptions';

/**
 * Replacement for Ts.ED's error filters, registered by {@link BaseServer}.
 *
 * The setting `errorDetails` decides what an answer says:
 * - `false`, the default: an unexpected error answers only `InternalServerError`, an HTTP exception answers
 *   with name, message and status;
 * - `true`: both answer with name, message, status and stack.
 *
 * The types are those whose answer depends on the environment in Ts.ED. The two names stand for database errors,
 * which are unexpected errors like any other.
 */
@Catch(Error, Exception, 'MongooseError', 'MongoError')
export class ServerErrorFilter extends ErrorFilter {
    private readonly details = constant<boolean>('errorDetails', false);

    public override catch(error: Error, ctx: BaseContext): void {
        const answer = this.mapError(error);
        const body = this.details ? { ...answer, stack: error.stack } : error instanceof Exception ? answer : 'InternalServerError';

        ctx.response
            .setHeaders(this.getHeaders(error))
            .status(answer.status)
            .contentType('application/json')
            .body(body);
    }
}
