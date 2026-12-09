# CLAUDE.md

Guidance for AI assistants and contributors working in this repository. Read it
before changing anything; it captures the invariants that are easy to break and
not obvious from a single file.

## What this is

The [Notedis](https://notedis.com) visual-feedback widget as a standalone,
self-hostable package. It is the single source for the widget used by the
notedis.com app and the Craft and Statamic integrations (the WordPress plugin
still ships its own copy). The widget
is a plain browser IIFE that injects UI into any host page, captures and
annotates a screenshot (or drops a pin), and POSTs a ticket to the Notedis API.

## Hard rules (do not break these)

1. **No third-party CDN or cross-origin asset load.** The widget must fetch its
   languages, pinned-comment mode, `ua-parser-js` and `modern-screenshot` only
   from `assetBaseUrl` (which defaults to `apiUrl`). Never add a runtime request
   to another host. A test (`self-hosts every asset…`) fails any leak.

2. **Escape data that reaches the DOM.** Use `h(key)` for anything going into an
   `innerHTML` template; `t(key)` does **not** escape and is for `textContent`
   only. Run any URL from the API through a scheme check (http/https/mailto)
   before putting it in an `href`, and `escapeHtml()` it in an attribute. Site
   metadata from `/api/site/status` and pin fields from visitors are untrusted.
   The security regression tests cover the known sinks — keep them green.

3. **English stays a complete fallback.** `locales/en.json` is the source of
   truth and must contain every key. `t()` falls back to English, so a missing
   key in another locale degrades gracefully, but English itself must be whole.

4. **Keep the two entries self-contained.** `widget.js` and `widget-pins.js` are
   separate IIFEs; pins is loaded lazily and receives everything it needs from
   the widget through the `api` object (including `api.t`). Don't make pins
   depend on globals the widget doesn't pass it.

## Architecture

```
src/
  widget-core.js        the widget: config, i18n (t/h), the launcher, the modal,
                        screenshot capture, the annotation canvas, submit. Holds
                        the shared mutable state (language, siteLabels, siteFields,
                        screenshotData, …) as module-level `let`s. Exports boot().
  widget.entry.js       imports boot() and calls it — the Vite entry.
  widget-pins.js        pinned-comment mode, a standalone IIFE loaded on demand.
  modules/
    color.js            readableInkOn() + colour validation (pure).
    browser-info.js     ua-parser loading + getBrowserInfo (factory over config).
locales/<code>.json     the editable translations; en.json is the source of truth.
lib/                    the vendored MIT libraries (ua-parser, modern-screenshot).
dist/                   the built, committed output consumers serve.
```

`build.mjs` is the only supported way to produce `dist/`. It: validates the
locales (`i18n.mjs`), lints `src/`, regenerates `src/lang/<code>.js` and emits
every locale as `dist/js/<code>.json`, copies the vendored libraries, then runs
Vite once per entry to produce the minified IIFEs.

## i18n contract

- `locales/en.json` is the source of truth. Every other locale must have exactly
  the same keys; `npm run build` fails otherwise.
- The widget imports `en.json` directly, so English is in the bundle. The build
  also writes `dist/js/en.json` and the other locales as JSON. **The Notedis app
  reads these `<code>.json` files** — do not remove them or rename the keys
  without updating the app.
- To add or fix a translation, edit `locales/<code>.json` and run `npm run build`.
  See CONTRIBUTING.md.

## State and the module split

The stateful UI lives in one module (`widget-core.js`) on purpose. If you extract
more modules, remember: a bundler turns an identifier left behind in another
module into an implicit global that fails only at runtime on some untested path.
ESLint `no-undef` is the gate that catches this — keep `npm run lint` clean. A
`let` may only leave its module if another module reassigns it; prefer passing a
factory its dependencies (see `browser-info.js`) over sharing mutable bindings.

## Working on it

```sh
npm install
npx playwright install chromium   # one-time
npm test                          # builds, then runs the browser tests
```

Always run `npm test` (not `npx playwright test` — that skips the rebuild and can
run against a stale `dist/`). Add or update a Playwright test for any behaviour
change, and read expected wording from the locale files — never hardcode copy in
an assertion. Commit the rebuilt `dist/` with your change; CI fails if it is
stale.

## Going public / releasing

Land every change through a pull request against `main`; don't push to `main`
directly. Include the rebuilt `dist/` and keep CI green.

Publishing is maintainer-only — a contributor cannot publish, and should not try.
Releases go to npm (`@daringdesigns/notedis-widget`) and Packagist
(`daringdesigns/notedis-widget`), both owned by the maintainer, and are cut from
a git tag. A PR should not bump the version or add a tag; the maintainer bumps
`package.json`, updates `CHANGELOG.md`, and tags `vX.Y.Z` when cutting a release.
Note new user-facing changes under an `## [Unreleased]` heading in the changelog
so the maintainer can roll them into the next version.

## Releasing

Pushing a `vX.Y.Z` tag runs `.github/workflows/release.yml`, which builds, tests,
checks the tag matches `package.json`, publishes to npm, and refreshes Packagist.
To cut a release: bump `package.json`, update `CHANGELOG.md`, commit, then
`git tag vX.Y.Z && git push origin vX.Y.Z`. The workflow needs two repo secrets —
`NPM_TOKEN` (npm automation token) and, optionally, `PACKAGIST_TOKEN` (otherwise a
GitHub webhook can refresh Packagist instead).
