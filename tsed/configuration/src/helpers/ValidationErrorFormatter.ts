import { type AjvErrorObject, defaultErrorFormatter } from '@tsed/ajv';

/** An error that a custom keyword reports may lack `params`. */
type ValidationError = Pick<AjvErrorObject, 'data'> & Partial<Pick<AjvErrorObject, 'params'>>;

/** `tagValue` is the value of a discriminator; `errors` are those that a custom message (`ajv-errors`) stands for. */
const dropValues = (error: ValidationError): void => {
    delete error.data;
    delete error.params?.tagValue;
    (error.params?.errors as ValidationError[] | undefined)?.forEach(dropValues);
};

/**
 * Formats a validation error as Ts.ED does, without the rejected value. Ts.ED calls the formatter last and
 * puts the same error object into the answer, so the value is removed from the object as well.
 */
export const formatValidationError = (error: AjvErrorObject): string => {
    dropValues(error);
    // The type asks for `dataPath`, which the function itself sets.
    return defaultErrorFormatter(error as Parameters<typeof defaultErrorFormatter>[0]).replace(/\. Given value: "undefined"$/, '');
};
