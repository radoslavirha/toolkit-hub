---
type: repository
description: Monorepo of TypeScript utilities, shared build and test configuration, Ts.ED extensions for building microservices, and packages for React apps.
tags: [tsed, react, typescript, build-tooling, testing, observability, config, validation, openapi, mongodb, redaction, agent-guidance]
---

# Toolkit HUB

Packages for TypeScript services and libraries: shared configuration for ESLint, TypeScript, builds and tests,
utilities without a framework, extensions of [Ts.ED](https://tsed.dev), and the shared parts of React apps. They are published to GitHub Packages
under the `@radoslavirha` scope.

## Packages

| Package | For |
|---|---|
| [config-eslint](config/config-eslint/README.md) | ESLint rules and formatting for TypeScript |
| [config-typescript](config/config-typescript/README.md) | `tsconfig` presets for Ts.ED, Node.js and React |
| [config-tsdown](config/config-tsdown/README.md) | building a library as ESM and CommonJS |
| [config-vitest](config/config-vitest/README.md) | tests with coverage thresholds, and a MongoDB container for them |
| [auth](packages/auth/README.md) | deciding who a caller is, from a token and the configuration |
| [health](packages/health/README.md) | health checks with a deadline each, and one report from them |
| [http-provider](packages/http-provider/README.md) | HTTP clients from configuration, with credentials, retry and circuit breaker |
| [knowledge-base-links](packages/knowledge-base-links/README.md) | reading and resolving links between Markdown documents |
| [logger](packages/logger/README.md) | structured JSON logs in any Node.js package |
| [nginx-runtime](packages/nginx-runtime/README.md) | nginx files for the image of a browser app: probe, headers, start checks |
| [otel](packages/otel/README.md) | starting OpenTelemetry, spans and metrics for work no instrumentation sees |
| [redaction](packages/redaction/README.md) | removing sensitive fields from data before it is logged |
| [resilience](packages/resilience/README.md) | timeout, retry and circuit breaker around any call |
| [types](packages/types/README.md) | TypeScript utility types |
| [utils](packages/utils/README.md) | guards, model building, mapping, numbers and distances |
| [react-auth](react/auth/README.md) | login with OIDC in a React app |
| [react-runtime](react/runtime/README.md) | loading `config.json` and knowing whether the API answers |
| [react-ui-kit](react/ui-kit/README.md) | page frame and theme on top of Mantine |
| [tsed-auth](tsed/auth/README.md) | authentication and roles for the routes of an API |
| [tsed-common](tsed/common/README.md) | base model, schema decorators, serialization and validation |
| [tsed-configuration](tsed/configuration/README.md) | validated configuration from files and environment variables |
| [tsed-health](tsed/health/README.md) | health endpoints for probes, graceful shutdown and a crash handler |
| [tsed-http-provider](tsed/http-provider/README.md) | calling external APIs with injected, logged HTTP clients |
| [tsed-logger](tsed/logger/README.md) | the logger as an injectable, with request logs |
| [tsed-migrations](tsed/migrations/README.md) | forward-only migrations for MongoDB and PostgreSQL |
| [tsed-mongoose](tsed/mongoose/README.md) | MongoDB with documents kept apart from API models |
| [tsed-platform](tsed/platform/README.md) | server bootstrap, middleware and strict request validation |
| [tsed-request-signal](tsed/request-signal/README.md) | an `AbortSignal` that aborts when the client disconnects |
| [tsed-swagger](tsed/swagger/README.md) | Swagger UI with one OpenAPI document for each API version |
| [agent-skills](packages/agent-skills/README.md) | skills for coding agents: adopting these packages, and building a Ts.ED service from them |

## Installation

Map the scope to GitHub Packages in `pnpm-workspace.yaml` at the root of your repository. A repository with a single
package can have this file too:

```yaml
registries:
  '@radoslavirha': https://npm.pkg.github.com/
```

Put the token in your **user-level** auth file (`~/.config/pnpm/auth.ini` or `~/.npmrc`), never in the repository:

```ini
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

The token
[needs `read:packages`](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-with-a-personal-access-token).
pnpm ignores `${...}` in the `.npmrc` of a project, so there a token would work only as plain text.

Then add a package to the one that needs it:

```bash
pnpm --filter YOUR_PACKAGE add @radoslavirha/utils
```

## Working on this repository

- [Contributing guide](.github/CONTRIBUTING.md)
- [Development guide](.github/development.md)
- [AGENTS.md](AGENTS.md), the instructions for coding agents
