---
type: component
component: '@radoslavirha/config-vitest'
description: Shared Vitest configuration with coverage thresholds, decorator support for Ts.ED applications, and a MongoDB 8 testcontainers global setup.
tags: [testing, vitest, mongodb]
---

# @radoslavirha/config-vitest

Pre-configured Vitest test runner. Includes coverage thresholds and settings for Ts.ED applications. TypeScript, decorators and decorator metadata are compiled by Vite's built-in Oxc transform, which reads them from the package's own `tsconfig.json`.

---

## Contents

- [🤖 Quick Reference for AI Agents](#-quick-reference-for-ai-agents)
- [Installation](#installation)
- [What's Included](#whats-included)
- [Usage](#usage)
- [Customization](#customization)
- [MongoDB Global Setup](#mongodb-global-setup)
- [See Also](#see-also)
- [Related Packages](#related-packages)

## 🤖 Quick Reference for AI Agents

**Purpose:** TypeScript testing with Vitest, compiled by Vite's Oxc transform.

**Install in pnpm monorepo:**
```bash
# Install in packages that need testing
pnpm --filter YOUR_PACKAGE_NAME add -D @radoslavirha/config-vitest vitest @vitest/coverage-v8
```

**Essential Usage:**
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import { defaultConfig } from '@radoslavirha/config-vitest';

export default defineConfig(defaultConfig);
```

```json
// package.json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

**Coverage Thresholds:**
- `defaultConfig` - 95% coverage (branches, functions, lines, statements)
- `Coverage90` - 90% thresholds
- `Coverage100` - 100% thresholds

**Custom Coverage:**
```typescript
import { defaultConfig, Coverage90 } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';

export default defineConfig(
  ObjectUtils.mergeDeep(defaultConfig, { test: { coverage: Coverage90 } })
);
```

**MongoDB tests** (starts `mongo:8.2`, sets `process.env.MONGO_URL`):
```typescript
export default defineConfig(mergeConfig(defaultConfig, {
  test: { globalSetup: [import.meta.resolve('@radoslavirha/config-vitest/mongo-setup')] }
}));
```

**Features:** decorator support from your tsconfig, 95% default coverage, MongoDB 8 global setup

**Full documentation below** ↓

---

## Installation

```bash
# Simple repository
pnpm add -D @radoslavirha/config-vitest vitest @vitest/coverage-v8

# Monorepo - install at workspace root (shared config)
pnpm add -D -w @radoslavirha/config-vitest vitest @vitest/coverage-v8
```

See [root README](../../README.md#-installation) for registry setup and monorepo details.

**Peer dependencies:**
- `vitest` >= 5.0.0 (Vite 8, whose Oxc transform compiles decorators)
- `@vitest/coverage-v8` >= 5.0.0
- `@testcontainers/mongodb` - optional, only for `@radoslavirha/config-vitest/mongo-setup`

**Optional (for config customization):**
- `@radoslavirha/utils` - For clean configuration merging with `ObjectUtils.mergeDeep()`

## What's Included

### Configurations

- **`defaultConfig`** - Complete Vitest configuration with 95% coverage
- **`Coverage90`** - 90% coverage thresholds
- **`Coverage95`** - 95% coverage thresholds (default)
- **`Coverage100`** - 100% coverage thresholds

### Global Setups

- **`@radoslavirha/config-vitest/mongo-setup`** - starts one MongoDB container per run and exports `MONGO_URL`

### Key Features

✅ **No extra compiler** - Vite's Oxc transform compiles TypeScript; no SWC plugin  
✅ **Decorator Support** - `experimentalDecorators`, `emitDecoratorMetadata` and `useDefineForClassFields` come from the package's `tsconfig.json` (for Ts.ED, extend `@radoslavirha/config-typescript/tsconfig.tsed.json`), so tests compile exactly like the build  
✅ **Global Test APIs** - `describe`, `it`, `expect` without imports  
✅ **V8 Coverage** - Fast native coverage with configurable thresholds  
✅ **Auto-exclude** - Skips index files and standard patterns  
✅ **Zero Config** - Works out of the box

## Usage

### Basic Setup

Create `vitest.config.ts`:

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { defineConfig } from 'vitest/config';

export default defineConfig(defaultConfig);
```

### Add Test Scripts

Add to your `package.json`:

```json
{
    "scripts": {
        "test": "vitest run",
        "test:watch": "vitest"
    }
}
```

### Run Tests

```bash
# Run all tests once
pnpm test

# Watch mode (re-run on file changes)
pnpm test:watch
```

## Customization

**Note:** Use `ObjectUtils.mergeDeep()` from [@radoslavirha/utils](../../packages/utils/) for clean configuration merging.

### Change Coverage Threshold

```typescript
import { defaultConfig, Coverage90 } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';
import { defineConfig } from 'vitest/config';

export default defineConfig(
    ObjectUtils.mergeDeep(defaultConfig, {
        test: {
            coverage: {
                thresholds: Coverage90  // Use 90% threshold
            }
        }
    })
);
```

### Disable Coverage

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';
import { defineConfig } from 'vitest/config';

export default defineConfig(
    ObjectUtils.mergeDeep(defaultConfig, {
        test: {
            coverage: {
                enabled: false
            }
        }
    })
);
```

### Custom Test Directory

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';
import { defineConfig } from 'vitest/config';

export default defineConfig(
    ObjectUtils.mergeDeep(defaultConfig, {
        test: {
            dir: './tests'  // Look for tests in tests/ directory
        }
    })
);
```

### Exclude Additional Files from Coverage

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';
import { coverageConfigDefaults, defineConfig } from 'vitest/config';

export default defineConfig(
    ObjectUtils.mergeDeep(defaultConfig, {
        test: {
            coverage: {
                exclude: [
                    '**/types/**',
                    '**/constants/**',
                    ...coverageConfigDefaults.exclude
                ]
            }
        }
    })
);
```

### Add Custom Setup File

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';
import { defineConfig } from 'vitest/config';

export default defineConfig(
    ObjectUtils.mergeDeep(defaultConfig, {
        test: {
            setupFiles: ['./tests/setup.ts']  // Run before tests
        }
    })
);
```

### Environment Configuration

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { ObjectUtils } from '@radoslavirha/utils';
import { defineConfig } from 'vitest/config';

export default defineConfig(
    ObjectUtils.mergeDeep(defaultConfig, {
        test: {
            environment: 'node',  // or 'jsdom' for browser tests
            env: {
                NODE_ENV: 'test'
            }
        }
    })
);
```

## MongoDB Global Setup

`@radoslavirha/config-vitest/mongo-setup` is a Vitest `globalSetup` file. Before any test runs it
starts one MongoDB container through [testcontainers](https://node.testcontainers.org/) and writes
its connection string to `process.env.MONGO_URL`; after the run it stops the container.

`MONGO_URL` is the variable `@tsed/testcontainers-mongo` reads, so `TestContainersMongo` helpers
(`create`, `bootstrap`, `getMongoConnectionOptions`) work unchanged. Use this setup instead of
`@tsed/testcontainers-mongo/vitest/setup`, which starts `mongo:6.0.1`.

```bash
pnpm --filter YOUR_PACKAGE_NAME add -D @testcontainers/mongodb
```

```typescript
import { defaultConfig } from '@radoslavirha/config-vitest';
import { defineConfig, mergeConfig } from 'vitest/config';

export default defineConfig(mergeConfig(defaultConfig, {
    test: {
        globalSetup: [import.meta.resolve('@radoslavirha/config-vitest/mongo-setup')]
    }
}));
```

| Setting | Default | Override |
|---|---|---|
| Image | `mongo:8.2` | `MONGO_TEST_IMAGE=mongo:<tag>` in the environment of the test run |
| Connection string | — | read `process.env.MONGO_URL` in tests |

Docker must be running wherever these tests run.

---

## See Also

For integration patterns and architecture guidance, see [AGENTS.md](../../AGENTS.md)

## Related Packages

- [@radoslavirha/config-typescript](../config-typescript/) - TypeScript config used by tests
- [@radoslavirha/config-eslint](../config-eslint/) - Lint test files
- [@radoslavirha/utils](../../packages/utils/) - Utilities for test helpers
