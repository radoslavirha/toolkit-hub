---
type: component
component: '@radoslavirha/knowledge-base-links'
description: Framework-free parsing and resolution of links between knowledge-base markdown documents.
tags: [knowledge-base, typescript]
---

# @radoslavirha/knowledge-base-links

Parsing and resolution of links between knowledge-base markdown documents. No Ts.ED and no DI,
so a service and a build-time tool can share one set of rules.

## 🤖 Quick Reference for AI Agents

```bash
pnpm --filter YOUR_SERVICE add @radoslavirha/knowledge-base-links
```

| Export | For |
|---|---|
| `LinkParser` | the links and link definitions of a markdown body, with their offsets |
| `LinkClassifier` | telling an external URL, a `kb:` link and a document path apart |
| `LinkResolver` | the target of a link, resolved against the id of the document it is in |

```ts check
import { LinkParser, LinkResolver } from '@radoslavirha/knowledge-base-links';

const source = { id: 'content/notes/a.md', roots: { contentRoot: 'content/', mirrorRoot: 'mirror/' } };

export const targets = LinkParser.links('See <https://example.com/page>.')
    .map(({ url }) => LinkResolver.resolve(url, source));

export const target = LinkResolver.resolve('../b.md#why', source);
// { targetKb: null, target: 'content/b.md', anchor: 'why', state: 'internal' }
```

- Pass the markdown without its frontmatter. Offsets span the whole node, link text included,
  and are `null` for the rare bare autolink the parser gives no position.
- `destination` spans only the destination as typed (`url` is decoded), without angle brackets,
  so it can be replaced in place. It is `null` for an empty destination and for autolinks.
- `resolve` returns `null` for a URL that names no other document, such as `#heading`.
- `/x` starts at the content root; in a document under `<mirrorRoot><repo>/` it starts at that
  folder, and a relative link that leaves it is `outside-mirror`.
- Nothing is looked up: whether a target exists is the caller's question.

## See Also

- [AGENTS.md](../../AGENTS.md) - cross-package guidance
- [@radoslavirha/utils](../utils/README.md) - guards and common operations
