---
name: using-nginx-runtime
description: Use when writing or changing the Dockerfile, nginx.conf or nginx.conf.template of a browser app that nginx serves, adding a health probe, security headers or a base path to it, or debugging a container that stops at the start, a probe that gets a web page, a missing header or a wrong redirect - in any repo that depends on @radoslavirha/nginx-runtime. Says how the files get into the image and what the configuration of the app has to do itself.
---

# Using @radoslavirha/nginx-runtime

`node_modules/@radoslavirha/nginx-runtime/README.md` has the files, the lines for the `Dockerfile` and the reasons.

## Set up an app

1. Copy both folders into the image, the hooks with `--chmod=755`. nginx skips a hook that is not executable, with one line in
   the log and without an error.
2. Install `jq` in the image. The hook for `config.json` needs it and stops every start without it.
3. Include both snippets inside `server { … }`, in `nginx.conf` **and** `nginx.conf.template`.
4. Declare the IPv4 and the IPv6 listener in both files.

## What the app's own nginx file has to do

- **Serve `config.json` with an exact `location`** before the one for the app, and with `=404` as fallback. Otherwise a missing
  file is answered with the app, and the browser gets a web page instead of JSON.
- **Answer a missing file under `assets/` with 404,** not with `index.html`. After an update a cached page asks for old names,
  and the browser refuses a web page as script.
- **Put a long cache time on `assets/` only,** and without `always`: a 404 would be kept as well. `index.html` gets
  `no-cache`, `config.json` gets `no-store`.
- **Write `${NGINX_BASE_PATH}/`** where the root of the app is meant. The hook has taken the slash off the end already.
- **Set `absolute_redirect off`** behind a proxy. Otherwise a redirect names the port inside the container.

## Leave alone

- **No rules of an app in a hook.** Whether `config.json` has the right keys is checked by the validator of the app, before the
  container starts.
- **No value of `config.json` in the log,** also not in an error.
- **No second `add_header` for what the snippet sends.** To allow a frame, leave the snippet out and set all headers in the
  app.

## Check it

Start the image and look, because `nginx -t` finds none of this:

```bash
curl -s  localhost:8080/healthz              # ok
curl -sI localhost:8080/ | grep -i x-content # nosniff
curl -sI localhost:8080/config.json          # application/json
curl -sI localhost:8080/assets/missing.js    # 404
```
