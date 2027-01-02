import { ArrayUtils, CommonUtils } from '@radoslavirha/utils';
import { Store, decorateMethodsOf, decoratorTypeOf, DecoratorTypes } from '@tsed/core';
import { JsonMap, getJsonMethodStore } from '@tsed/schema';
import type { JsonMethodStore, JsonOperation } from '@tsed/schema';

/**
 * Gives every inherited route of a controller class an endpoint of its own.
 *
 * For an inherited method Ts.ED copies the method store of the parent to the
 * subclass, but the endpoint inside it is copied by reference. The guard would
 * read the options of the parent on such a route, and the middleware and the
 * OpenAPI answers added for the subclass would reach the parent and its other
 * subclasses. So it has to run before anything else decorates the class.
 *
 * On a method it does nothing.
 */
export const separateInheritedEndpoints = (): ClassDecorator & MethodDecorator =>
    ((...args: Parameters<MethodDecorator>) => {
        if (decoratorTypeOf(args) !== DecoratorTypes.CLASS) {
            return;
        }

        const controller = args[0] as unknown as new (...a: unknown[]) => unknown;

        decorateMethodsOf(controller, (_target: object, propertyKey: string | symbol) => {
            const store = Store.fromMethod(controller, propertyKey as string);
            const inherited = store.get('JsonEntityStore') as JsonMethodStore | undefined;

            if (CommonUtils.isNil(inherited) || inherited.target === controller) {
                return;
            }

            store.delete('JsonEntityStore');
            copyEndpoint(inherited, getJsonMethodStore(controller, propertyKey as string) as JsonMethodStore);
        });
    }) as ClassDecorator & MethodDecorator;

/** Copies what the decorators of the parent collected. The parameters are only read, so they stay shared. */
const copyEndpoint = (from: JsonMethodStore, to: JsonMethodStore): void => {
    Object.assign(to, {
        type: from.type,
        children: from.children,
        beforeMiddlewares: [...from.beforeMiddlewares],
        middlewares: [...from.middlewares],
        afterMiddlewares: [...from.afterMiddlewares],
        operation: copyOperation(from.operation)
    });
};

const copyOperation = (from: JsonOperation): JsonOperation => {
    const to = copyMap(from);

    Object.assign(to, { operationPaths: new Map(from.operationPaths) });
    if (!CommonUtils.isNil(from.status)) {
        to.defaultStatus(from.status);
    }
    if (from.isRedirection()) {
        to.setRedirection(from.status);
    }

    return to;
};

/** A copy down to the last map, because decorators add to the responses and their content in place. */
const copyMap = <T extends Map<unknown, unknown>>(from: T): T => {
    const to = Object.assign(new (from.constructor as new () => T)(), from);

    from.forEach((value, key) => {
        if (value instanceof JsonMap) {
            to.set(key, copyMap(value));
        } else {
            to.set(key, ArrayUtils.isArray(value) ? [...value] : value);
        }
    });

    return to;
};
