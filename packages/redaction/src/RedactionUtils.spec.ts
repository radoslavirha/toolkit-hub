import { describe, expect, it } from 'vitest';

import { RedactionUtils } from './RedactionUtils.js';

describe('RedactionUtils', () => {
    describe('stringifyForLog', () => {
        it('returns original string values unchanged', () => {
            expect(RedactionUtils.stringifyForLog('plain-string')).toBe('plain-string');
        });

        it('returns [[ UNSERIALIZABLE ]] for circular objects', () => {
            const circular: Record<string, unknown> = {};
            circular['self'] = circular;

            expect(RedactionUtils.stringifyForLog(circular)).toBe('[[ UNSERIALIZABLE ]]');
        });

        it('falls back to String(value) when JSON serialization returns undefined', () => {
            const value = Symbol('secret');

            expect(RedactionUtils.stringifyForLog(value)).toBe(String(value));
        });
    });

    describe('compileRedactor', () => {
        it('returns serializer function for empty selector list', () => {
            const redactor = RedactionUtils.compileRedactor([]);

            expect(redactor({ value: 1 })).toBe('{"value":1}');
            expect(redactor('text')).toBe('text');
        });

        it('redacts configured paths inside BOM-prefixed JSON text', () => {
            const redactor = RedactionUtils.compileRedactor(['access_token']);

            expect(redactor('\uFEFF{"access_token":"live-secret"}')).toBe('{"access_token":"***"}');
        });

        it('rejects malformed selectors', () => {
            expect(() => {
                RedactionUtils.compileRedactor(['user..id']);
            }).toThrow();
        });

        it('redacts explicit nested paths and wildcard paths', () => {
            const source = {
                user: {
                    id: 'u-1',
                    profile: {
                        password: 'secret'
                    }
                },
                items: [
                    { token: 'a' },
                    { token: 'b' }
                ]
            };

            const redactor = RedactionUtils.compileRedactor(['user.profile.password', 'items.*.token']);
            const parsed = JSON.parse(redactor(source)) as Record<string, unknown>;
            const parsedUser = parsed['user'] as Record<string, unknown>;
            const parsedProfile = parsedUser['profile'] as Record<string, unknown>;
            const parsedItems = parsed['items'] as Array<Record<string, unknown>>;

            expect(parsedProfile['password']).toBe('***');
            expect(parsedItems[0]['token']).toBe('***');
            expect(parsedItems[1]['token']).toBe('***');
        });

        it('redacts root-level keys only for single-segment selectors', () => {
            const source = {
                token: 'root',
                nested: {
                    token: 'nested'
                }
            };

            const redactor = RedactionUtils.compileRedactor(['token']);

            expect(redactor(source)).toBe('{"token":"***","nested":{"token":"nested"}}');
        });

        it('supports wildcard paths that redact whole array elements', () => {
            const redactor = RedactionUtils.compileRedactor(['items.*']);

            expect(redactor({
                items: [
                    { token: 'a' },
                    { token: 'b' }
                ]
            })).toBe('{"items":["***","***"]}');
        });

        it('reuses wildcard selector branches for multiple wildcard paths', () => {
            const redactor = RedactionUtils.compileRedactor(['items.*.token', 'items.*.secret']);

            expect(redactor({
                items: [
                    { token: 'a', secret: 'x' },
                    { token: 'b', secret: 'y' }
                ]
            })).toBe('{"items":[{"token":"***","secret":"***"},{"token":"***","secret":"***"}]}');
        });

        it('keeps unmatched array elements and primitive tails unchanged', () => {
            const redactor = RedactionUtils.compileRedactor(['items[0].id', 'value.id']);

            expect(redactor({
                items: [
                    { id: '1' },
                    { id: '2' }
                ],
                value: 5
            })).toBe('{"items":[{"id":"***"},{"id":"2"}],"value":5}');
        });

        it('handles circular and shared references during redaction', () => {
            const shared: Record<string, unknown> = {
                id: 'shared'
            };
            const redactor = RedactionUtils.compileRedactor(['list.*.id']);

            expect(redactor({ list: [shared, shared] })).toBe('{"list":[{"id":"***"},{"id":"***"}]}');

            const cyclic: unknown[] = [];
            cyclic.push(cyclic);

            expect(redactor({ payload: cyclic })).toBe('[[ UNSERIALIZABLE ]]');
        });

        it('redacts paths inside frozen objects nested in a writable value', () => {
            const redactor = RedactionUtils.compileRedactor(['user.password', 'items.*.token']);

            expect(redactor({
                user: Object.freeze({ id: 'u-1', password: 'secret' }),
                items: Object.freeze([Object.freeze({ token: 'a' })])
            })).toBe('{"user":{"id":"u-1","password":"***"},"items":[{"token":"***"}]}');
        });

        it('does not modify a frozen input while redacting it', () => {
            const source = Object.freeze({ password: 'secret' });
            const redactor = RedactionUtils.compileRedactor(['password']);

            expect(redactor(source)).toBe('{"password":"***"}');
            expect(source.password).toBe('secret');
        });

        it('serialises a frozen value that JSON cannot represent like an unfrozen one', () => {
            const redactor = RedactionUtils.compileRedactor(['password']);

            expect(redactor(Object.freeze({ big: 1n }))).toBe('[[ UNSERIALIZABLE ]]');
            expect(redactor(Object.freeze({ toJSON: () => undefined }))).toBe('[object Object]');
        });

        it('does not modify a case-insensitive root input that JSON cannot represent', () => {
            const headers: Record<string, unknown> = { Authorization: 'Bearer live-token' };
            headers.self = headers;
            const redactor = RedactionUtils.compileRedactor(['authorization'], { caseInsensitiveRoot: true });

            expect(redactor(headers)).toBe('[[ UNSERIALIZABLE ]]');
            expect(headers.Authorization).toBe('Bearer live-token');
        });

        it('serialises a frozen case-insensitive root input that JSON cannot represent', () => {
            const redactor = RedactionUtils.compileRedactor(['authorization'], { caseInsensitiveRoot: true });

            expect(redactor(Object.freeze({ Authorization: 'x', n: 1n }))).toBe('[[ UNSERIALIZABLE ]]');
        });

        it('redacts a non-writable own property', () => {
            const value = { user: 'ada' };
            Object.defineProperty(value, 'password', { value: 'hunter2', enumerable: true, writable: false });
            const redactor = RedactionUtils.compileRedactor(['password']);

            expect(redactor(value)).toBe('{"user":"ada","password":"***"}');
        });

        it('redacts a getter-only own property', () => {
            const value = {
                user: 'ada',
                get password() {
                    return 'hunter2';
                }
            };
            const redactor = RedactionUtils.compileRedactor(['password']);

            expect(redactor(value)).toBe('{"user":"ada","password":"***"}');
        });

        it('redacts the output of toJSON', () => {
            const value = { toJSON: () => ({ user: 'ada', password: 'hunter2' }) };
            const redactor = RedactionUtils.compileRedactor(['password']);

            expect(redactor(value)).toBe('{"user":"ada","password":"***"}');
        });

        it('redacts configured paths inside a JSON object or array string', () => {
            const redactor = RedactionUtils.compileRedactor(['password', '*.token']);

            expect(redactor('{"user":"ada","password":"hunter2"}')).toBe('{"user":"ada","password":"***"}');
            expect(redactor('[{"token":"a"},{"id":1}]')).toBe('[{"token":"***"},{"id":1}]');
        });

        it.each([
            ['token', '[{"token":"***","id":1},{"id":2}]', [{ token: 'a', id: 1 }, { id: 2 }]],
            ['user.password', '[{"user":{"name":"ada","password":"***"}}]', [{ user: { name: 'ada', password: 'hunter2' } }]],
            ['["set-cookie"]', '[{"set-cookie":"***"}]', [{ 'set-cookie': 'sid=1' }]],
            ['items.*.token', '[{"items":[{"token":"***"},{"token":"***"}]}]', [{ items: [{ token: 'a' }, { token: 'b' }] }]],
            ['*.*.token', '[{"a":{"b":{"token":"***"}}}]', [{ a: { b: { token: 'a' } } }]]
        ])('redacts %s in each object of a root array', (path, expected, value) => {
            const redactor = RedactionUtils.compileRedactor([path]);

            expect(redactor(value)).toBe(expected);
            expect(redactor(JSON.stringify(value))).toBe(expected);
        });

        it('keeps null, plain values and nested arrays of a root array', () => {
            const redactor = RedactionUtils.compileRedactor(['token']);

            expect(redactor([null, 1, 'token', { token: 'a' }, [{ token: 'b' }]])).toBe('[null,1,"token",{"token":"***"},[{"token":"b"}]]');
        });

        it('still applies selectors that name the elements of a root array', () => {
            const value = [{ token: 'a' }, { token: 'b' }];

            expect(RedactionUtils.compileRedactor(['*.token'])(value)).toBe('[{"token":"***"},{"token":"***"}]');
            expect(RedactionUtils.compileRedactor(['[0].token'])(value)).toBe('[{"token":"***"},{"token":"b"}]');
        });

        it('ignores the case of root names in each object of a root array', () => {
            const redactor = RedactionUtils.compileRedactor(['authorization'], { caseInsensitiveRoot: true });

            expect(redactor([{ Authorization: 'Bearer live-token' }])).toBe('[{"Authorization":"***"}]');
        });

        it('does not modify a root array', () => {
            const value = [{ token: 'a' }];
            RedactionUtils.compileRedactor(['token'])(value);

            expect(value).toStrictEqual([{ token: 'a' }]);
        });

        it('does not modify a value that JSON cannot represent, whatever was redacted before it', () => {
            const redactor = RedactionUtils.compileRedactor(['token', 'self', 'items.*.token']);
            const cyclic: Record<string, unknown> = { id: 1, items: [{ token: 'b' }] };
            cyclic.self = cyclic;

            redactor([{ token: 'a', items: [{ token: 'a' }] }, { id: 2 }]);

            expect(redactor(cyclic)).toBe('{"id":1,"items":[{"token":"***"}],"self":"***"}');
            expect(cyclic).toStrictEqual({ id: 1, items: [{ token: 'b' }], self: cyclic });
        });

        it('redacts when one wildcard selector covers what another one censors', () => {
            const value = { a: [{ token: 'x' }], items: { token: { token: 1 } } };

            expect(RedactionUtils.compileRedactor(['*.*.token', '*.token'])(value)).toBe('{"a":[{"token":"***"}],"items":{"token":"***"}}');
        });

        it('does not modify a value that JSON cannot represent when selectors overlap', () => {
            const value: Record<string, unknown> = { items: { token: { token: 1 } } };
            value.self = value;
            const redactor = RedactionUtils.compileRedactor(['self', '*.*.token', '*.token']);

            expect(redactor(value)).toBe('{"items":{"token":"***"},"self":"***"}');
            expect(value).toStrictEqual({ items: { token: { token: 1 } }, self: value });
        });

        it.each([
            ['*.*.a.a', { x: { y: { a: { a: 's', b: 1 } } } }, '{"x":{"y":{"a":{"a":"***","b":1}}}}'],
            ['*.*.*.a.a', { x: { y: { z: { a: { a: 's', b: 1 } } } } }, '{"x":{"y":{"z":{"a":{"a":"***","b":1}}}}}'],
            ['*.a.*.a.a', { x: { a: { y: { a: { a: 's', b: 1 } } } } }, '{"x":{"a":{"y":{"a":{"a":"***","b":1}}}}}'],
            ['a.*.*.a.a', { a: { x: { y: { a: { a: 's', b: 1 } } } } }, '{"a":{"x":{"y":{"a":{"a":"***","b":1}}}}}'],
            ['*.a.*.*', { a: 1, x: { a: [['s'], [2]], b: 1 } }, '{"a":1,"x":{"a":[["***"],["***"]],"b":1}}'],
            ['*[*].a.*.b', { x: [{ a: [{ b: 's' }], b: 1 }] }, '{"x":[{"a":[{"b":"***"}],"b":1}]}']
        ])('redacts what %s names', (selector, value, expected) => {
            expect(RedactionUtils.compileRedactor([selector])(value)).toBe(expected);
        });

        it('keeps what lies above the level that several wildcards name', () => {
            const redactor = RedactionUtils.compileRedactor(['*.*.*']);

            expect(redactor({ a: 1, b: [2], c: { d: { e: 's' } } })).toBe('{"a":1,"b":[2],"c":{"d":{"e":"***"}}}');
        });

        it.each(['$id', 'größe', 'a[0].b', 'a[*].b', '*["x-y"].b', "['x.y']", '[0][1]'])('accepts the selector %s', (selector) => {
            expect(RedactionUtils.compileRedactor([selector])({ id: 1 })).toBe('{"id":1}');
        });

        it.each(['', ' a', 'x-y', 'a*', '**.a', 'a.', 'a..b', 'a[]', 'a[b]', 'a.["b"]', '["a]b"]', '["a\\"b"]'])('refuses the selector "%s" instead of matching nothing', (selector) => {
            expect(() => RedactionUtils.compileRedactor(['id', selector])).toThrow();
        });

        it('keeps a property named restore', () => {
            const redactor = RedactionUtils.compileRedactor(['token']);

            expect(redactor({ token: 'x', restore: 'y' })).toBe('{"token":"***","restore":"y"}');
        });

        it('serialises a BigInt or a cycle only when it is censored', () => {
            const redactor = RedactionUtils.compileRedactor(['token', 'node.parent']);
            const node: Record<string, unknown> = { id: 1 };
            node.parent = node;

            expect(redactor({ id: 1, token: 1n, node })).toBe('{"id":1,"token":"***","node":{"id":1,"parent":"***"}}');
            expect(redactor({ id: 1n, token: 1n })).toBe('[[ UNSERIALIZABLE ]]');
            expect(redactor({ token: 1n, list: [node] })).toBe('[[ UNSERIALIZABLE ]]');
        });

        it('ignores the case of root names in a value that JSON cannot represent', () => {
            const redactor = RedactionUtils.compileRedactor(['authorization'], { caseInsensitiveRoot: true });

            expect(redactor({ Authorization: 1n, id: 1 })).toBe('{"Authorization":"***","id":1}');
        });

        it('returns [[ UNSERIALIZABLE ]] when a selected getter throws', () => {
            const value = {
                get token(): string {
                    throw new Error('not available');
                }
            };

            expect(RedactionUtils.compileRedactor(['token'])(value)).toBe('[[ UNSERIALIZABLE ]]');
        });

        it('serialises a function like any value without a JSON form', () => {
            const value = (): number => 1;

            expect(RedactionUtils.compileRedactor(['token'])(value)).toBe(String(value));
        });

        it('returns non-JSON and JSON primitive strings unchanged', () => {
            const redactor = RedactionUtils.compileRedactor(['token']);

            expect(redactor('a=1&token=x')).toBe('a=1&token=x');
            expect(redactor('"token"')).toBe('"token"');
            expect(redactor('42')).toBe('42');
            expect(redactor('null')).toBe('null');
            expect(redactor('')).toBe('');
        });

        it('leaves strings untouched when no paths are configured', () => {
            const redactor = RedactionUtils.compileRedactor([]);

            expect(redactor('{ "password": "hunter2" }')).toBe('{ "password": "hunter2" }');
        });

        it('handles recursive array and object references while traversing matching paths', () => {
            const cyclicArray: unknown[] = [];
            cyclicArray.push(cyclicArray);

            const cyclicObject: Record<string, unknown> = {};
            cyclicObject['self'] = cyclicObject;

            const redactor = RedactionUtils.compileRedactor(['payload[0].id', 'node.self.id']);

            expect(redactor({
                payload: cyclicArray,
                node: cyclicObject
            })).toBe('[[ UNSERIALIZABLE ]]');
        });

        it('preserves integers beyond Number.MAX_SAFE_INTEGER in JSON text', () => {
            const redactor = RedactionUtils.compileRedactor(['token']);

            expect(redactor('{"id":1234567890123456789,"token":"x","n":[9007199254740993,1.5,2]}'))
                .toBe('{"id":1234567890123456789,"token":"***","n":[9007199254740993,1.5,2]}');
        });

        it('preserves non-integer and out-of-range numbers in JSON text', () => {
            const redactor = RedactionUtils.compileRedactor(['token']);

            expect(redactor('{"token":"x","price":1234567890123456.78,"rate":0.12345678901234567890,"huge":1e400}'))
                .toBe('{"token":"***","price":1234567890123456.78,"rate":0.12345678901234567890,"huge":1e400}');
        });

        it('serialises JSON text whose wildcard selector ends on a preserved number', () => {
            const redactor = RedactionUtils.compileRedactor(['meta.*']);

            expect(redactor('{"meta":10.50,"id":1}')).toBe('{"meta":10.50,"id":1}');
        });

        it('still redacts an unsafe integer that is itself selected', () => {
            const redactor = RedactionUtils.compileRedactor(['id']);

            expect(redactor('{"id":1234567890123456789}')).toBe('{"id":"***"}');
        });

        it('redacts configured paths inside JSON text held in a Uint8Array (which a Buffer is)', () => {
            const redactor = RedactionUtils.compileRedactor(['password']);
            const text = '{"user":"ada","password":"hunter2"}';

            expect(redactor(new TextEncoder().encode(text))).toBe('{"user":"ada","password":"***"}');
        });

        it('decodes binary input as text when no paths are configured', () => {
            const redactor = RedactionUtils.compileRedactor([]);

            expect(redactor(new TextEncoder().encode('plain'))).toBe('plain');
        });
    });
});
