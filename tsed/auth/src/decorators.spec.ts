import SuperTest from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Store } from '@tsed/core';
import { Controller } from '@tsed/di';
import { PlatformTest } from '@tsed/platform-http/testing';
import { PathParams } from '@tsed/platform-params';
import { Get, Returns, SpecTypes, getSpec } from '@tsed/schema';
import { AuthGuard } from './AuthGuard.js';
import { TEST_METHOD, TestTokenMinter } from '@radoslavirha/auth/testing';
import { SwaggerSecurityScheme } from '@radoslavirha/tsed-swagger';
import { Authenticate, BEARER_JWT_SCHEME, CurrentPrincipal, RequireRoles } from './decorators.js';
import { DocumentedController } from './test/DocumentedController.js';
import { EmptyController } from './test/EmptyController.js';
import { ExplicitController } from './test/ExplicitController.js';
import { MixedController } from './test/MixedController.js';
import { MultiController } from './test/MultiController.js';
import { OpenController } from './test/OpenController.js';
import { PartlyProtectedController } from './test/PartlyProtectedController.js';
import { ProtectedController } from './test/ProtectedController.js';
import { RoledController } from './test/RoledController.js';
import { TestServer } from './test/TestServer.js';
import type { Principal } from '@radoslavirha/auth';
import type { AuthGuardOptions } from './AuthGuard.js';

/** `Authorization` of a caller the test server trusts, holding these roles. */
const callerWith = async (...roles: string[]): Promise<string> =>
    `Bearer ${await TestTokenMinter.mint({ subject: 'jdoe', claims: { roles } })}`;

const guardOptionsOn = (property: string): AuthGuardOptions | undefined =>
    Store.fromMethod(ProtectedController, property).get(AuthGuard) as AuthGuardOptions | undefined;

describe('@Authenticate on a controller', () => {
    it('reaches every method, so a route added later is protected by default', () => {
        // The arrangement that matters: protection is inherited, not opted into.
        // Per-method application is where the next route is one forgotten
        // decorator away from being public.
        expect(guardOptionsOn('list')).toBeDefined();
        expect(guardOptionsOn('open')).toBeDefined();
    });

    it('leaves a plain method with no anonymous flag, so the guard protects it', () => {
        expect(guardOptionsOn('list')?.anonymous).toBeUndefined();
    });
});

describe('@Anonymous', () => {
    it('marks only the endpoint it sits on', () => {
        expect(guardOptionsOn('open')?.anonymous).toBe(true);
        expect(guardOptionsOn('list')?.anonymous).toBeUndefined();
    });
});

describe('@CurrentPrincipal', () => {
    it('applies without throwing, and the controller still exposes its route', () => {
        // The decorator's real behaviour is the pipe's, which has its own spec;
        // what matters here is that composing it onto a parameter is valid.
        expect(Store.fromMethod(ProtectedController, 'list')).toBeDefined();
    });
});

describe('@Authenticate(method)', () => {
    it('does not compile without a method, which would be a route that answers 500 to everybody', () => {
        // @ts-expect-error At least one method is required.
        const withoutMethod = (): unknown => Authenticate();

        expect(withoutMethod).toBeTypeOf('function');
    });

    it('records the method the route asked for', () => {
        const options = Store.fromMethod(ExplicitController, 'list').get(AuthGuard) as { methods?: string };

        expect(AuthGuard.decodeMethods(options.methods)).toEqual([TEST_METHOD]);
    });

    it('is required, so no route can be guarded without saying by what', () => {
        // A compile-time guarantee, restated at runtime: the guard refuses an
        // endpoint whose store carries no method rather than letting it through.
        expect(AuthGuard.decodeMethods(guardOptionsOn('list')?.methods)).toEqual([TEST_METHOD]);
    });

    it('records several methods in the order the route listed them', () => {

        const options = Store.fromMethod(MultiController, 'list').get(AuthGuard) as { methods?: string };

        expect(AuthGuard.decodeMethods(options.methods)).toEqual([TEST_METHOD, 'API_KEY']);
    });

    it('lets a method-level decorator REPLACE the class-level one, not add to it', () => {

        const read = (key: string) =>
            AuthGuard.decodeMethods((Store.fromMethod(MixedController, key).get(AuthGuard) as { methods?: string }).methods);

        expect(read('inherited')).toEqual([TEST_METHOD]);
        expect(read('swapped')).toEqual(['DEVICE']);
    });
});

const specOf = (token: Parameters<typeof getSpec>[0]) =>
    getSpec(token, { specType: SpecTypes.OPENAPI }) as {
        paths: Record<string, Record<string, { security?: unknown[]; responses?: Record<string, { description?: string }> }>>;
    };

const spec = getSpec(DocumentedController, { specType: SpecTypes.OPENAPI }) as {
    paths: Record<string, Record<string, { security?: unknown[]; responses?: Record<string, unknown> }>>;
};

const operation = (path: string, method: string) => spec.paths[path]?.[method];

describe('generated OpenAPI', () => {
    it('marks a protected operation with the bearer scheme', () => {
        expect(operation('/orders', 'get')?.security).toEqual([{ [BEARER_JWT_SCHEME]: [] }]);
    });

    it('marks every operation of the controller, not just the first', () => {
        // The whole reason @Authenticate goes on the class: a route added later
        // is documented as protected without anyone remembering to say so.
        expect(operation('/orders', 'post')?.security).toEqual([{ [BEARER_JWT_SCHEME]: [] }]);
    });

    it('documents the two responses the guard can actually produce', () => {
        const responses = operation('/orders', 'get')?.responses ?? {};

        expect(Object.keys(responses)).toEqual(expect.arrayContaining(['401', '503']));
    });

    it('overrides an anonymous operation with an empty requirement', () => {
        // OpenAPI's own opt-out: `security: []` on the operation. Swagger UI
        // stops offering the padlock on a route that ignores it.
        expect(operation('/orders/{slug}', 'get')?.security).toEqual([]);
    });

    it('does not claim an anonymous operation can answer 401', () => {
        const responses = operation('/orders/{slug}', 'get')?.responses ?? {};

        expect(Object.keys(responses)).not.toContain('401');
        expect(Object.keys(responses)).not.toContain('503');
    });

    it('emits nothing but standard OpenAPI — no vendor extensions', () => {
        // The requirement was "native, no new inventions in the swagger json".
        // An `x-` key anywhere would break a generator that does not know it.
        const asText = JSON.stringify(spec);
        expect(asText).not.toMatch(/"x-/);
    });

    it('references the very scheme the swagger package defines', () => {
        // Two literals that have to match. The app declares the scheme under
        // components.securitySchemes with this enum, so a renamed scheme would
        // leave every operation naming one that was never declared.
        expect(BEARER_JWT_SCHEME).toBe(SwaggerSecurityScheme.BEARER_JWT);
    });
});

describe('generated OpenAPI — method-level @Authenticate', () => {
    const mixed = specOf(PartlyProtectedController);

    it('marks only the operation it sits on', () => {
        expect(mixed.paths['/mixed/closed']?.['get']?.security).toEqual([{ [BEARER_JWT_SCHEME]: [] }]);
    });

    it('leaves an undecorated sibling with no requirement at all', () => {
        // Which is exactly why the class-level form is the recommended default:
        // silence here means "public", and silence is what a forgotten decorator
        // produces.
        expect(mixed.paths['/mixed/open']?.['get']?.security).toBeUndefined();
    });
});

describe('generated OpenAPI — @RequireRoles', () => {
    const roled = specOf(RoledController);

    it('documents a 403 naming the roles that would satisfy it', () => {
        // The one place the requirement is visible to a reader of the document.
        // A 403 with no description would tell them the route can refuse and
        // nothing about why.
        expect(roled.paths['/roled/admin-only']?.['get']?.responses?.['403']?.description)
            .toContain('orders.admin');
    });

    it('lists every accepted role, because any one of them is enough', () => {
        const description = roled.paths['/roled/either']?.['get']?.responses?.['403']?.description ?? '';

        expect(description).toContain('orders.admin');
        expect(description).toContain('orders.editor');
    });

    it('keeps the security requirement empty, as the spec demands for an http scheme', () => {
        // The tempting alternative is `{ BEARER_JWT: ['orders.admin'] }`.
        // OpenAPI reserves that array for oauth2 and openIdConnect schemes and
        // requires it to be empty for `type: http` — which BEARER_JWT is. It
        // would render in Swagger UI and be wrong.
        expect(roled.paths['/roled/admin-only']?.['get']?.security).toEqual([{ [BEARER_JWT_SCHEME]: [] }]);
    });

    it('still documents 401 and 503 alongside the 403', () => {
        // Authorization is added to authentication, not swapped for it.
        const responses = roled.paths['/roled/admin-only']?.['get']?.responses ?? {};

        expect(Object.keys(responses)).toEqual(expect.arrayContaining(['401', '403', '503']));
    });

    it('puts the class-level requirement on a method that declares none', () => {
        // The path is '/roled', not '/roled/' — an earlier version of this test
        // asserted against the trailing-slash key, which does not exist, so it
        // passed by looking up nothing at all.
        expect(roled.paths['/roled']?.['get']?.responses?.['403']?.description)
            .toContain('orders.reader');
    });

    it('documents the combined requirement, not just the nearer half', () => {
        // A reader-and-admin route that advertised only "admin" would send
        // somebody hunting for a role they already hold.
        const description = roled.paths['/roled/admin-only']?.['get']?.responses?.['403']?.description ?? '';

        expect(description).toContain('orders.reader');
        expect(description).toContain('orders.admin');
        expect(description).toContain(' and ');
    });

    it('inherits the class-level method rather than replacing it', () => {
        // The composition this design rests on: the method decorator adds
        // `roles` and the class decorator still supplies `method`, so the route
        // is authenticated as well as authorized.
        expect(roled.paths['/roled/admin-only']?.['get']?.security).toEqual([{ [BEARER_JWT_SCHEME]: [] }]);
    });

    it('puts no 403 on an anonymous route, which cannot refuse anyone for a role', () => {

        const spec = specOf(OpenController);

        expect(spec.paths['/open/free']?.['get']?.responses?.['403']).toBeUndefined();
        expect(spec.paths['/open/free']?.['get']?.security).toEqual([]);
    });

    it('adds no 403 for a decorator that named no role at all', () => {

        expect(specOf(EmptyController).paths['/empty']?.['get']?.responses?.['403']).toBeUndefined();
    });

    it('adds no vendor extension for the roles', () => {
        expect(JSON.stringify(roled)).not.toMatch(/"x-/);
    });
});

describe('a guarded controller that extends another', () => {
    @Controller('/reports')
    @Authenticate(TEST_METHOD)
    class ReportsController {
        @Get('/')
        list(): string {
            return 'list';
        }
    }

    @Controller('/admin-reports')
    @Authenticate(TEST_METHOD)
    @RequireRoles('reports.admin')
    class AdminReportsController extends ReportsController {
        @Get('/own')
        own(): string {
            return 'own';
        }
    }

    class ItemRoutes {
        @(Returns(201, String))
        @Get('/:id')
        read(@PathParams('id') id: string, @CurrentPrincipal() principal: Principal | undefined): string {
            return `${id} ${principal?.subject}`;
        }
    }

    @Controller('/items')
    @Authenticate(TEST_METHOD)
    class ItemsController extends ItemRoutes {}

    @Controller('/base')
    @Authenticate(TEST_METHOD)
    @RequireRoles('base.reader')
    class BaseRoutes {
        @Get('/')
        list(): string {
            return 'list';
        }
    }

    @Controller('/derived')
    @Authenticate('OPEN')
    @RequireRoles('derived.reader')
    class DerivedController extends BaseRoutes {}

    class ListRoutes {
        @Get('/')
        list(): string {
            return 'list';
        }
    }

    @Controller('/public-items')
    class PublicItemsController extends ListRoutes {}

    @Controller('/guarded-items')
    @Authenticate(TEST_METHOD)
    class GuardedItemsController extends ListRoutes {}

    beforeEach(PlatformTest.bootstrap(TestServer, {
        mount: { '/': [ReportsController, AdminReportsController, PublicItemsController, GuardedItemsController, ItemsController, DerivedController] }
    }));
    afterEach(PlatformTest.reset);

    it.each([
        { path: '/reports', status: 200 },
        { path: '/admin-reports/own', status: 403 },
        { path: '/admin-reports', status: 403 }
    ])('asks for the role of the subclass on its own and on inherited routes: $path', async ({ path, status }) => {
        expect.assertions(1);

        const response = await SuperTest(PlatformTest.callback()).get(path).set('Authorization', await callerWith('reports.reader'));

        expect(response.status).toBe(status);
    });

    it('keeps the method and the roles of the parent on an inherited route, and adds the roles of the subclass', async () => {
        expect.assertions(3);

        const get = async (authorization?: string) => {
            const request = SuperTest(PlatformTest.callback()).get('/derived');

            return (await (authorization ? request.set('Authorization', authorization) : request)).status;
        };

        expect(await get()).toBe(401);
        expect(await get(await callerWith('derived.reader'))).toBe(403);
        expect(await get(await callerWith('base.reader', 'derived.reader'))).toBe(200);
    });

    it('admits a signed-in caller to a route inherited from an unguarded base', async () => {
        expect.assertions(1);

        const response = await SuperTest(PlatformTest.callback()).get('/guarded-items').set('Authorization', await callerWith());

        expect(response.status).toBe(200);
    });

    it('leaves another subclass of the same base as it is', async () => {
        expect.assertions(1);

        const response = await SuperTest(PlatformTest.callback()).get('/public-items');

        expect(response.status).toBe(200);
    });

    it('documents the requirement of a subclass on its own inherited route only', () => {
        expect.assertions(3);
        const operationOf = (token: typeof ReportsController | typeof PublicItemsController, path: string) =>
            (getSpec(token, { specType: SpecTypes.OPENAPI }) as {
                paths: Record<string, Record<string, { security?: unknown[]; responses?: Record<string, unknown> }>>;
            }).paths[path]?.['get'];

        expect(Object.keys(operationOf(AdminReportsController, '/admin-reports')?.responses ?? {})).toContain('403');
        expect(Object.keys(operationOf(ReportsController, '/reports')?.responses ?? {})).not.toContain('403');
        expect(operationOf(PublicItemsController, '/public-items')?.security).toBeUndefined();
    });

    it('keeps the parameters, the status and the caller of an inherited route', async () => {
        expect.assertions(2);

        const response = await SuperTest(PlatformTest.callback()).get('/items/42').set('Authorization', await callerWith());

        expect(response.status).toBe(201);
        expect(response.text).toBe('42 jdoe');
    });

    it('keeps what the parent declared on a route, and changes nothing of it', () => {
        expect.assertions(3);

        class CreateRoutes {
            @Get('/created')
            @(Returns(201, String).Description('Made.'))
            @(Returns(403).Description('Closed.'))
            create(): string {
                return 'created';
            }
        }

        @Controller('/open-creator')
        class OpenCreatorController extends CreateRoutes {}

        @Controller('/guarded-creator')
        @Authenticate(TEST_METHOD)
        @RequireRoles('creator')
        class GuardedCreatorController extends CreateRoutes {}

        const responsesOf = (token: typeof OpenCreatorController, path: string) => specOf(token).paths[path]?.['get']?.responses ?? {};
        const guarded = responsesOf(GuardedCreatorController, '/guarded-creator/created');

        expect(Object.keys(guarded)).toEqual(['201', '401', '403', '503']);
        expect(guarded['403']?.description).toContain('creator');
        expect(responsesOf(OpenCreatorController, '/open-creator/created')['403']?.description).toBe('Closed.');
    });
});
