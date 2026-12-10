import { describe, expect, it } from 'vitest';
import { LinkClassifier } from './LinkClassifier.js';

describe('LinkClassifier', () => {
    describe('classify', () => {
        it('keeps a URL with a scheme as written', () => {
            expect([
                LinkClassifier.classify('https://github.com/o/r/blob/main/README.md#x'),
                LinkClassifier.classify('mailto:jdoe@example.com'),
                LinkClassifier.classify('//example.com/a')
            ]).toStrictEqual([
                { kind: 'external', url: 'https://github.com/o/r/blob/main/README.md#x' },
                { kind: 'external', url: 'mailto:jdoe@example.com' },
                { kind: 'external', url: '//example.com/a' }
            ]);
        });

        it('takes the knowledge base and read id of a `kb:` link', () => {
            expect(LinkClassifier.classify('kb:development/mirror/homelab-apps/README.md#use'))
                .toStrictEqual({ kind: 'kb', kb: 'development', target: 'mirror/homelab-apps/README.md', anchor: 'use' });
        });

        it('splits a path from its query and anchor, decoded', () => {
            expect(LinkClassifier.classify(' ./my%20b.md?plain=1#a%20b '))
                .toStrictEqual({ kind: 'path', path: './my b.md', anchor: 'a b' });
        });

        it('keeps a value that is not valid percent-encoding as written', () => {
            expect(LinkClassifier.classify('100%.md#')).toStrictEqual({ kind: 'path', path: '100%.md', anchor: null });
        });

        it('returns null when the URL names no other document', () => {
            expect(['', '#why', '?plain=1'].map((url) => LinkClassifier.classify(url))).toStrictEqual([null, null, null]);
        });
    });
});
