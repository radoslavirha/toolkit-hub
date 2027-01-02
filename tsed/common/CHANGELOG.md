# @radoslavirha/tsed-common

## 0.7.10

### Patch Changes

- [#553](https://github.com/radoslavirha/toolkit-hub/pull/553) [`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The agent skill of the package is part of the npm package now, in `skills/`. pnpm 12.11 or later links it into a repository that approves it: `pnpm approve <package>`. No runtime code changed.
- Updated dependencies [[`4fa3300`](https://github.com/radoslavirha/toolkit-hub/commit/4fa330047359716eb14de3189776f7c8e2991ad6)]:
  - @radoslavirha/utils@0.12.2

## 0.7.9

### Patch Changes

- [#541](https://github.com/radoslavirha/toolkit-hub/pull/541) [`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Dependencies and peers are caret ranges (`^8.53.5`) instead of exact versions, also between the `@radoslavirha/*` packages. An app can use a newer patch or minor of Ts.ED, `zod` or ESLint without an unmet peer or a second copy. No runtime code changed.
- Updated dependencies [[`1b72c6f`](https://github.com/radoslavirha/toolkit-hub/commit/1b72c6f87dbef357bc7b96a8ddd19d2a90b35625)]:
  - @radoslavirha/utils@0.12.1

## 0.7.8

### Patch Changes

- [#520](https://github.com/radoslavirha/toolkit-hub/pull/520) [`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.5. Path parameters taken as a model (`@PathParams() params: Model`) are now validated: a value that
  does not match the model answers 400 instead of 500.

- [#515](https://github.com/radoslavirha/toolkit-hub/pull/515) [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384) Thanks [@radoslavirha](https://github.com/radoslavirha)! - The package metadata names the licence (MIT), and its repository URL is a valid URL. The licence text ships with the
  package.
- Updated dependencies [[`b1fa87b`](https://github.com/radoslavirha/toolkit-hub/commit/b1fa87bda27dde4cc82f2c48987f837dacd8c5e3), [`9d234a9`](https://github.com/radoslavirha/toolkit-hub/commit/9d234a9475b15ba95b957dfc7ccfad3153419384)]:
  - @radoslavirha/utils@0.12.0

## 0.7.7

### Patch Changes

- Updated dependencies [[`4f978f9`](https://github.com/radoslavirha/toolkit-hub/commit/4f978f91f507fe7607174b60078354a9240d31a0)]:
  - @radoslavirha/utils@0.11.1

## 0.7.6

### Patch Changes

- [#493](https://github.com/radoslavirha/toolkit-hub/pull/493) [`ec32997`](https://github.com/radoslavirha/toolkit-hub/commit/ec32997ef0e5bebba51a4e6792c43b7366b705c2) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.53.2, mongoose 9.13.6 (security), eslint 10.17.0, typescript-eslint 8.77.0, @stylistic/eslint-plugin 6.1.0, vitest and @vitest/coverage-v8 5.1.2, @testcontainers/mongodb 12.2.3, tsdown 0.23.11.
  
  `@stylistic/eslint-plugin` 6 is stricter: `indent` now also checks the indentation of property values, so `eslint --fix` may be needed after the update.
- Updated dependencies []:
  - @radoslavirha/utils@0.11.0

## 0.7.5

### Patch Changes

- [#488](https://github.com/radoslavirha/toolkit-hub/pull/488) [`38bbd2d`](https://github.com/radoslavirha/toolkit-hub/commit/38bbd2d680f2fe2139f2b6f09d5adde3b025fe6d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update Ts.ED to 8.53.0.

## 0.7.4

### Patch Changes

- [#464](https://github.com/radoslavirha/toolkit-hub/pull/464) [`09b6d5c`](https://github.com/radoslavirha/toolkit-hub/commit/09b6d5cf7e9c6522e06de421b6df790263d5136b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Builds now emit decorator metadata (`design:type`, `design:paramtypes`), matching what the specs already compiled with. The unused `@swc/helpers` dependency is removed from `tsed-common`, `tsed-mongoose` and `tsed-swagger`.
- Updated dependencies []:
  - @radoslavirha/utils@0.11.0

## 0.7.3

### Patch Changes

- [#441](https://github.com/radoslavirha/toolkit-hub/pull/441) [`ac95a02`](https://github.com/radoslavirha/toolkit-hub/commit/ac95a022a69d5b14f3e1d708b328b9610b6c7388) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies: Ts.ED 8.46.2, eslint 10.14.0, typescript-eslint 8.72.1, vitest and @vitest/coverage-v8 5.1.0, @swc/core 1.16.22, @swc/helpers 0.5.24, tsdown 0.23.7, tslib 2.9.1, mongoose 9.12.0, body-parser 2.4.0.
- Updated dependencies []:
  - @radoslavirha/utils@0.11.0

## 0.7.2

### Patch Changes

- [`28ac521`](https://github.com/radoslavirha/toolkit-hub/commit/28ac521269f5897e5a8f2a7c2f7c088e43f21a4d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Declare `type: 'object'` on discriminated schemas in `JSONSchemaValidator`, removing the AJV `strictTypes` warning logged on every validation of a discriminated model

- [#417](https://github.com/radoslavirha/toolkit-hub/pull/417) [`8c3d5e2`](https://github.com/radoslavirha/toolkit-hub/commit/8c3d5e268fe0dd709b2ca3a820c32b85578337a1) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `EnumMapOf` / `EnumMapModel` now throw when a `name` is reused with a different value class that has the same class name, instead of silently returning the first generated model.

- [`28ac521`](https://github.com/radoslavirha/toolkit-hub/commit/28ac521269f5897e5a8f2a7c2f7c088e43f21a4d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Silence logs in tests
- Updated dependencies [[`9b3cbcf`](https://github.com/radoslavirha/toolkit-hub/commit/9b3cbcf7e28b38dbef725b71de9049032af9aa32)]:
  - @radoslavirha/utils@0.11.0

## 0.7.1

### Patch Changes

- [#387](https://github.com/radoslavirha/toolkit-hub/pull/387) [`7b17683`](https://github.com/radoslavirha/toolkit-hub/commit/7b176837702cc0288d20756587fc268aa74c8388) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `@ArrayOf(Date)` and `@MapOf(Date)` now emit `format: 'date-time'` for their items, so a malformed date string is rejected instead of deserializing to `Invalid Date`.

- [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`435b661`](https://github.com/radoslavirha/toolkit-hub/commit/435b6610f5cfac388939a9f7c13a1b2c3b44658d), [`cf21d7b`](https://github.com/radoslavirha/toolkit-hub/commit/cf21d7b7446ba8b4c0da0ae18d6449e8045bcfa1)]:
  - @radoslavirha/utils@0.10.1

## 0.7.0

### Minor Changes

- [#346](https://github.com/radoslavirha/toolkit-hub/pull/346) [`b6d77ac`](https://github.com/radoslavirha/toolkit-hub/commit/b6d77acb9b673e86ad0c26bd63603877d925d41c) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Add `@NullableOf(Model)`, a nullable nested model that is documented as `allOf: [{ $ref }], nullable: true` in OpenAPI 3.0.

- [#339](https://github.com/radoslavirha/toolkit-hub/pull/339) [`49d9a1e`](https://github.com/radoslavirha/toolkit-hub/commit/49d9a1e953f92612dcd1d44908811f4945696675) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Add `@NullableEnum` and `@NullableDateTime` decorators, pinned by specs that also assert the broken native combinations, and a "Modelling null" section in the `using-tsed-common` skill.

- [#338](https://github.com/radoslavirha/toolkit-hub/pull/338) [`bb790e0`](https://github.com/radoslavirha/toolkit-hub/commit/bb790e031412a8d1bcbc88065ae774c4e6821b8e) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Add `@ArrayOf`, `@MapOf` and `@EnumMapOf` collection decorators with an explicit collection type, nullable collections and values, Mongo-safe keys and enum maps (`@EnumMapOf` generates a named schema with one property per enum value, so OpenAPI lists every key; unknown keys are rejected and every key is required unless `partial`).

### Patch Changes

- [#360](https://github.com/radoslavirha/toolkit-hub/pull/360) [`b30fdb9`](https://github.com/radoslavirha/toolkit-hub/commit/b30fdb9778c20591e5b938345e11294015b3efde) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `@NullableEnum` and `@NullableDateTime` are typed as parameter decorators too, so they can be used on `@QueryParams` / `@PathParams` without a cast.

- [#354](https://github.com/radoslavirha/toolkit-hub/pull/354) [`950976d`](https://github.com/radoslavirha/toolkit-hub/commit/950976d5c15a9bfeb307e95919798852c871c7c8) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `JSONSchemaValidator.validate` now validates a discriminator base model against its subtypes' schemas instead of returning an unvalidated subtype instance.

- [#358](https://github.com/radoslavirha/toolkit-hub/pull/358) [`5b9fff3`](https://github.com/radoslavirha/toolkit-hub/commit/5b9fff36bbc453947bc3fdab6322f8e68d5179f2) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Fix `ZodValidator` and `JSONSchemaValidator` throwing a `TypeError` from debug logging when the input contains a bigint or a circular reference.

- [#312](https://github.com/radoslavirha/toolkit-hub/pull/312) [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Agent skills only, no runtime code changed: name the Docker prerequisite for MongoDB testcontainers, add run-fix-rerun loops after linting, add an entity checklist to tsed-mongoose, inline the redaction selector syntax instead of pointing at the README, and stop stating section counts that had drifted.
- Updated dependencies [[`9d2a763`](https://github.com/radoslavirha/toolkit-hub/commit/9d2a76339474e8842a743651cd474be164d10b72), [`18615e6`](https://github.com/radoslavirha/toolkit-hub/commit/18615e60439f1a35b3b01fc6c9b3174d92a77d18), [`126c4b7`](https://github.com/radoslavirha/toolkit-hub/commit/126c4b7fb387cd4e811c6a5581ec5a1e31461c71), [`f753994`](https://github.com/radoslavirha/toolkit-hub/commit/f753994504a9f402891b39622b8c93b398ed8f81), [`6f4848f`](https://github.com/radoslavirha/toolkit-hub/commit/6f4848f3b7de68ce3786b79a16f35808f680ac32), [`587cfcd`](https://github.com/radoslavirha/toolkit-hub/commit/587cfcd38efce491c81b1cc2fccb5a93459a6b23), [`ce5183f`](https://github.com/radoslavirha/toolkit-hub/commit/ce5183faa81078f9ba324e4abffd74388c814d42)]:
  - @radoslavirha/utils@0.10.0

## 0.6.1

### Patch Changes

- [#274](https://github.com/radoslavirha/toolkit-hub/pull/274) [`5d8ff50`](https://github.com/radoslavirha/toolkit-hub/commit/5d8ff5039f3fd492a2be2f931f96d4789970e16c) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `JSONSchemaValidator.validate` no longer throws `unknown keyword: "discriminator"` for models using `@DiscriminatorKey`.

- [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`2b5679a`](https://github.com/radoslavirha/toolkit-hub/commit/2b5679a3d30ee4dfa9db9d0ea4da73241a12ba46), [`c15879b`](https://github.com/radoslavirha/toolkit-hub/commit/c15879b40409decebf6ce44638151ef6ca3b8778), [`14f4409`](https://github.com/radoslavirha/toolkit-hub/commit/14f4409812be67337859b9389438a3b6c1c5493b), [`c71ecb6`](https://github.com/radoslavirha/toolkit-hub/commit/c71ecb6c83130add1a2e41c8713cdd3e2639addb)]:
  - @radoslavirha/utils@0.9.5

## 0.6.0

### Minor Changes

- [#268](https://github.com/radoslavirha/toolkit-hub/pull/268) [`c5b57c6`](https://github.com/radoslavirha/toolkit-hub/commit/c5b57c627321ba0b10c11a5004a405f91c6a4d99) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - Add storage-neutral `@ResourceId(pattern)` decorator and `ResourceIdPattern` presets to reject malformed ids with 400 at the API edge.

### Patch Changes

- [#270](https://github.com/radoslavirha/toolkit-hub/pull/270) [`83d64e2`](https://github.com/radoslavirha/toolkit-hub/commit/83d64e2b42a14c34146dab90b686c11f92dc9aeb) Thanks [@claude-agent-irha](https://github.com/apps/claude-agent-irha)! - `ZodValidator.validate` now infers its return type from the schema and rejects a mismatching explicit type argument; primitive and array schemas are accepted.
- Updated dependencies [[`eee3673`](https://github.com/radoslavirha/toolkit-hub/commit/eee3673b6486ce94e4d2e44a5c12f0c4c2321bb0)]:
  - @radoslavirha/utils@0.9.4

## 0.5.11

### Patch Changes

- [#229](https://github.com/radoslavirha/toolkit-hub/pull/229) [`c033bdb`](https://github.com/radoslavirha/toolkit-hub/commit/c033bdbc0664285f0a9b578787727625e616744b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - `JSONSchemaValidator` now validates `BaseModel` subclasses (and any model using `@Format`) instead of throwing `unknown format "date-time"`: it registers the standard `ajv-formats` formats and validates the raw input before deserializing it, so wrong-typed input is no longer coerced into passing. `BaseModel.createdAt`/`updatedAt` now declare `@Property(Date)`, so the published build emits `{ type: 'string', format: 'date-time' }` for them instead of `{ type: 'object' }`.
- Updated dependencies [[`13ca524`](https://github.com/radoslavirha/toolkit-hub/commit/13ca52450814163eb5f694f1cc9b7b4d98f4f6c8), [`ad3a682`](https://github.com/radoslavirha/toolkit-hub/commit/ad3a682a226c392fe7b649306971bf8185c07520)]:
  - @radoslavirha/utils@0.9.3

## 0.5.10

### Patch Changes

- [`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peer dependency, rollback pnpm
- Updated dependencies [[`58987a4`](https://github.com/radoslavirha/toolkit-hub/commit/58987a4aa81d3d4e706b5c7baca51c1ab31d91ad)]:
  - @radoslavirha/utils@0.9.2

## 0.5.9

### Patch Changes

- [`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages
- Updated dependencies [[`87a3a08`](https://github.com/radoslavirha/toolkit-hub/commit/87a3a080b81aced77c2728df4681b39c6ea80686)]:
  - @radoslavirha/utils@0.9.1

## 0.5.8

### Patch Changes

- [#178](https://github.com/radoslavirha/toolkit-hub/pull/178) [`9be3b74`](https://github.com/radoslavirha/toolkit-hub/commit/9be3b74e90b7124a0812e0191b0b0f084dbbe6cc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Move the Ts.ED catalog to 8.38.2 and stop routing `Platform.bootstrap` through `PlatformExpress.bootstrap(settings)`.
  
  Ts.ED 8.38.2 funnels both `bootstrap()` overloads through `PlatformBuilder.options()`, which tells a root module from a settings object with `isClass()`. That helper returns `true` for plain objects — it only rejects `Object` itself — so a settings-only call is read as a root module and every key, `rootModule` included, is discarded. `Platform.bootstrap` now builds the `PlatformBuilder` directly, which is what the adapter did up to 8.38.0.
- Updated dependencies []:
  - @radoslavirha/utils@0.9.0

## 0.5.7

### Patch Changes

- Updated dependencies [[`5281353`](https://github.com/radoslavirha/toolkit-hub/commit/528135319ec3d81325cf8d28fca953a9f1fa058a)]:
  - @radoslavirha/utils@0.9.0

## 0.5.6

### Patch Changes

- [#166](https://github.com/radoslavirha/toolkit-hub/pull/166) [`92ff78d`](https://github.com/radoslavirha/toolkit-hub/commit/92ff78d0b6f78d17a172871f2353f523040b51aa) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Ship agent guidance as APM skills.
  
  `using-tsed-configuration` covers extending the `BaseConfig` Zod schema, deriving the type with `z.infer` rather than hand-writing it, the `ConfigProvider` subclass and its typed accessors, and why configuration is resolved through the injector instead of constructed.
  
  `using-tsed-common` covers `BaseModel`, the `Serializer` wrapper that makes the target type a required argument, and choosing between `JSONSchemaValidator` and `ZodValidator`.
  
  Also corrects `ConfigProvider`'s JSDoc example, which imported and extended a `BaseConfigSchema` export that does not exist — the schema is exported as `BaseConfig`.
- Updated dependencies []:
  - @radoslavirha/utils@0.8.6

## 0.5.5

### Patch Changes

- Updated dependencies [[`086e150`](https://github.com/radoslavirha/toolkit-hub/commit/086e150cb25fe2aa84cb097a212547014f36acc8)]:
  - @radoslavirha/utils@0.8.5

## 0.5.4

### Patch Changes

- [`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages

- Updated dependencies [[`b5b6441`](https://github.com/radoslavirha/toolkit-hub/commit/b5b64411b7f366c10ef0412ed4819784208b0316)]:
  - @radoslavirha/utils@0.8.4

## 0.5.3

### Patch Changes

- Updated dependencies [[`57a17b4`](https://github.com/radoslavirha/toolkit-hub/commit/57a17b4381c427fd71b22a8aceaedc33568f8f1f)]:
  - @radoslavirha/utils@0.8.3

## 0.5.2

### Patch Changes

- [`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update pnpm to 11.8

- [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`58dd739`](https://github.com/radoslavirha/toolkit-hub/commit/58dd739ff2b17064148ccd82826d779957603dc7), [`b4e3cfd`](https://github.com/radoslavirha/toolkit-hub/commit/b4e3cfd8476df7e8d0b6f6e8e6a60a9851485255)]:
  - @radoslavirha/utils@0.8.2

## 0.5.1

### Patch Changes

- [`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update packages [#2](https://github.com/radoslavirha/toolkit-hub/issues/2)

- Updated dependencies [[`193bfc1`](https://github.com/radoslavirha/toolkit-hub/commit/193bfc1670ecc59cf7617d0b6603fe54a0d9529c)]:
  - @radoslavirha/utils@0.8.1

## 0.5.0

### Minor Changes

- [`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677) Thanks [@radoslavirha](https://github.com/radoslavirha)! - pnpm update to v11

### Patch Changes

- Updated dependencies [[`c3c8c2a`](https://github.com/radoslavirha/toolkit-hub/commit/c3c8c2a22065c352f2bead2cff09635bb1ad4677)]:
  - @radoslavirha/utils@0.8.0

## 0.4.15

### Patch Changes

- [`f28bff1`](https://github.com/radoslavirha/toolkit-hub/commit/f28bff1f0d07877dde6cef04ef115f1dfe0f6599) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Build fixes

- Updated dependencies []:
  - @radoslavirha/utils@0.7.7

## 0.4.14

### Patch Changes

- [`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Typescript config

- Updated dependencies [[`80e0748`](https://github.com/radoslavirha/toolkit-hub/commit/80e07488b956d95194f79567dcb80e804792ca2b)]:
  - @radoslavirha/utils@0.7.7

## 0.4.13

### Patch Changes

- [`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`b6c768d`](https://github.com/radoslavirha/toolkit-hub/commit/b6c768defea2cce2fcb6b0b9de11d5f17a5cc7c0)]:
  - @radoslavirha/utils@0.7.6

## 0.4.12

### Patch Changes

- [`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve logger

- Updated dependencies [[`6c97cf1`](https://github.com/radoslavirha/toolkit-hub/commit/6c97cf184920104cd9587a5a006ef30e3653292e)]:
  - @radoslavirha/utils@0.7.5

## 0.4.11

### Patch Changes

- [`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`a4b7c85`](https://github.com/radoslavirha/toolkit-hub/commit/a4b7c8525fa3d877ef3b6b43703ce34a7eeff962)]:
  - @radoslavirha/utils@0.7.4

## 0.4.10

### Patch Changes

- [`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`da99054`](https://github.com/radoslavirha/toolkit-hub/commit/da9905404fc64f0216d4de8c3042ececbddfa0c7)]:
  - @radoslavirha/utils@0.7.3

## 0.4.9

### Patch Changes

- [`25c009f`](https://github.com/radoslavirha/toolkit-hub/commit/25c009f103ddb8b1745b52294e94704c45ae5aab) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix vitest config

- Updated dependencies [[`25c009f`](https://github.com/radoslavirha/toolkit-hub/commit/25c009f103ddb8b1745b52294e94704c45ae5aab)]:
  - @radoslavirha/utils@0.7.2

## 0.4.8

### Patch Changes

- [`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- [`bb3373a`](https://github.com/radoslavirha/toolkit-hub/commit/bb3373a6fd9fbeceb4fb44dd4a3dad3cc5d28f7e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improve build

- Updated dependencies [[`e995c4d`](https://github.com/radoslavirha/toolkit-hub/commit/e995c4d30781c53a4cd98914082c2a2e60e4d4b0), [`bb3373a`](https://github.com/radoslavirha/toolkit-hub/commit/bb3373a6fd9fbeceb4fb44dd4a3dad3cc5d28f7e)]:
  - @radoslavirha/utils@0.7.1

## 0.4.7

### Patch Changes

- Updated dependencies [[`0a541ba`](https://github.com/radoslavirha/toolkit-hub/commit/0a541ba997c106955e01146bf59cb37f5d06b0b7)]:
  - @radoslavirha/utils@0.7.0

## 0.4.6

### Patch Changes

- [`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`ed0527e`](https://github.com/radoslavirha/toolkit-hub/commit/ed0527e4a838567136383da8be36d064c84cef5c)]:
  - @radoslavirha/utils@0.6.1

## 0.4.5

### Patch Changes

- Updated dependencies [[`fff3c81`](https://github.com/radoslavirha/toolkit-hub/commit/fff3c81c691014fdd2366f40be97e8cd5f9c695e)]:
  - @radoslavirha/utils@0.6.0

## 0.4.4

### Patch Changes

- [`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update docs, dependencies

- Updated dependencies [[`cefab8c`](https://github.com/radoslavirha/toolkit-hub/commit/cefab8cb4dafc05e6a31618014ec8cfc0ea967a3)]:
  - @radoslavirha/utils@0.5.2

## 0.4.3

### Patch Changes

- [`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update dependencies

- Updated dependencies [[`6951e80`](https://github.com/radoslavirha/toolkit-hub/commit/6951e80d87867b7843e5b79936dc92113a9a4932)]:
  - @radoslavirha/utils@0.5.1

## 0.4.2

### Patch Changes

- [`b97d4d8`](https://github.com/radoslavirha/toolkit-hub/commit/b97d4d847c06dfbdff38aea739a224c36ebc7ff5) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New ZodValidator

## 0.4.1

### Patch Changes

- Updated dependencies [[`b9a6fe2`](https://github.com/radoslavirha/toolkit-hub/commit/b9a6fe200a0452ee6cffa1619f876dd95c3044ba)]:
  - @radoslavirha/utils@0.5.0

## 0.4.0

### Minor Changes

- [`5253d54`](https://github.com/radoslavirha/toolkit-hub/commit/5253d547d88584bab2565121cefd407cdcf0cac1) Thanks [@radoslavirha](https://github.com/radoslavirha)! - New JSONSchemaValidator in @radoslavirha/tsed-common

### Patch Changes

- Updated dependencies [[`1e72ddf`](https://github.com/radoslavirha/toolkit-hub/commit/1e72ddf56b4d95d06d60519f1cfb52a6f1a9a898)]:
  - @radoslavirha/utils@0.4.0

## 0.3.0

### Minor Changes

- [`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements, documentation

### Patch Changes

- Updated dependencies [[`f1b53cb`](https://github.com/radoslavirha/toolkit-hub/commit/f1b53cb89500d57b598a965eb78d1c69fe2851ef)]:
  - @radoslavirha/utils@0.3.0

## 0.2.2

### Patch Changes

- [`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4) Thanks [@radoslavirha](https://github.com/radoslavirha)! - CI fixes

- Updated dependencies [[`6a55e71`](https://github.com/radoslavirha/toolkit-hub/commit/6a55e71471f663bc8c93e12b38fc2e0cd0bb20c4)]:
  - @radoslavirha/utils@0.2.2

## 0.2.1

### Patch Changes

- [`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

- Updated dependencies [[`275402d`](https://github.com/radoslavirha/toolkit-hub/commit/275402dad769703b6d1114efd69e3c480a60f97b)]:
  - @radoslavirha/utils@0.2.1

## 0.2.0

### Minor Changes

- [`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated packages

### Patch Changes

- Updated dependencies [[`84eec5a`](https://github.com/radoslavirha/toolkit-hub/commit/84eec5a427bf36486a170675d91113110685bb06)]:
  - @radoslavirha/utils@0.2.0

## 0.1.6

### Patch Changes

- [`64895df`](https://github.com/radoslavirha/toolkit-hub/commit/64895dfde44d470cc82604a5a60d29e61d8e297e) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Improvements

## 0.1.5

### Patch Changes

- [`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Updated vulnerable libraries

- Updated dependencies [[`d3b072a`](https://github.com/radoslavirha/toolkit-hub/commit/d3b072a1268d066a0563acc279e7e68a238019bc)]:
  - @radoslavirha/utils@0.1.4

## 0.1.4

### Patch Changes

- [`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Fix peerDependencies

- Updated dependencies [[`ed4ce14`](https://github.com/radoslavirha/toolkit-hub/commit/ed4ce147d2a1241d587c9380726240cc3c93e4af)]:
  - @radoslavirha/utils@0.1.3

## 0.1.3

### Patch Changes

- [`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Update libraries

- Updated dependencies [[`06f0c3f`](https://github.com/radoslavirha/toolkit-hub/commit/06f0c3f56904fc7846865aeb849f269a350cc038)]:
  - @radoslavirha/utils@0.1.2

## 0.1.2

### Patch Changes

- [`72c38aa`](https://github.com/radoslavirha/toolkit-hub/commit/72c38aaa16e0d47f8d307b9b36bf07f56395507d) Thanks [@radoslavirha](https://github.com/radoslavirha)! - Make ConfigProvider injectable

## 0.1.1

### Patch Changes

- Updated dependencies [[`a4dfc8e`](https://github.com/radoslavirha/toolkit-hub/commit/a4dfc8e4be98cbfe92d5c686cdd3fe250a9c806b)]:
  - @radoslavirha/utils@0.1.1
