/**
 * Returns helmet directives to allow swagger-ui to work.
 */
export const getHelmetDefaultDirectives = () => ({
    defaultSrc: [`'self'`],
    styleSrc: [`'self'`, `'unsafe-inline'`],
    imgSrc: [`'self'`, 'data:'],
    scriptSrc: [`'self'`, `'unsafe-inline'`]
});
