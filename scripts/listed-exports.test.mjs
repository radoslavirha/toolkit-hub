import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { listedExports } from './listed-exports.mjs';

const OWN = '@radoslavirha/own';

const names = (markdown) => listedExports(markdown, OWN).map(({ name }) => name);

describe('listedExports', () => {
    it('finds the names of a table of packages, each with the package its row links', () => {
        // Root README before the check existed: three of these names could not be imported.
        const markdown = [
            '### Framework Extensions (Ts.ED)',
            '',
            '| Package | Purpose | Key Exports | When to Use |',
            '|---------|---------|-------------|-------------|',
            '| [@radoslavirha/tsed-configuration](tsed/configuration/) | Configuration system | `ConfigProvider`, `ConfigJsonProvider`, `EnvironmentVariablesProvider` | Type-safe server configuration with validation |',
            '| [@radoslavirha/tsed-mongoose](tsed/mongoose/) | Mongoose integration | `MongoMapper`, `MongoService`, `BaseMongo` | Clean separation: DB ↔ API models |'
        ].join('\n');

        const configuration = { line: 5, packageName: '@radoslavirha/tsed-configuration' };
        const mongoose = { line: 6, packageName: '@radoslavirha/tsed-mongoose' };
        assert.deepEqual(listedExports(markdown), [
            { name: 'ConfigProvider', ...configuration },
            { name: 'ConfigJsonProvider', ...configuration },
            { name: 'EnvironmentVariablesProvider', ...configuration },
            { name: 'MongoMapper', ...mongoose },
            { name: 'MongoService', ...mongoose },
            { name: 'BaseMongo', ...mongoose }
        ]);
    });

    it('finds the bullets below the label, without the names in their descriptions', () => {
        // tsed/configuration/README.md before the check existed: ServerConfig is internal.
        const markdown = [
            '**Key Exports:**',
            '- `ConfigProvider<T>` — Central provider with multi-source aggregation',
            '- `BaseConfig` — Zod schema that all app config schemas extend',
            '- `ServerConfig` — Zod schema for the `server` block',
            '',
            '- `NotListed` — a bullet of another list'
        ].join('\n');

        assert.deepEqual(listedExports(markdown, OWN), [
            { name: 'ConfigProvider', line: 2, packageName: OWN },
            { name: 'BaseConfig', line: 3, packageName: OWN },
            { name: 'ServerConfig', line: 4, packageName: OWN }
        ]);
    });

    it('finds the names on the line of the label', () => {
        assert.deepEqual(names('**Key exports:** `Logger`, `LoggerOptions`, `LogLevel`'), [
            'Logger',
            'LoggerOptions',
            'LogLevel'
        ]);
    });

    it('finds several names in one bullet', () => {
        assert.deepEqual(names('**Key exports:**\n- `ArrayOf` / `MapOf` - decorators that accept `null`'), [
            'ArrayOf',
            'MapOf'
        ]);
    });

    it('drops type parameters, parentheses, members and a leading @', () => {
        const markdown = [
            '| Export | For |',
            '|---|---|',
            '| `Logger<T>` | `NotListed` |',
            '| `getDefaults()` | |',
            '| `@Nullable(String \\| Number)` | |',
            '| `RedactionUtils.stringifyForLog(value)` | |'
        ].join('\n');

        assert.deepEqual(names(markdown), ['Logger', 'getDefaults', 'Nullable', 'RedactionUtils']);
    });

    it('ignores code blocks, other tables and prose', () => {
        const markdown = [
            'The internal `ConfigJsonProvider` reads the files.',
            '',
            '| Option | Description |',
            '|---|---|',
            '| `debug` | Log the raw config |',
            '',
            '```md',
            '| Export | For |',
            '|---|---|',
            '| `InACodeBlock` | |',
            '**Key exports:** `AlsoInACodeBlock`',
            '```'
        ].join('\n');

        assert.deepEqual(names(markdown), []);
    });
});
