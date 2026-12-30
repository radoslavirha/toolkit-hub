---
name: using-react-auth
description: Use when adding a login to a React app, changing its callback route, sign-in page, logout or session renewal, sending the access token to an API, or debugging a redirect loop, an endless "Loading", a lost page after renewal or a session that survives the logout - in any repo that depends on @radoslavirha/react-auth. Says how the parts fit together and what has to be checked in a real browser before such a change counts as working.
---

# Using @radoslavirha/react-auth

`node_modules/@radoslavirha/react-auth/README.md` has the parts and how a session behaves.

## Wire the app

- **Create the client once per page load,** with `useMemo` or outside the components. It holds the session in memory, so a
  new client has none.
- **Mount the callback route outside the gate** that asks for a login, and inside `AuthProvider`. It is how somebody becomes
  signed in. Behind the gate the app says "Loading" forever.
- **Pass `basePath` to `AuthCallback`** when the router has a basename. Otherwise each renewal ends on a page that does not
  exist.
- **Render neither the app nor the sign-in page while `state` is `loading`.** The page may be about to leave for the
  identity provider, and either one would flash.
- **Ask `getAccessToken()` before each request.** Do not keep the token: it is replaced on each renewal.
- **A `401` starts no login.** Report it as API status and let the user decide. A login started by an answer of the API can
  loop.
- **`roles` decides what the app shows,** never what is allowed. The API checks that.

## Do not change

- **No iframe,** so no `automaticSilentRenew`, no `monitorSession` and no hidden frame of your own. They seem to work until
  the identity provider renders a page.
- **No token in `localStorage` or `sessionStorage`.** One injected script could read it there.
- **No second "log out of this app only".** With a live session at the identity provider the next load signs the user in
  again.

## Check it in a browser

**Unit tests cannot see redirects, framing, cookies or the identity provider.** Do not call a change of the login "fixed" or
"verified" before it ran in a browser against a real one. If that is not possible, say what is not verified.

1. **Open the app without a session.** The sign-in page appears and stays. No loop, no "Loading" that never ends.
2. **Sign in.** The app shows the user, after one way back to the callback route.
3. **Reload.** Still signed in, without typing.
4. **Look into `localStorage`.** An `oidc.<state>` entry during the login is fine. An entry with a token is a bug.
5. **Log out.** The app shows the sign-in page, and the session at the identity provider has ended too: an authorize
   request with `prompt=none` has to answer `login_required` and no code.
6. **Renew.** Do not wait for it: move the clock of the page to a minute before the token ends. The renewal is a
   `prompt=none` request of the page itself, the user stays signed in, and lands on the page they were on. Start from a
   detail page, because on the home page a wrong return path does not show.
7. **Let the renewal fail** with `login_required`. The sign-in page appears, and no request with the old token follows.
8. **Read the console.** A refused frame shows up only there. A `400` at each login means that the code was exchanged
   twice.

With Playwright, record navigations like this before the first page opens:

```ts ignore
const hops: string[] = [];
page.on('request', (r) => r.isNavigationRequest() && r.frame() === page.mainFrame() && hops.push(r.url()));

const frames: string[] = [];
page.on('framenavigated', (f) => f !== page.mainFrame() && frames.push(f.url()));

await page.clock.install({ time: new Date() });
// after the login, for a token of 30 minutes:
await page.clock.fastForward('29:10');
```

- **Count the requests to the identity provider in `hops`.** One per load is healthy, more of them are a loop, even when it
  ends. Do not use `framenavigated` for it: it does not fire for an answer that only redirects.
- **`frames` has to stay empty.**
