import fastRedact from 'fast-redact';
import { ArrayUtils, CommonUtils, NumberUtils, ObjectUtils, StringUtils } from '@radoslavirha/utils';

/** A compiled redactor: serialises its input, censoring any configured paths. */
export type RedactorFunction = (value: unknown) => string;

/**
 * Low-level redaction primitives.
 *
 * `fast-redact` builds its redactor with `new Function`, which is expensive.
 * {@link compileRedactor} must therefore be called **once per configuration**
 * (at construction time) and the returned function reused for every value —
 * never per log call. {@link RedactionProfile} does this for you.
 */
export class RedactionUtils {
    /** Replacement written in place of a redacted value. */
    public static readonly REDACTED_VALUE = '***';

    private static readonly UNSERIALIZABLE = '[[ UNSERIALIZABLE ]]';

    /**
     * Serialises a value for logging.
     *
     * @returns Strings unchanged, `undefined` as the literal `'undefined'`, and
     *   everything else JSON-stringified — falling back to `String(value)` when
     *   serialisation yields `undefined` (e.g. symbols), or
     *   `[[ UNSERIALIZABLE ]]` when it throws (e.g. circular references).
     */
    public static stringifyForLog(value: unknown): string {
        if (StringUtils.isString(value)) {
            return value;
        }

        if (CommonUtils.isUndefined(value)) {
            return 'undefined';
        }

        try {
            const serialized = JSON.stringify(value);

            if (StringUtils.isString(serialized)) {
                return serialized;
            }
        } catch {
            return RedactionUtils.UNSERIALIZABLE;
        }

        return String(value);
    }

    /**
     * Compiles path selectors into a reusable redactor. **Expensive — call once
     * and cache the result.**
     *
     * Selector semantics:
     * - `authorization` → a root-level property
     * - `user.password` → an exact nested path
     * - `items.*.token` → wildcard paths
     * - `["set-cookie"]` → bracket notation, **required** for names containing
     *   characters that are not valid identifiers (e.g. a hyphen)
     *
     * For an array at the root the selectors apply to the array and to each object
     * in it, so `authorization` also matches in `[{ "authorization": … }]`.
     *
     * Values are always redacted on a JSON copy, never on the input itself:
     * `fast-redact` censors by assigning in place, which frozen objects,
     * non-writable and getter-only properties silently ignore, and a `toJSON()`
     * method would serialise a different object than the one censored. The
     * copy has exactly the shape the serialiser emits, so every enabled field
     * in it is redacted. The input is never modified.
     *
     * A string input that parses as a JSON object or array is redacted as that
     * value and re-serialised compactly. Any other string — plain text, a raw
     * query string, a JSON primitive — cannot be addressed by path selectors and
     * is returned unchanged; parse such payloads before redacting them.
     * A `Uint8Array` (including `Buffer`) is first decoded as UTF-8 text and then
     * handled as a string.
     *
     * @param redactPaths Selectors to censor. An empty list yields a redactor
     *   that only serialises.
     * @param options `caseInsensitiveRoot` makes root-level selectors match
     *   property names regardless of case (HTTP header names are
     *   case-insensitive), keeping the original spelling in the output.
     *   Nested and wildcard selectors stay exact.
     */
    public static compileRedactor(redactPaths: string[], options: { caseInsensitiveRoot?: boolean } = {}): RedactorFunction {
        if (redactPaths.length === 0) {
            return (value: unknown): string => RedactionUtils.stringifyForLog(RedactionUtils.decodeBinary(value));
        }

        const redactor = fastRedact({
            paths: redactPaths,
            censor: RedactionUtils.REDACTED_VALUE,
            serialize: false,
            strict: false
        });

        const rootNames = options.caseInsensitiveRoot === true ? RedactionUtils.rootNames(redactPaths) : new Set<string>();

        const nonce = globalThis.crypto.randomUUID();
        const placeholder = new RegExp(`"${nonce}(\\d+)"`, 'g');

        return (value: unknown): string => {
            const numbers: string[] = [];
            const decoded = RedactionUtils.decodeBinary(value);
            const copy = RedactionUtils.toWritableCopy(decoded, nonce, numbers);

            // No copy: a primitive, plain text or a value without a JSON form. A selector has nothing to match in it.
            if (copy === decoded) {
                return RedactionUtils.stringifyForLog(decoded);
            }

            // The copy is dropped afterwards, so `redactor.restore` is not needed. It fails when one selector replaced what another one censored.
            for (const root of RedactionUtils.roots(copy)) {
                RedactionUtils.censorRootNames(root, rootNames);
                redactor(root);
            }

            const serialized = RedactionUtils.stringifyForLog(copy);

            if (serialized.includes(`"${nonce}"`)) {
                return RedactionUtils.UNSERIALIZABLE;
            }

            return numbers.length === 0 ? serialized : serialized.replace(placeholder, (_match, index: string) => numbers[Number(index)]);
        };
    }

    /** A `Uint8Array` (including `Buffer`) decoded as UTF-8 text, so JSON held in bytes is redacted like JSON text; any other value as is. */
    private static decodeBinary(value: unknown): unknown {
        return value instanceof Uint8Array ? new TextDecoder().decode(value) : value;
    }

    /** Lowercased property names of the plain (`name`) and bracket (`["name"]`) root-level selectors. */
    private static rootNames(redactPaths: string[]): Set<string> {
        const names = new Set<string>();

        for (const path of redactPaths) {
            const match = /^(?:([A-Za-z_$][\w$]*)|\[(["'])(.+)\2\])$/.exec(path);
            const name = match?.[1] ?? match?.[3];

            if (CommonUtils.notUndefined(name)) {
                names.add(name.toLowerCase());
            }
        }

        return names;
    }

    /** What the selectors start from: the value itself and, when it is an array, each object in it. */
    private static roots(copy: unknown): unknown[] {
        return ArrayUtils.isArray(copy)
            ? [copy, ...copy.filter((item) => ObjectUtils.isObject(item) && !ArrayUtils.isArray(item))]
            : [copy];
    }

    /** Censors, in place, root properties of a writable copy whose lowercased name is in `names`. */
    private static censorRootNames(copy: unknown, names: Set<string>): void {
        if (names.size === 0 || !ObjectUtils.isObject(copy) || ArrayUtils.isArray(copy)) {
            return;
        }

        const record = copy as Record<string, unknown>;

        for (const key of Object.keys(record)) {
            if (names.has(key.toLowerCase())) {
                record[key] = RedactionUtils.REDACTED_VALUE;
            }
        }
    }

    /**
     * A writable copy with the shape the serialiser would emit. Returns the
     * value itself when it has no JSON form, so it serialises as before. A
     * string holding a JSON object or array is parsed, so its paths can be
     * redacted; any other string is returned as is. Number literals of parsed
     * text that a double cannot round-trip are pushed to `numbers` and replaced
     * by a `nonce` placeholder string. A BigInt or a reference back to an
     * enclosing object becomes the `nonce` itself.
     */
    private static toWritableCopy(value: unknown, nonce: string, numbers: string[]): unknown {
        if (StringUtils.isString(value)) {
            return RedactionUtils.parseJsonContainer(value, nonce, numbers);
        }

        return RedactionUtils.copyAsJson(value) ?? RedactionUtils.copyAsJson(value, RedactionUtils.markUnserializable(nonce)) ?? value;
    }

    /** `value` after a round trip through JSON, or `undefined` when JSON cannot represent it. */
    private static copyAsJson(value: unknown, replacer?: (this: unknown, key: string, value: unknown) => unknown): unknown {
        try {
            const serialized = JSON.stringify(value, replacer);

            return StringUtils.isString(serialized) ? JSON.parse(serialized) as unknown : undefined;
        } catch {
            return undefined;
        }
    }

    /** `JSON.stringify` replacer that writes `marker` where `JSON.stringify` would throw: for a BigInt and for a reference to an enclosing object. */
    private static markUnserializable(marker: string): (this: unknown, key: string, value: unknown) => unknown {
        const ancestors: unknown[] = [];

        return function (this: unknown, _key: string, value: unknown): unknown {
            if (typeof value === 'bigint') {
                return marker;
            }

            if (!ObjectUtils.isObject(value)) {
                return value;
            }

            // `this` is the object that holds `value`; whatever comes after it is already written.
            while (ancestors.length > 0 && ancestors.at(-1) !== this) {
                ancestors.pop();
            }

            if (ancestors.includes(value)) {
                return marker;
            }

            ancestors.push(value);

            return value;
        };
    }

    /**
     * The parsed value when `value` is JSON text for an object or array, else `value` itself.
     * A leading byte order mark is not part of the JSON value (RFC 8259 §8.1), so it is ignored.
     */
    private static parseJsonContainer(value: string, nonce: string, numbers: string[]): unknown {
        try {
            const parsed = JSON.parse(
                value.charCodeAt(0) === 0xFEFF ? value.slice(1) : value,
                (_key: string, parsedValue: unknown, context?: { source?: string }) => RedactionUtils.keepNumberText(parsedValue, context, nonce, numbers)
            ) as unknown;

            return ObjectUtils.isObject(parsed) ? parsed : value;
        } catch {
            return value;
        }
    }

    /**
     * `JSON.parse` reviver step that keeps number literals a double cannot round-trip
     * (large integers, high-precision decimals, out-of-range values) as text, so
     * re-serialising writes the original text instead of a rounded value or `null`.
     * The literal is held outside the parsed tree behind a placeholder string:
     * `fast-redact` traverses objects, so a `JSON.rawJSON` object there would be
     * written into by a wildcard selector, and it is frozen.
     */
    private static keepNumberText(value: unknown, context: { source?: string } | undefined, nonce: string, numbers: string[]): unknown {
        const source = context?.source;

        if (NumberUtils.isNumber(value) && StringUtils.isString(source) && JSON.stringify(value) !== source) {
            return `${nonce}${numbers.push(source) - 1}`;
        }

        return value;
    }
}
