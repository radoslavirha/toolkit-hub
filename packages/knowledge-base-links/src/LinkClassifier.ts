import { CommonUtils, StringUtils } from '@radoslavirha/utils';

/** What a URL says about its target, before it is resolved against any document. */
export type ClassifiedLink =
    /** A URL with a scheme, or starting `//`; kept as written, its anchor included. */
    | { readonly kind: 'external'; readonly url: string }
    /** `kb:<id>/<path>`: a document of the knowledge base with that `kb.yaml` id. */
    | { readonly kind: 'kb'; readonly kb: string; readonly target: string; readonly anchor: string | null }
    /** A path, relative or starting `/`, percent-decoded and without its query. */
    | { readonly kind: 'path'; readonly path: string; readonly anchor: string | null };

const SCHEME = /^[a-z][a-z0-9+.-]*:/i;
const KB_LINK = /^kb:([^/#?]+)\/([^#]+)(?:#(.*))?$/i;

/** Tells external links, `kb:` links and document paths apart. */
export class LinkClassifier {
    /** `null` when the URL names no other document: empty, or a heading or query of the same one. */
    public static classify(url: string): ClassifiedLink | null {
        const href = url.trim();

        if (!StringUtils.isNotEmpty(href) || href.startsWith('#')) {
            return null;
        }

        const kb = KB_LINK.exec(href);

        if (CommonUtils.notNull(kb)) {
            return { kind: 'kb', kb: kb[1], target: LinkClassifier.decode(kb[2]), anchor: LinkClassifier.anchor(kb[3]) };
        }

        if (SCHEME.test(href) || href.startsWith('//')) {
            return { kind: 'external', url: href };
        }

        const [location, ...fragment] = href.split('#');
        const path = LinkClassifier.decode(location.split('?')[0]);

        if (!StringUtils.isNotEmpty(path)) {
            return null;
        }

        return { kind: 'path', path, anchor: LinkClassifier.anchor(fragment.join('#')) };
    }

    private static anchor(fragment: string | undefined): string | null {
        return CommonUtils.notUndefined(fragment) && StringUtils.isNotEmpty(fragment) ? LinkClassifier.decode(fragment) : null;
    }

    /** Percent-decoded; kept as written when it is not valid percent-encoding. */
    private static decode(value: string): string {
        try {
            return decodeURIComponent(value);
        } catch {
            return value;
        }
    }
}
