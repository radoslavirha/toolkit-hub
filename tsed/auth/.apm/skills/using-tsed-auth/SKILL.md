---
name: using-tsed-auth
description: Use when adding or changing a controller of a Ts.ED API that has to know its caller, opening one route to everybody, requiring a role, reading the caller in a service, debugging a 401, 403 or 500 of a guarded route, or testing one - in any repo that depends on @radoslavirha/tsed-auth. Says where the decorators go, what no error reports, and which tests a guarded controller needs.
---

# Using @radoslavirha/tsed-auth

`@radoslavirha/auth` decides about a credential, this package guards the routes with it.
`node_modules/@radoslavirha/tsed-auth/README.md` has the set-up, the rules for roles, the log lines and the helpers for tests.

## Guard the class

```ts
import { Anonymous, Authenticate, CurrentPrincipal, RequireRoles } from '@radoslavirha/tsed-auth';
import type { Principal } from '@radoslavirha/auth';
import { Controller, ProviderScope, Scope } from '@tsed/di';
import { Delete, Get } from '@tsed/schema';

enum AuthMethod { Idp = 'IDP' }

@Controller('/orders')
@Scope(ProviderScope.SINGLETON)
@Authenticate(AuthMethod.Idp)
@RequireRoles('orders.reader')
export class OrdersController {
    @Get('/mine')
    public mine(@CurrentPrincipal() principal: Principal | undefined): string | undefined {
        return principal?.subject;
    }

    @Delete('/:id')
    @RequireRoles('orders.admin')
    public remove(): void {}

    @Get('/status')
    @Anonymous()
    public status(): string {
        return 'open';
    }
}
```

- **`@Authenticate` goes on the controller class,** so that a route added later is protected from its first line.
- **A controller without it is public, and nothing says so:** no error, no log line, no failing build. The same goes for the
  routes that a subclass adds to a guarded parent.
- **On a route that a subclass inherits,** the parent's `@Authenticate` stays, and the `@RequireRoles` of both apply.
- **To open a route, put `@Anonymous()` on it.** Never move `@Authenticate` from the class to the other methods for that.
- **On a method, `@Authenticate` replaces the one of the class,** while `@RequireRoles` adds to it.

## Do not add a way around it

Add no flag and no mode that skips the guard, also not for development. A local run uses an identity provider for
development, a test an issuer row with an inline key in the test configuration. So the code that runs in production runs
there too.

## Make a wrong configuration fail at boot

- Build the schema with `AuthConfigSchemaFactory.create(Object.values(AuthMethod))` and the app's own enum. A method without
  configuration then stops the app and not the first request.
- The enum names where a credential comes from, such as `IDP`: no kind of caller and no mechanism.
- Import the factory from `@radoslavirha/auth`. An import of this package registers a provider that every spec would have to
  override.

## Test each guarded controller

Over HTTP, because calling the method of the controller runs no guard:

- without a token: 401
- with a token but without the role: 403
- with the role: the answer

## Find the fault

| You see | Look at |
|---|---|
| "Given token is undefined" at start | the provider that overrides `AuthenticationService` is missing or not imported |
| 401 with a token that looks good | `AUTH_REFUSED` has the reason. Compare `iss` and `aud` of the token with the `AUTH_CONFIG` line from the start |
| 403 for a user who has the role | the scopes that the client asks for: the token may not carry the roles |
| 500 on a route with `@RequireRoles` | `@Authenticate` is missing on the route and its class |
| 503 | the key set of the issuer could not be fetched. The token may be good |
