import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DITest, inject } from '@tsed/di';

// The published build, not the source: `Logger.spec.ts` compiles `src` itself, so it cannot
// catch a build whose decorator metadata breaks DI. Needs `pnpm build` first. Imported by a
// computed path so `tsc --noEmit` (which runs before the build) never needs `dist`.
const distEntry = new URL('../dist/esm/index.mjs', import.meta.url).href;
const { Logger } = await import(distEntry) as typeof import('./index.js');

describe('Logger (built dist)', () => {
    beforeEach(() => DITest.create());
    afterEach(() => DITest.reset());

    it('emits decorator metadata in the build', () => {
        expect(Reflect.getMetadata('design:paramtypes', Logger)).toHaveLength(1);
    });

    it('resolves through DI with zero config', () => {
        expect(inject(Logger)).toBeInstanceOf(Logger);
    });

    it('resolves as a singleton', () => {
        expect(inject(Logger)).toBe(inject(Logger));
    });

    it('resolves without a metaProvider', () => {
        expect(Reflect.get(inject(Logger), 'metaProvider')).toBeUndefined();
    });
});
