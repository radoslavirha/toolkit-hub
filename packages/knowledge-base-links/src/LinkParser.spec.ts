import { describe, expect, it } from 'vitest';
import { LinkParser } from './LinkParser.js';

const urls = (markdown: string): string[] => LinkParser.links(markdown).map(({ url }) => url);
const written = (markdown: string): string[] =>
    LinkParser.links(markdown).map(({ start, end }) => markdown.slice(start!, end!));

describe('LinkParser', () => {
    describe('parse', () => {
        it('parses a GFM table into a table node', () => {
            const tree = LinkParser.parse(['| a | b |', '| - | - |', '| 1 | 2 |'].join('\n'));

            expect(tree.children[0]?.type).toBe('table');
        });
    });

    describe('links', () => {
        it('lists links and definitions with their offsets, in document order', () => {
            expect(LinkParser.links('See [a](a.md "t").\n\n[r]: b.md')).toStrictEqual([
                { type: 'link', url: 'a.md', start: 4, end: 17 },
                { type: 'definition', url: 'b.md', start: 20, end: 29 }
            ]);
        });

        it('gives offsets into the given string, with a byte order mark and CRLF lines', () => {
            expect(written('﻿# T\r\n\r\n- [a](a.md)\r\n\r\n| [b](b.md) |\r\n| - |')).toStrictEqual(['[a](a.md)', '[b](b.md)']);
        });

        it('finds autolinks, bracketed and bare', () => {
            const markdown = '<https://example.com/a> and https://example.com/b';

            expect(urls(markdown)).toStrictEqual(['https://example.com/a', 'https://example.com/b']);
            expect(written(markdown)).toStrictEqual(['<https://example.com/a>', 'https://example.com/b']);
        });

        it('gives no offsets to an autolink the parser gives no position', () => {
            expect(LinkParser.links('[https://example.com/e')).toStrictEqual([
                { type: 'link', url: 'https://example.com/e', start: null, end: null }
            ]);
        });

        it('lists no image, inline or by reference', () => {
            expect(urls('![a](a.png) ![b][img]\n\n[img]: b.png')).toStrictEqual([]);
        });

        it('keeps a definition that a link and an image both use', () => {
            expect(urls('[a][ref] ![b][ref]\n\n[ref]: b.png')).toStrictEqual(['b.png']);
        });

        it('lists the definition of a reference-style link once', () => {
            expect(urls('[a][ref] and [again][ref]\n\n[ref]: ../b.md')).toStrictEqual(['../b.md']);
        });

        it('ignores a code fence', () => {
            expect(urls('```md\n[a](a.md) https://example.com\n```')).toStrictEqual([]);
        });

        it('ignores an inline code span', () => {
            expect(urls('Write `[a](a.md)` like this.')).toStrictEqual([]);
        });
    });
});
