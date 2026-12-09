# Notedis Widget

The [Notedis](https://notedis.com) visual-feedback widget, packaged so any site
can host it. A visitor clicks the launcher, draws on a screenshot of the page or
drops a pin on the exact element, and sends a ticket — with the page URL,
browser, and operating system already attached. The site owner reads and replies
to tickets in their [Notedis](https://notedis.com) dashboard.

It is ideal for client review and QA: the people reviewing a site don't need an
account or any training — they point at the problem, and you get a ticket.

- **Product & sign-up:** <https://notedis.com>
- **Get your site key:** create a site in your [Notedis dashboard](https://notedis.com)
  — each site has a public `siteKey` you pass to the widget.

This repository is the single source for the widget that the notedis.com app, the
Craft plugin, and the Statamic addon build from. (The WordPress plugin ships its
own copy for now.) It carries the widget script, its language files,
pinned-comment mode, and the two helper libraries it needs, so a host serves
everything from its own domain and the widget loads **nothing from a third-party
CDN**.

Both bundled libraries are MIT licensed:

- [UAParser.js](https://github.com/faisalman/ua-parser-js) 1.0.42 — richer
  browser/OS/device details on a ticket.
- [modern-screenshot](https://github.com/qq15725/modern-screenshot) 4.7.0 —
  renders the visible page into the annotated screenshot.

## Quick start

1. Create a site at [notedis.com](https://notedis.com) and copy its `siteKey`.
2. Add two script tags to your page:

   ```html
   <script>
     window.notedisConfig = { siteKey: 'YOUR_SITE_KEY' };
   </script>
   <script src="https://notedis.com/js/widget.js" async></script>
   ```

3. Reload the page — the feedback launcher appears in the corner. Tickets land in
   your [Notedis dashboard](https://notedis.com).

That is the hosted setup. To serve the widget from your own domain instead (no
third-party or cross-origin requests), install the package and
[self-host](#self-hosted-no-third-party-or-cross-origin-requests).

## Install

```sh
npm install @daringdesigns/notedis-widget     # Node / bundler consumers
composer require daringdesigns/notedis-widget  # PHP / Laravel / Statamic / Craft
```

Or copy the `dist` directory into your own public assets (see Self-hosted below).

## What ships

```
dist/js/
  widget.js                      the widget (plain IIFE, no build step to run)
  widget-pins.js                 pinned-comment mode, loaded on demand
  widget-lang/{de,es,fr,nl,pt}.js extra UI languages, loaded on demand
  vendor/ua-parser.min.js        UAParser.js 1.0.42 (MIT)
  vendor/modern-screenshot.js    modern-screenshot 4.7.0 (MIT)
```

English ships inside `widget.js`; the other files load only when a site needs
them.

## Use it

Define `window.notedisConfig`, then load `widget.js`. The only required value is
`siteKey` (from your [Notedis dashboard](https://notedis.com)). With no asset
options every companion file resolves against `apiUrl` (`https://notedis.com`),
which is the hosted setup shown in [Quick start](#quick-start).

### Self-hosted (no third-party or cross-origin requests)

Publish the whole `dist` directory somewhere public on your own domain and
point `assetBaseUrl` at it. The widget resolves companion files as
`{assetBaseUrl}/js/...`, so `assetBaseUrl` is the directory that **contains**
`js/`, not `js/` itself. The widget then loads its languages, pins, ua-parser
and modern-screenshot from there; only the feedback API calls go to `apiUrl`:

```html
<script>
  window.notedisConfig = {
    siteKey: 'YOUR_SITE_KEY',
    apiUrl: 'https://notedis.com',          // where tickets are sent
    assetBaseUrl: '/assets/notedis'         // dir holding js/  (your copy of dist/)
  };
</script>
<script src="/assets/notedis/js/widget.js" async></script>
```

If your host already loads `ua-parser.min.js` before the widget (so
`window.UAParser` is set), the widget uses it and fetches nothing for browser
details.

## Configuration

| Option | Default | Purpose |
| --- | --- | --- |
| `siteKey` | — (required) | Identifies the Notedis site tickets belong to. |
| `apiUrl` | `https://notedis.com` | Where feedback, upgrade and status API calls go. |
| `assetBaseUrl` | value of `apiUrl` | Base URL for companion files (`/js/...` under it). Set this to self-host everything with one value. |
| `position` | `bottom-right` | Launcher corner. |
| `color` | `#3B82F6` | Accent colour; text ink is chosen for contrast. |
| `debug` | `false` | Verbose console logging. |
| `uaParserUrl` | `${assetBaseUrl}/js/vendor/ua-parser.min.js` | Explicit URL for UAParser.js, if not pre-loaded. |
| `captureLibraryUrl` | `${assetBaseUrl}/js/vendor/modern-screenshot.js` | Explicit URL for modern-screenshot. |
| `langBaseUrl` | `${assetBaseUrl}/js/widget-lang` | Directory holding `<code>.js` language files. |
| `pinsUrl` | `${assetBaseUrl}/js/widget-pins.js` | Explicit URL for pinned-comment mode. |

Set `assetBaseUrl` and you normally need none of the last four; they exist for
hosts that place individual files on different paths.

## Feature flags from the dashboard

Some behaviour is controlled per-site from the [Notedis dashboard](https://notedis.com),
not from `notedisConfig`: the widget reads them from `GET {apiUrl}/api/site/status`
at startup. These include the launcher icon (a built-in one or your own uploaded SVG), the widget language and fallback,
which optional ticket fields show (title, category, priority), whether
pinned-comment mode is on, and whether to capture the page as an image. You set
them where you manage the site; the widget just reflects them.

## PHP helper

For PHP consumers, `Notedis\Widget\Widget` resolves the installed asset paths so
a plugin can publish them without hardcoding vendor paths:

```php
use Notedis\Widget\Widget;

Widget::distPath();    // absolute path to dist/ — publish this directory
Widget::assetPath();   // the directory to point assetBaseUrl at (dist/)
Widget::scriptName();  // 'js/widget.js' — path under assetBaseUrl
```

## Translations

The widget ships English plus German, Spanish, French, Dutch and Portuguese, and
loads the active language from the dashboard setting. Adding a language is adding
a JSON file — see the translation guide in
[CONTRIBUTING.md](CONTRIBUTING.md#adding-or-improving-a-translation). Several
bundled locales include machine-translated strings awaiting native review;
corrections are welcome.

## Build and test

`dist/` is committed, so consumers need no build step. To work on the widget:

```sh
npm install
npx playwright install chromium   # one-time, for the browser tests

npm run build    # validate locales, lint, regenerate languages, bundle dist/
npm run check    # validate + lint only, no write
npm run lint     # ESLint over src/
npm test         # build, then run the Playwright browser tests
```

The widget is authored as ES modules in `src/` and bundled by Vite into a
minified IIFE. See [CLAUDE.md](CLAUDE.md) for the architecture and the rules a
change must follow.

## Links

- [notedis.com](https://notedis.com) — product, sign-up, and your dashboard
- [Contributing guide](CONTRIBUTING.md) — code and translation contributions
- [Security policy](SECURITY.md) — reporting a vulnerability
- [Changelog](CHANGELOG.md)

## License

MIT — see [LICENSE](LICENSE). Bundled third-party libraries and their licenses
are listed in [NOTICE](NOTICE).
