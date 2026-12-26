import stylisticPlugin from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';
import { configs } from 'typescript-eslint';

const ignores = ['coverage/**', 'dist/**', 'node_modules/**'];

export default defineConfig(
    { ignores },
    ...configs.recommended, // Apply recommended TS rules
    {
        files: ['**/*.js', '**/*.ts'],
        plugins: {
            '@stylistic': stylisticPlugin
        },
        rules: {
            'eqeqeq': ['error', 'always'],
            '@typescript-eslint/no-inferrable-types': 0,
            '@typescript-eslint/no-unused-vars': 2,
            '@typescript-eslint/no-non-null-assertion': 0,
            '@stylistic/brace-style': ['error', '1tbs'],
            '@stylistic/comma-dangle': ['error', 'never'],
            '@stylistic/comma-spacing': 'error',
            '@stylistic/key-spacing': ['error', { beforeColon: false }],
            '@stylistic/semi': ['error', 'always'],
            '@stylistic/space-infix-ops': 'error',
            '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'always' }],
            '@stylistic/indent': ['error', 4],
            '@stylistic/no-whitespace-before-property': 'error',
            // `{ a }` and `[a]`, and the items of one list either all on one line or each on its own.
            // Off for `()` and `<>`: calls and type parameters may be wrapped freely.
            '@stylistic/list-style': ['error', { overrides: { '()': 'off', '<>': 'off' } }]
        }
    }
);
