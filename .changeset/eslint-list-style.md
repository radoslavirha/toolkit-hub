---
'@radoslavirha/config-eslint': minor
---

`@stylistic/list-style` replaces the rules `array-bracket-spacing` and `object-curly-spacing`, which ESLint Stylistic
deprecated. New with it: the items of an object or array stand either all on one line or each on its own line.
`comma-spacing` is on too. `eslint --fix` corrects both, so run it after the update. Calls, parameters and type parameters
are not checked.

`@stylistic/eslint-plugin` is 6.1.1.
