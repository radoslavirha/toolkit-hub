import { cjsConfig, esmConfig } from '@radoslavirha/config-tsdown';
import { defineConfig } from 'tsdown';

/**
 * `health` is an entry of its own: `@radoslavirha/tsed-health` is an optional peer, so the main
 * entry must not import it.
 */
const entry = ['src/index.ts', 'src/health.ts'];

export default defineConfig([
    { ...cjsConfig, entry },
    { ...esmConfig, entry }
]);
