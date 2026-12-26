import { constant, Injectable, injector } from '@tsed/di';
import type { BeforeRoutesInit } from '@tsed/platform-http';
import { ParamTypes } from '@tsed/platform-params';
import { getOperationsStores, JsonParameterStore } from '@tsed/schema';
import { CommonUtils } from '@radoslavirha/utils';

/**
 * Makes the request body required on every route that takes it as a model, unless the parameter has `@Optional()`.
 * Ts.ED treats it as optional, so that a request without a body reaches the handler with `undefined`.
 *
 * It is set in the metadata of the parameter before the routes are built, because both the validation and the OpenAPI
 * document read it there. A parameter for one field of the body, or without a model class (`unknown`, `object`), stays
 * as declared. With `requestValidation.strict` set to `false` nothing changes.
 */
@Injectable()
export class RequiredBodyDefault implements BeforeRoutesInit {
    public $beforeRoutesInit(): void {
        if (!constant<boolean>('requestValidation.strict', true)) {
            return;
        }
        for (const { token } of injector().getProviders('controller')) {
            for (const { target, propertyKey } of getOperationsStores(token).values()) {
                JsonParameterStore.getParams(target, propertyKey)
                    .filter((param) => this.isUndecidedModelBody(param))
                    .forEach((param) => (param.required = true));
            }
        }
    }

    private isUndecidedModelBody(param: JsonParameterStore): boolean {
        return param.paramType === ParamTypes.BODY
            && !param.expression
            && param.isClass
            && CommonUtils.isUndefined(param.parameter.get('required'));
    }
}
