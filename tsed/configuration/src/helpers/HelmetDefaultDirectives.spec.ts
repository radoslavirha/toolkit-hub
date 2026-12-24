import { describe, expect, it } from 'vitest';
import { getHelmetDefaultDirectives } from './HelmetDefaultDirectives.js';

describe('getHelmetDefaultDirectives', () => {
    it('allows only the own origin, inline scripts and styles, and data images', () => {
        expect(getHelmetDefaultDirectives()).toStrictEqual({
            defaultSrc: [`'self'`],
            styleSrc: [`'self'`, `'unsafe-inline'`],
            imgSrc: [`'self'`, 'data:'],
            scriptSrc: [`'self'`, `'unsafe-inline'`]
        });
    });
});
