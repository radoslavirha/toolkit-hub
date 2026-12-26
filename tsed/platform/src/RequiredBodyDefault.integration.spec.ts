import { PlatformTest } from '@tsed/platform-http/testing';
import { getSpec, SpecTypes } from '@tsed/schema';
import SuperTest from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BaseServer } from './BaseServer.js';
import { createRequiredBodyController } from './test/RequiredBodyController.js';
import { silenceLogs } from './test/silenceLogs.js';

const REQUIRED = ['/body/strict-model', '/body/loose-model', '/body/list', '/body/inherited'];
const AS_DECLARED = ['/body/optional', '/body/unknown', '/body/object', '/body/field'];

describe('RequiredBodyDefault', () => {
    let controller: ReturnType<typeof createRequiredBodyController>;

    const bootstrap = async (requestValidation?: { strict: boolean }): Promise<SuperTest.Agent> => {
        await PlatformTest.bootstrap(BaseServer, {
            mount: { '/': [controller] },
            ...(requestValidation && { requestValidation })
        } as Partial<TsED.Configuration>)();
        return SuperTest(PlatformTest.callback());
    };

    const isRequiredInOpenApi = (path: string): boolean | undefined => {
        const { paths } = getSpec(controller, { specType: SpecTypes.OPENAPI }) as {
            paths: Record<string, { post: { requestBody: { required?: boolean } } }>;
        };
        return paths[path].post.requestBody.required;
    };

    beforeEach(() => {
        silenceLogs();
        controller = createRequiredBodyController();
    });

    afterEach(async () => {
        await PlatformTest.reset();
        vi.restoreAllMocks();
    });

    describe('requestValidation.strict unset', () => {
        it.each([...REQUIRED, '/body/declared'])('answers 400 on %s without a body and says so in OpenAPI', async (path) => {
            const response = await (await bootstrap()).post(path);

            expect(response.status).toBe(400);
            expect(isRequiredInOpenApi(path)).toBe(true);
        });

        it.each(REQUIRED)('answers 400 on %s for a body that is not JSON', async (path) => {
            const response = await (await bootstrap()).post(path).type('text/plain').send('text');

            expect(response.status).toBe(400);
        });

        it.each(AS_DECLARED)('lets %s through without a body and says so in OpenAPI', async (path) => {
            const response = await (await bootstrap()).post(path);

            expect(response.status).toBe(200);
            expect(response.body).toStrictEqual({ received: false });
            expect(isRequiredInOpenApi(path)).toBe(false);
        });

        it('takes an empty body that is sent as JSON for an empty object', async () => {
            const agent = await bootstrap();
            const send = (path: string): SuperTest.Test => agent.post(path).type('application/json').set('content-length', '0');

            expect((await send('/body/loose-model')).status).toBe(200);
            expect((await send('/body/strict-model')).status).toBe(400);
        });

        it('passes a body on to the handler', async () => {
            const response = await (await bootstrap()).post('/body/strict-model').send({ name: 'x' });

            expect(response.status).toBe(200);
            expect(response.body).toStrictEqual({ received: true });
        });
    });

    describe('requestValidation.strict off (Ts.ED behaviour)', () => {
        it.each([...REQUIRED, ...AS_DECLARED])('lets %s through without a body and says so in OpenAPI', async (path) => {
            const response = await (await bootstrap({ strict: false })).post(path);

            expect(response.status).toBe(200);
            expect(response.body).toStrictEqual({ received: false });
            expect(isRequiredInOpenApi(path)).toBe(false);
        });

        it('answers 400 without a body that is declared as required', async () => {
            const response = await (await bootstrap({ strict: false })).post('/body/declared');

            expect(response.status).toBe(400);
        });
    });
});
