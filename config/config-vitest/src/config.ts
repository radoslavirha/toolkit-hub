import { coverageConfigDefaults, type ViteUserConfig } from 'vitest/config';
import { Coverage95 } from './coverage.js';
import { DecoratorMetadataFilter } from './DecoratorMetadataFilter.js';

export const defaultConfig: ViteUserConfig = {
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
            ignoreNode: DecoratorMetadataFilter.ignoreNode,
            thresholds: Coverage95
        }
    }
};