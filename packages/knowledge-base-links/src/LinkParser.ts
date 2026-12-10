import { CommonUtils } from '@radoslavirha/utils';
import type { Nodes, Resource, Root } from 'mdast';
import { type Extension, fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';

/** A link or a link definition as written in a markdown document. */
export interface MarkdownLink {
    readonly type: 'link' | 'definition';
    readonly url: string;
    /**
     * Where the whole node (`[text](url)`, `[ref]: url`) starts in the parsed string; `null` for
     * the rare bare autolink the parser gives no position.
     */
    readonly start: number | null;
    /** Where the node ends, exclusive; `null` together with `start`. */
    readonly end: number | null;
    /**
     * Where the destination is written, without angle brackets and as typed, so it can differ from
     * the decoded `url`; `end` is exclusive. `null` for an empty destination and for autolinks.
     */
    readonly destination: { readonly start: number; readonly end: number } | null;
}

const BYTE_ORDER_MARK = '﻿';

/** Parses GitHub-flavoured markdown and lists its links. Frontmatter is split off before this. */
export class LinkParser {
    public static parse(markdown: string): Root {
        return LinkParser.read(markdown);
    }

    /**
     * Markdown links, autolinks and link definitions, in document order. Images, code and HTML
     * are not links, and neither is a definition only images use.
     */
    public static links(markdown: string): MarkdownLink[] {
        // The parser counts offsets from after a byte order mark.
        const shift = markdown.startsWith(BYTE_ORDER_MARK) ? BYTE_ORDER_MARK.length : 0;
        const links: { link: MarkdownLink; definition?: string }[] = [];
        const linked = new Set<string>();
        const imaged = new Set<string>();
        const destinations = new WeakMap<Resource, { start: number; end: number }>();
        const offset = (value: number | undefined): number | null => CommonUtils.isUndefined(value) ? null : value + shift;
        const visit = (node: Nodes): void => {
            if (node.type === 'link' || node.type === 'definition') {
                const destination = destinations.get(node);

                links.push({
                    link: {
                        type: node.type,
                        url: node.url,
                        start: offset(node.position?.start.offset),
                        end: offset(node.position?.end.offset),
                        destination: CommonUtils.isUndefined(destination)
                            ? null
                            : { start: destination.start + shift, end: destination.end + shift }
                    },
                    definition: node.type === 'definition' ? node.identifier : undefined
                });
            } else if (node.type === 'linkReference') {
                linked.add(node.identifier);
            } else if (node.type === 'imageReference') {
                imaged.add(node.identifier);
            }

            if ('children' in node) {
                node.children.forEach(visit);
            }
        };

        visit(LinkParser.read(markdown, [LinkParser.recordDestinations(destinations)]));

        // A definition only images use is an image's address, not a link.
        return links
            .filter(({ definition }) => CommonUtils.isUndefined(definition) || !imaged.has(definition) || linked.has(definition))
            .map(({ link }) => link);
    }

    private static read(markdown: string, extensions: Extension[] = []): Root {
        return fromMarkdown(markdown, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown(), ...extensions] });
    }

    /** The tree keeps no position for a destination, so it is taken from the token. */
    private static recordDestinations(destinations: WeakMap<Resource, { start: number; end: number }>): Extension {
        const record: NonNullable<Extension['exit']>[string] = function (token) {
            // Replaces the default handler, so it has to set the url as that one does.
            const url = this.resume();
            const node = this.stack[this.stack.length - 1] as Resource;

            node.url = url;
            destinations.set(node, { start: token.start.offset, end: token.end.offset });
        };

        return { exit: { resourceDestinationString: record, definitionDestinationString: record } };
    }
}
