# Changelog

All notable changes to this package are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project aims to
follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] - 2026-12-09

### Fixed
- Build the widget with the esbuild minifier instead of Vite 8's oxc minifier, which produced broken output that threw a runtime TypeError on some pages. Added a page-error guard to the browser tests so a broken minifier build fails the suite.

## [1.0.1] - 2026-12-09

### Added
- The Jot mascot launcher (animated) and the site's own uploaded SVG icon, matching the notedis.com widget. A custom icon loads from its URL as an <img> and falls back to a built-in icon if it cannot load.

### Fixed
- Ship locales/ and NOTICE in the npm package; lower the PHP floor to >=8.0.2 for the Craft plugin; pinned-comment mode carries an English fallback so a stale cached widget never shows raw keys.

## [1.0.0] - 2026-12-09

### Security
- Escape the API error message and validate the pricing and ticket URLs (http/https/mailto only) before they reach the DOM, and restrict the accent colour to a plain CSS colour. Closes latent injection points on the error and pinned-comment paths; covered by regression tests.

### Added
- Custom launcher icon: when a site uploads its own SVG, the widget shows it from the API-served (sanitized) URL via an <img>, never parsing SVG markup itself.
- First open-source release: the Notedis widget extracted as a standalone,
  self-hostable package (npm `@daringdesigns/notedis-widget`, Composer
  `daringdesigns/notedis-widget`).
- `assetBaseUrl` and per-asset URL options so a host serves the widget, its
  languages, pinned-comment mode, `ua-parser-js` (MIT 1.0.42) and
  `modern-screenshot` (MIT 4.7.0) from its own domain, with no third-party CDN.
- A contributor translation system: `locales/<code>.json` as the source of
  truth, validated so every locale matches English's keys before it can ship.
- The launcher menu and the entire pinned-comment UI are now translatable; the
  five bundled locales (de, es, fr, nl, pt) include machine translations of the
  new keys, pending native review.
- Vite build producing minified `widget.js` and `widget-pins.js`, an ESLint
  gate, and a Playwright browser-test suite.
