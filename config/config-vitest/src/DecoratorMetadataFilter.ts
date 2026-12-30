import type { CoverageOptions } from 'vitest/node';

type IgnoreNode = NonNullable<CoverageOptions['ignoreNode']>;
type AstNode = Parameters<IgnoreNode>[0];

/**
 * Keeps one generated expression out of the coverage report: the fallback in decorator metadata.
 *
 * With `emitDecoratorMetadata` the compiler writes `typeof Token === "undefined" ? Object : Token` for the type of a
 * decorated member. A class that a test has loaded exists, so no test can take `Object`. The expression is in no source
 * file, so an ignore comment cannot reach it either.
 *
 * Everything else stays in the report, also a conditional that only looks similar.
 */
export class DecoratorMetadataFilter {
    public static readonly ignoreNode: IgnoreNode = (node, type) => {
        // Nested nodes too: for `Namespace.Token` the condition is an `||`, which is a branch of its own.
        return type === 'branch' && DecoratorMetadataFilter.isFallback(node) ? 'ignore-this-and-nested-nodes' : undefined;
    };

    private static isFallback(node: AstNode): boolean {
        return node.type === 'ConditionalExpression'
            && node.consequent.type === 'Identifier'
            && node.consequent.name === 'Object'
            && DecoratorMetadataFilter.isMissing(node.test, node.alternate);
    }

    /**
     * `typeof Token === "undefined"`, or `typeof Namespace === "undefined" || typeof Namespace.Token === "undefined"`.
     */
    private static isMissing(test: AstNode, token: AstNode): boolean {
        if (test.type === 'LogicalExpression') {
            return test.operator === '||'
                && token.type === 'MemberExpression'
                && DecoratorMetadataFilter.isMissing(test.left, token.object)
                && DecoratorMetadataFilter.isMissing(test.right, token);
        }

        return test.type === 'BinaryExpression'
            && test.operator === '==='
            && test.left.type === 'UnaryExpression'
            && test.left.operator === 'typeof'
            && test.right.type === 'Literal'
            && test.right.value === 'undefined'
            && DecoratorMetadataFilter.isSameReference(test.left.argument, token);
    }

    private static isSameReference(left: AstNode, right: AstNode): boolean {
        if (left.type === 'Identifier') {
            return right.type === 'Identifier' && left.name === right.name;
        }

        return left.type === 'MemberExpression'
            && right.type === 'MemberExpression'
            && DecoratorMetadataFilter.isSameReference(left.property, right.property)
            && DecoratorMetadataFilter.isSameReference(left.object, right.object);
    }
}
