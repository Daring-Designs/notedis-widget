# Notedis Widget

The [Notedis](https://notedis.com) visual-feedback widget, packaged so any site
can host it. Visitors open the launcher, draw on a screenshot of the page, and
send a ticket with the page URL, browser, and system already attached.

This is the single source for the widget that the notedis.com app, the Craft
plugin, the Statamic addon, and the WordPress plugin all build from. It carries
the widget script, its language files, pinned-comment mode, and the two helper
libraries it needs, so a host serves everything from its own domain and the
widget loads **nothing from a third-party CDN**.

Both bundled libraries are MIT licensed:

- [UAParser.js](https://github.com/faisalman/ua-parser-js) 1.0.42 — richer
  browser/OS/device details on a ticket.
- [modern-screenshot](https://github.com/qq15725/modern-screenshot) 4.7.0 —
  renders the visible page into the annotated screenshot.

## Install

```sh
npm install @daringdesigns/notedis-widget   # Node / bundler consumers
composer require notedis/widget              # PHP / Laravel / Statamic / Craft
```

Or copy `dist/js` into your own public assets.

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
`siteKey`.

### Hosted (the notedis.com default)

With no asset options, every companion file resolves against `apiUrl`
(`https://notedis.com`), exactly as the hosted script always has:

```html
<script>
  window.notedisConfig = { siteKey: 'YOUR_SITE_KEY' };
</script>
<script src="https://notedis.com/js/widget.js" async></script>
```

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

## PHP helper

For PHP consumers, `Notedis\Widget\Widget` resolves the installed asset paths so
a plugin can publish them without hardcoding vendor paths:

```php
use Notedis\Widget\Widget;

Widget::assetPath();   // absolute path to dist/js — publish this
Widget::scriptName();  // 'widget.js'
```

## Build

`dist/` is committed, so consumers need no build step. To rebuild it from
`src/` and `vendor/`:

```sh
npm run build    # assemble dist/ and syntax-check every script
npm run check    # syntax-check only, no write
```

## License

MIT — see [LICENSE](LICENSE). Bundled third-party libraries and their licenses
are listed in [NOTICE](NOTICE).
