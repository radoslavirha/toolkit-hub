---
name: using-react-ui-kit
description: Use when building or changing a page of a React app with Mantine that shares its look with others - page frame, header, settings menu, sign-in page, error page, status banner, light and dark theme - or when debugging a flash of the wrong theme, unstyled components or a component test that fails in jsdom, in any repo that depends on @radoslavirha/react-ui-kit. Says what comes from the kit, what comes from Mantine and what each app has to add itself.
---

# Using @radoslavirha/react-ui-kit

`node_modules/@radoslavirha/react-ui-kit/README.md` has the components, their props that need a choice, and the theme.

## Kit or Mantine

- **Buttons, fields, tables, dialogs and layout come from `@mantine/core`,** imported directly. The kit wraps none of them.
- **The kit has what every app needs in the same way:** provider, page frame, sign-in page, error page, status messages.
- **Before writing a component,** look whether Mantine has it. One that a single app needs stays in that app.
- **Set no colours by hand.** Take Mantine's props and variables, so that both themes work and the contrast holds.

## What each app adds

- **`UiProvider` around everything,** the error page for a broken configuration included.
- **Its own stylesheet, imported after the kit.** The kit brings the one of Mantine.
- **The theme before the first paint,** in the `<head>` of `index.html`. Without it a reader with the dark theme sees a white
  flash on each load:

```html
<script>
    (function () {
        var theme;
        try { theme = localStorage.getItem('ui.theme'); } catch (e) { /* storage blocked: follow the system */ }
        if (theme !== 'light' && theme !== 'dark') {
            theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        document.documentElement.setAttribute('data-mantine-color-scheme', theme);
    })();
</script>
```

## Traps

- **Pass `session` to `AppShell` only while somebody is signed in.** With it the menu offers **Log out**.
- **Return the promise from `onSignIn` and `onLogout`,** and do not catch it. The kit shows the message when it rejects.
- **Give `ConfigError` its `hint`** (`RuntimeConfigError.hintFor(error)` of `@radoslavirha/react-runtime`). Without it the page
  only says that something unexpected happened.
- **Show no URL, status code or answer of an API on the page.** Log them.
- **In a component test render inside `<UiProvider env="test">`.** Without it dialogs and menus do not appear in jsdom.
