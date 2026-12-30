import { createViteServer, parseAst } from 'vitest/node';
import { describe, expect, it } from 'vitest';
import { DecoratorMetadataFilter } from './DecoratorMetadataFilter.js';

type AstNode = Parameters<typeof DecoratorMetadataFilter.ignoreNode>[0];

/**
 * Compiles TypeScript the way Vitest does before it measures coverage, so that a compiler which writes the metadata in
 * another form fails here.
 */
async function compile(source: string): Promise<string> {
    const server = await createViteServer({
        configFile: false,
        logLevel: 'silent',
        server: { middlewareMode: true, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
        oxc: { decorator: { legacy: true, emitDecoratorMetadata: true } },
        plugins: [{
            name: 'virtual-source',
            enforce: 'pre',
            resolveId: id => id.startsWith('/virtual/') ? id : undefined,
            load: id => id === '/virtual/source.ts' ? source : id.startsWith('/virtual/') ? 'export {}' : undefined
        }]
    });

    try {
        const result = await server.environments.ssr.transformRequest('/virtual/source.ts');
        return result?.code ?? '';
    } finally {
        await server.close();
    }
}

/**
 * The conditionals and `||` of the code, split by what the filter says about them.
 */
function branches(code: string): { ignored: string[]; reported: string[] } {
    const result: { ignored: string[]; reported: string[] } = { ignored: [], reported: [] };

    const visit = (value: unknown): void => {
        if (Array.isArray(value)) {
            value.forEach(visit);
        } else if (typeof value === 'object' && value !== null) {
            const node = value as AstNode;

            if (node.type === 'ConditionalExpression' || node.type === 'LogicalExpression') {
                const text = code.slice(node.start, node.end);

                if (DecoratorMetadataFilter.ignoreNode(node, 'branch') === 'ignore-this-and-nested-nodes') {
                    result.ignored.push(text);
                    return;
                }
                result.reported.push(text);
            }
            Object.values(value).forEach(visit);
        }
    };

    visit(parseAst(code).body);
    return result;
}

describe('DecoratorMetadataFilter', () => {
    describe('ignoreNode', () => {
        it('ignores the metadata of decorated constructors, properties and methods', async () => {
            const code = await compile(`
                import { Decorator, Token } from '/virtual/tokens.ts';

                @Decorator()
                export class Service {
                    @Decorator() private readonly property!: Token;

                    constructor(private readonly parameter: Token) {}

                    @Decorator() method(argument: Token): Promise<void> { return Promise.resolve(); }
                }
            `);

            const { ignored, reported } = branches(code);

            expect(code.match(/typeof \S+ === "undefined"/g)).toHaveLength(4);
            expect(ignored).toHaveLength(4);
            expect(reported).toStrictEqual([]);
        });

        it('ignores the metadata of a type from a namespace', async () => {
            const code = await compile(`
                import { Decorator } from '/virtual/tokens.ts';
                import * as Tokens from '/virtual/tokens.ts';

                export class Service {
                    @Decorator() private readonly near!: Tokens.Token;
                    @Decorator() private readonly far!: Tokens.Group.Token;
                }
            `);

            const { ignored, reported } = branches(code);

            expect(ignored).toHaveLength(2);
            expect(ignored.every(text => text.includes('||'))).toBe(true);
            expect(reported).toStrictEqual([]);
        });

        it('reports the conditionals of a decorated class itself', async () => {
            const code = await compile(`
                import { Decorator, Token } from '/virtual/tokens.ts';

                @Decorator({ name: process.env.NAME || 'default' })
                export class Service {
                    constructor(private readonly token: Token) {}

                    get(value?: string): unknown { return typeof value === 'undefined' ? this.token : value; }
                }
            `);

            const { ignored, reported } = branches(code);

            expect(ignored).toHaveLength(1);
            expect(reported).toHaveLength(2);
        });

        it.each([
            ['another fallback', 'typeof Token === "undefined" ? Default : Token'],
            ['another value than the tested one', 'typeof Token === "undefined" ? Object : Other'],
            ['another member than the tested one', 'typeof Group.Token === "undefined" ? Object : Group.Other'],
            ['a call in place of a reference', 'typeof read() === "undefined" ? Object : read()'],
            ['another comparison', 'typeof Token !== "undefined" ? Object : Token'],
            ['another type', 'typeof Token === "string" ? Object : Token'],
            ['a test without typeof', 'Token === "undefined" ? Object : Token'],
            ['a test of two unrelated values', 'typeof Other === "undefined" || typeof Group.Token === "undefined" ? Object : Group.Token'],
            ['a test with &&', 'typeof Group === "undefined" && typeof Group.Token === "undefined" ? Object : Group.Token']
        ])('reports a conditional with %s', (_name, code) => {
            const { ignored, reported } = branches(code);

            expect(ignored).toStrictEqual([]);
            expect(reported[0]).toBe(code);
        });

        it('leaves statements and functions alone', () => {
            const [statement] = parseAst('typeof Token === "undefined" ? Object : Token').body;
            const node = (statement as Extract<AstNode, { type: 'ExpressionStatement' }>).expression as AstNode;

            expect(DecoratorMetadataFilter.ignoreNode(node, 'branch')).toBe('ignore-this-and-nested-nodes');
            expect(DecoratorMetadataFilter.ignoreNode(node, 'statement')).toBeUndefined();
            expect(DecoratorMetadataFilter.ignoreNode(node, 'function')).toBeUndefined();
        });
    });
});
