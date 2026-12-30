---
name: using-react-runtime
description: Use when a React app reads its settings from config.json at runtime, when adding a key to that file or validating it before the start, when an app has to show that its API is down, refuses the user or is back, or when debugging a blank page, a config that is a web page, or a status banner that never goes away - in any repo that depends on @radoslavirha/react-runtime. Says how to share one schema between browser and server and how to report the outcome of requests.
---

# Using @radoslavirha/react-runtime

`node_modules/@radoslavirha/react-runtime/README.md` has the parts, the table of outcomes and the reasons.

## Runtime config

```ts
import { absolutePath, httpUrl, loadRuntimeConfig, stripTrailingSlash } from '@radoslavirha/react-runtime';
import { z } from 'zod';

export const RuntimeConfigSchema = z.object({
    apiBaseURL: httpUrl().transform(stripTrailingSlash).describe('Base URL of the API.'),
    basePath: absolutePath().default('/').describe('Path the app is served at.')
});

export type RuntimeConfig = z.infer<typeof RuntimeConfigSchema>;

export const loadConfig = (): Promise<RuntimeConfig> => loadRuntimeConfig({ schema: RuntimeConfigSchema });
```

- **Keep the schema in a file without components.** The validator imports the same file and runs in Node.js.
- **Put nothing secret into `config.json`.** Every visitor can read it.
- **Validate before the start as well.** An app that finds the fault in the browser is deployed already. The validator is a
  file of its own that calls `runConfigValidatorCli` from `@radoslavirha/react-runtime/validator`. Never import that path in
  code for the browser.
- **Load first, then render.** When loading is rejected, render the error page with `RuntimeConfigError.hintFor(error)`, and
  not the app with defaults.
- **Keep the `config.json` for development out of the build.** With Vite that is `build.copyPublicDir: false` when `public/`
  holds nothing else. Otherwise a deployment without its file starts with the settings of a laptop.
- **"A web page instead of the file"** means that the server has no `config.json` at that address and answers with the app.
  Look at the rule of the server for the file, or at the `<base href>` when the app lies under a sub-path.

## API status

- **Report in one place,** the function that sends the requests of the app: `report(classifyResponse(response))` after each
  answer, `report(classifyError())` when `fetch` rejects.
- **Do not report a request that the app aborted itself.** It rejects like a failed one and says nothing about the API.
- **`enabled: false` while nobody is signed in.** Otherwise the probe is refused for good, and the banner stays.
- **`recoveryProbe` sends a real request with the token** and resolves `true` only when the answer is good. An anonymous one
  gets `401` and never counts as recovered.
- **`useApiRecoveryCount()` is for a page whose last load failed.** One that loaded fine ignores it, or it drops what the
  user has typed.
- **Do not poll a health endpoint** next to it.
