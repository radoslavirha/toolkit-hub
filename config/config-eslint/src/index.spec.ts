import { Linter } from 'eslint';
import { describe, expect, it } from 'vitest';
import Config from './index.mjs';

const config = Config as Linter.Config[];

function lint(code: string): (string | null)[] {
    return new Linter().verify(code, config, 'code.ts').map(message => message.ruleId);
}

function fix(code: string): string {
    return new Linter().verifyAndFix(code, config, 'code.ts').output;
}

describe('shared rules', () => {
    describe('list-style', () => {
        it('accepts a list on one line and a list with one item per line', () => {
            expect(lint('export const a = { b: [1, 2] };\n')).toStrictEqual([]);
            expect(lint('export const a = {\n    b: 1,\n    c: 2\n};\n')).toStrictEqual([]);
        });

        it('corrects the spaces inside brackets', () => {
            expect(fix('export const a = {b: [ 1, 2 ]};\n')).toBe('export const a = { b: [1, 2] };\n');
        });

        it('puts each item on its own line when the first one is', () => {
            const code = 'export const a = {\n    b: 1, c: 2\n};\n';

            expect(lint(code)).toStrictEqual(['@stylistic/list-style']);
            expect(fix(code)).toBe('export const a = {\n    b: 1,\n    c: 2\n};\n');
        });

        it('joins a list with a space after each comma when the first item is on the opening line', () => {
            expect(fix('export const a = { b: 1,\n    c: 2 };\n')).toBe('export const a = { b: 1, c: 2 };\n');
        });

        it('leaves calls, parameters and type parameters alone', () => {
            expect(lint('export const a = Math.max(\n    1, 2,\n    3\n);\n')).toStrictEqual([]);
            expect(lint('export function a(\n    b: number, c: number\n): number {\n    return b + c;\n}\n')).toStrictEqual([]);
            expect(lint('export type A = Record<\n    string, number\n>;\n')).toStrictEqual([]);
        });
    });
});
