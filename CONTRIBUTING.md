# Contributing to the Notedis Widget

Thanks for helping improve the Notedis feedback widget. This guide covers the
two most common contributions — code and translations — and how to verify a
change before opening a pull request.

## Getting set up

```sh
git clone https://github.com/Daring-Designs/notedis-widget.git
cd notedis-widget
npm install
npx playwright install chromium   # one-time, for the browser tests
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Validate locales, lint, regenerate language files, bundle `dist/`. |
| `npm run check` | Validate locales and lint only, without writing `dist/`. |
| `npm run lint` | ESLint over `src/` (`no-undef`, `no-import-assign`). |
| `npm run i18n` | Validate and regenerate the language files from `locales/`. |
| `npm test` | Build, then run the Playwright browser tests. |

`dist/` is committed, because packages installed from npm and Packagist serve it
directly. Always run `npm run build` and commit the result with your change.

## How the widget is built

The widget is authored as ES modules in `src/` and bundled by Vite into a
minified IIFE at `dist/js/widget.js`. Pinned-comment mode is a second entry,
`dist/js/widget-pins.js`, loaded only on sites that use it. The stateful UI lives
in `src/widget-core.js`; self-contained pieces live in `src/modules/`.

The widget loads nothing from a third-party CDN. A host sets `assetBaseUrl` and
the widget resolves its languages, pinned-comment mode, `ua-parser-js` and
`modern-screenshot` from there. Keep it that way: never add a runtime fetch to an
external host. The browser tests fail a change that leaks a request to another
origin.

## Adding or improving a translation

Translations are the easiest way to contribute, and you do not need to touch any
JavaScript.

1. **English is the source of truth.** `locales/en.json` lists every message key
   and its English text. Every other locale must have exactly the same keys.

2. **To add a language**, copy `locales/en.json` to `locales/<code>.json` (for
   example `locales/it.json` for Italian), then translate each value. Keep the
   keys and any `{placeholders}` unchanged — translate only the text.

3. **To fix or improve an existing language**, edit its `locales/<code>.json`.

4. **Register the language name** (optional but preferred): add your code to the
   `languageNames` map in `i18n.mjs` so it shows with its native name.

5. **Validate and build**:

   ```sh
   npm run build
   ```

   The build fails if a locale is missing a key, has a key English does not, or
   has an empty value — so a half-finished translation cannot ship. It also
   regenerates `src/lang/<code>.js` and `dist/js/<code>.json`; commit those along
   with your JSON.

6. **Match the register.** Follow the existing wording's level of formality
   (for example *du*/*Sie*, *tú*/*usted*, *je*/*u*) and punctuation style,
   including the apostrophe form already used in that file.

Several locales (`de`, `es`, `fr`, `nl`, `pt`) include machine-translated keys
that are awaiting native review — corrections from native speakers are very
welcome.

## Changing the widget

- Author changes in `src/`. Run `npm run lint` as you go; `no-undef` catches a
  reference to something that moved to another module.
- Add or update a Playwright test in `test/` for any behaviour change. Tests read
  wording from the locale files — do not hardcode copy in an assertion.
- Run `npm test` (which builds first) and make sure all tests pass against the
  minified output.
- Keep `widget.js` and `widget-pins.js` self-contained: no external runtime
  requests, and English must remain a complete fallback for every key.

## Opening a pull request

- One focused change per PR.
- Include the rebuilt `dist/` in the commit.
- Describe what changed and how you verified it. CI runs the build, lint and
  browser tests on every PR.

## Reporting bugs and vulnerabilities

Open an issue for bugs. For anything security-sensitive, follow
[SECURITY.md](SECURITY.md) instead of filing a public issue.
