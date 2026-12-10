import { describe, expect, it } from 'vitest';
import { LinkResolver, type ResolvedLink } from './LinkResolver.js';

const NOTE = 'content/notes/a.md';
const MIRRORED = 'mirror/homelab-apps/docs/guide.md';
const ROOTS = { contentRoot: 'content/', mirrorRoot: 'mirror/' };

const resolve = (url: string, id: string = NOTE): ResolvedLink | null => LinkResolver.resolve(url, { id, roots: ROOTS });
const internal = (target: string, anchor: string | null = null): ResolvedLink =>
    ({ targetKb: null, target, anchor, state: 'internal' });

describe('LinkResolver', () => {
    describe('resolve', () => {
        it('resolves `/x` from the content root', () => {
            expect(resolve('/specs/x/spec.md#why')).toStrictEqual(internal('content/specs/x/spec.md', 'why'));
        });

        it('resolves a relative link against the document, decoded and normalised', () => {
            expect(['../specs/my%20spec.md', './b.md?plain=1#a%20b', 'c.md'].map((url) => resolve(url))).toStrictEqual([
                internal('content/specs/my spec.md'),
                internal('content/notes/b.md', 'a b'),
                internal('content/notes/c.md')
            ]);
        });

        it('resolves a link of a mirrored document inside its repository folder', () => {
            expect(['../README.md', '/AGENTS.md'].map((url) => resolve(url, MIRRORED))).toStrictEqual([
                internal('mirror/homelab-apps/README.md'),
                internal('mirror/homelab-apps/AGENTS.md')
            ]);
        });

        it('marks a mirrored link that climbs above its repository folder as outside-mirror', () => {
            expect(resolve('../../homelab/README.md', MIRRORED))
                .toStrictEqual({ targetKb: null, target: 'mirror/homelab/README.md', anchor: null, state: 'outside-mirror' });
        });

        it('keeps a document directly under the mirror root inside the mirror root', () => {
            expect(resolve('/b.md', 'mirror/index.md')).toStrictEqual(internal('mirror/b.md'));
        });

        it('resolves from the content root when no mirror root is configured', () => {
            expect(LinkResolver.resolve('/b.md', { id: MIRRORED, roots: { contentRoot: 'content/' } }))
                .toStrictEqual(internal('content/b.md'));
        });

        it('takes the read id of a `kb:` link as is', () => {
            expect(resolve('kb:development/mirror/homelab-apps/README.md#use'))
                .toStrictEqual({ targetKb: 'development', target: 'mirror/homelab-apps/README.md', anchor: 'use', state: 'kb' });
        });

        it('keeps an external URL as the target', () => {
            expect(resolve('https://github.com/o/r/blob/main/README.md#x')).toStrictEqual({
                targetKb: null,
                target: 'https://github.com/o/r/blob/main/README.md#x',
                anchor: null,
                state: 'external'
            });
        });

        it('returns null for a link to a heading of the same document', () => {
            expect(resolve('#why')).toBeNull();
        });
    });
});
