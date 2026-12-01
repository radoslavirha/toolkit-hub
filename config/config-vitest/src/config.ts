import { coverageConfigDefaults, type ViteUserConfig } from 'vitest/config';
import { Coverage95 } from './coverage.js';

export const defaultConfig = {
    test: {
        globals: true,
        root: '.',
        dir: './src',
        coverage: {
            enabled: true,
            provider: 'v8',
            exclude: [
                '**/index.ts',
                ...coverageConfigDefaults.exclude
            ],
            thresholds: Coverage95
        }
    }
} satisfies ViteUserConfig;