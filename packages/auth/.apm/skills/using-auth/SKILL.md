---
name: using-auth
description: Use when an app has to know who calls it - adding the `auth` block to a configuration schema, naming auth methods, mapping the roles of an identity provider to permission levels, checking the token of a WebSocket, an MQTT client or another caller without a Ts.ED route, or writing a test that needs a signed token - in any repo that depends on @radoslavirha/auth. Says what to declare where, and which mistakes nothing else catches.
---

# Using @radoslavirha/auth

This package decides who a caller is. Routes of a Ts.ED API are guarded by `@radoslavirha/tsed-auth`, which uses it: do
not call `Authenticator` in a controller. `node_modules/@radoslavirha/auth/README.md` has the configuration, the reasons of
a refusal and the metric.

## Declare the methods in the configuration schema

```ts
import { AuthConfigSchemaFactory } from '@radoslavirha/auth';
import { z } from 'zod';

export enum AuthMethod { Idp = 'IDP' }

export const ConfigSchema = z.object({
    auth: AuthConfigSchemaFactory.create(Object.values(AuthMethod))
});
```

- **Use the factory and not `AuthConfigSchema`.** The open schema takes any key. A misspelled one then boots, looks healthy
  and answers 500 to the first guarded request.
- **Name the callers, not the mechanism:** `IDP`, not `JWT`. The mechanism is the `type` of the entry.
- **Another issuer is another row in `trustedIssuers`.** A second method is only for a route that must refuse an issuer
  another route admits.
- **Copy `issuer` from the `iss` of a real token,** trailing slash included. It is compared as a string.
- **Add no switch that turns auth off,** also not for development. A laptop gets an issuer row with an inline key, so it
  runs the code of production.

## Authenticate without a route

```ts
import { Authenticator, HeaderCredentialSource, type AuthConfig, type Principal } from '@radoslavirha/auth';

export class ConnectionGate {
    private readonly authenticator: Authenticator;

    public constructor(config: AuthConfig) {
        this.authenticator = new Authenticator(config);
    }

    public async admit(headers: Record<string, string | undefined>): Promise<Principal | undefined> {
        const decision = await this.authenticator.authenticate(new HeaderCredentialSource(headers), ['IDP']);

        return decision.allowed ? decision.principal : undefined;
    }
}
```

- **Build one `Authenticator` and keep it.** It holds the fetched key sets: one per request fetches them each time.
- **Tell the caller the status and the challenges only.** `reason` and `detail` are for the log.
- **Keep 503 apart from 401.** A 503 says that the key set could not be reached and the credential may be good. A client
  that gets a 401 for it gives up.
- **Log `principal`, never `claims`.** The claims are the whole payload of the token.
- **Log `AuthConfigDescriber.describe(config)` at boot.** Most refused tokens have an `iss` or `aud` that differs from the
  configured one by a character, and this line shows both. It holds no key.

## Check a level, not a role

Code that compares `principal.roles` with literal strings is tied to the names of one identity provider. Declare the levels
of the app, map them in the configuration with `RoleMapping.schema`, and ask `RoleMapping.holds`. Levels have no order: list
the role of an editor under the reader level too, if an editor may read.

## Test with a real token

`@radoslavirha/auth/testing` signs tokens with an inline key, so a test runs the whole verification without a network. Put
the issuer, the audience and `TEST_SECRET` in one issuer row of the test configuration.

- Test a refusal too: an expired token, another audience, a missing role.
- Use `FakeTokenVerifier` only for an outcome that a real verifier hardly produces, such as `Indeterminate`.
- Never import the entry `/testing` from code that ships.
