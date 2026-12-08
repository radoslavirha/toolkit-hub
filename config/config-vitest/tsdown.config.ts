import { cjsConfig, esmConfig } from '@radoslavirha/config-tsdown';
import { defineConfig } from 'tsdown';

const entry = ['src/index.ts', 'src/mongo-setup.ts'];

export default defineConfig([{ ...cjsConfig, entry }, { ...esmConfig, entry }]);
