import { defaultConfig } from '@radoslavirha/config-vitest';
import { defineConfig, mergeConfig } from 'vitest/config';

export default defineConfig(mergeConfig(defaultConfig, {
    test: {
        env: {
            SUPPRESS_NO_CONFIG_WARNING: '1',
            SUPPRESS_STRICTNESS_CHECK: '1'
        },
        coverage: {
            exclude: [
                'src/test/**'
            ],
            // Branches: each `@Inject(Token)` property compiles to the metadata ternary
            // `typeof Token === "undefined" ? Object : Token`, whose fallback never runs.
            thresholds: {
                statements: 94.73,
                lines: 94.73,
                branches: 84.73
            }
        }
    }
}));