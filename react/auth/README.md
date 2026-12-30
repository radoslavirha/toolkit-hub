---
type: component
component: "@radoslavirha/react-auth"
description: "Login for browser apps in React: OIDC authorization-code with PKCE against Authentik."
tags: [react, ui, auth, authentik]
---

# @radoslavirha/react-auth

Login for browser apps in React. `AuthConfigSchema` validates the `auth` block of a UI's `config.json`,
`createAuthClient(config.auth)` builds the client, `AuthProvider` / `useAuth` carry the session and
`AuthCallback` is the callback route.

The `auth` block is required: a config without it fails to parse. `AuthConfigSchema` says what each key
is for.

The app is a public client with PKCE. The access token is held in memory only, so a reload asks Authentik
again, with a redirect that shows the user nothing (`prompt=none`).

The package has no build output. It exports its TypeScript source, and the app's Vite compiles it.

## Installation

```bash
pnpm --filter YOUR_UI add @radoslavirha/react-auth @radoslavirha/react-runtime react
```

The [root README](../../README.md#installation) has the registry set-up.

## Usage

```tsx
import { AuthCallback, AuthProvider, createAuthClient, useAuth } from '@radoslavirha/react-auth';

const client = createAuthClient(config.auth);

<AuthProvider client={client}>
    <App />
</AuthProvider>

// the route of `redirectUri`
const CallbackPage = () => <AuthCallback navigate={useNavigate()} defaultPath="/" />;

// anywhere below the provider
const { state, username, login, logout, getAccessToken } = useAuth();
```

## Session

- **Never an iframe.** Authentik answers with `X-Frame-Options: DENY`, so `automaticSilentRenew` of
  oidc-client-ts cannot work. A `302` still passes through a frame, so an iframe seems to work until
  Authentik renders a page.
- **Renewal reloads the page,** one minute before the token expires. The address comes back, with the query
  string and the part after `#`, and Back still leads to the page before. Unsaved form state is lost.
- **A token has to live longer than a minute,** the time it is renewed ahead of its end. A shorter one ends
  on the sign-in page. There is no upper limit.
- **An expired token is never sent:** `getAccessToken()` returns `undefined` instead.
- **Two renewals in a row that return an already expired token end on the sign-in page.** The cause is
  a browser clock ahead of the identity provider, and without the limit it would redirect forever.
- **A `401` from an API is `unauthenticated` and a `403` is `forbidden`** in the status model of
  [`@radoslavirha/react-runtime`](../runtime/README.md), not a healthy backend.
- **`AuthCallback` takes `navigate` as a prop,** because not every UI has a router. The client comes from
  the `AuthProvider` around it.
- **The callback route is the path of `redirectUri`.** The app mounts `AuthCallback` there. A page load
  counts as the way back from the login only with a `state` next to `code` or `error`, so a page of the app
  can use those two names in its own address, but not together with `state`.
