import { posix } from 'node:path';
import { CommonUtils } from '@radoslavirha/utils';
import { LinkClassifier } from './LinkClassifier.js';

/** What a link points at. Whether the target exists is not asked here. */
export type LinkState = 'internal' | 'kb' | 'external' | 'outside-mirror';

/** The folders of a knowledge base repository, each ending in `/`. */
export interface LinkRoots {
    readonly contentRoot: string;
    readonly mirrorRoot?: string;
}

/** The document a link is written in. */
export interface LinkSource {
    /** The document's read id: its path in the repository. */
    readonly id: string;
    readonly roots: LinkRoots;
}

/** A link resolved against the document it is written in. */
export interface ResolvedLink {
    /** The `kb.yaml` id a `kb:` link names; `null` for this knowledge base and for external links. */
    readonly targetKb: string | null;
    /** The target's read id; for an external link, the URL as written. */
    readonly target: string;
    /** The heading after `#`, without it; `null` when there is none (an external URL keeps its own). */
    readonly anchor: string | null;
    readonly state: LinkState;
}

/** Resolves a link target by path work alone, without looking anything up. */
export class LinkResolver {
    /** `null` when the URL names no other document. */
    public static resolve(url: string, source: LinkSource): ResolvedLink | null {
        const link = LinkClassifier.classify(url);

        if (CommonUtils.isNull(link)) {
            return null;
        }

        if (link.kind === 'external') {
            return { targetKb: null, target: link.url, anchor: null, state: 'external' };
        }

        if (link.kind === 'kb') {
            return { targetKb: link.kb, target: link.target, anchor: link.anchor, state: 'kb' };
        }

        return { targetKb: null, ...LinkResolver.resolvePath(link.path, source), anchor: link.anchor };
    }

    /**
     * A path against the document it is written in. `/` starts at the content root; in a mirrored
     * document it starts at that repository's folder, which no relative link may leave.
     */
    private static resolvePath(path: string, { id, roots }: LinkSource): Pick<ResolvedLink, 'target' | 'state'> {
        const mirror = LinkResolver.mirrorFolder(id, roots);
        const target = path.startsWith('/')
            ? posix.join(mirror ?? roots.contentRoot, path)
            : posix.join(posix.dirname(id), path);
        const outside = CommonUtils.notNull(mirror) && !`${target}/`.startsWith(mirror);

        return { target, state: outside ? 'outside-mirror' : 'internal' };
    }

    /** `<mirrorRoot><repo>/` of a mirrored document; `null` for any other. */
    private static mirrorFolder(id: string, { mirrorRoot }: LinkRoots): string | null {
        if (CommonUtils.isUndefined(mirrorRoot) || !id.startsWith(mirrorRoot)) {
            return null;
        }

        const [repository, ...rest] = id.slice(mirrorRoot.length).split('/');

        return CommonUtils.isEmpty(rest) ? mirrorRoot : `${mirrorRoot}${repository}/`;
    }
}
