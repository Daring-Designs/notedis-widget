// A tiny stand-in for the Notedis API and a static host for dist/, so the
// widget can be exercised end-to-end with no real backend. Returns an active
// site so the launcher, languages, pins and page capture all run. Captures the
// body of every POST /api/feedback so a test can assert on the submitted
// browser fields.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const contentTypes = {
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

export function startStubServer({ distDir, siteOverrides = {}, extraLocales = {}, feedbackError = null, pins = [], port = 0 } = {}) {
  const submissions = [];

  const site = {
    active: true,
    language: 'en',
    fallback_language: 'en',
    languages: ['en'],
    pins: true,
    capture: 'page',
    branding: true,
    icon: 'chat',
    fields: {},
    labels: {},
    ...siteOverrides,
  };

  const server = createServer(async (request, response) => {
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Headers', 'Accept, Content-Type');
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

    if (request.method === 'OPTIONS') {
      response.writeHead(204);
      return response.end();
    }

    const requestUrl = new URL(request.url, 'http://localhost');
    const pathname = requestUrl.pathname;

    if (pathname === '/api/site/status') {
      response.writeHead(200, { 'Content-Type': contentTypes['.json'] });
      return response.end(JSON.stringify(site));
    }

    if (pathname === '/api/feedback') {
      let body = '';
      for await (const chunk of request) body += chunk;
      let parsed = null;
      try {
        parsed = JSON.parse(body);
      } catch {
        parsed = body;
      }
      submissions.push(parsed);
      if (feedbackError) {
        response.writeHead(feedbackError.status ?? 403, { 'Content-Type': contentTypes['.json'] });
        return response.end(JSON.stringify(feedbackError.body ?? {}));
      }
      response.writeHead(200, { 'Content-Type': contentTypes['.json'] });
      return response.end(JSON.stringify({ ok: true, id: `TEST-${submissions.length}` }));
    }

    // A tiny valid SVG, for testing the custom launcher icon (served same-origin
    // so it actually loads).
    if (pathname === '/custom-icon.svg') {
      response.writeHead(200, { 'Content-Type': 'image/svg+xml' });
      return response.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#333"/></svg>');
    }

    if (pathname === '/api/site/pins') {
      response.writeHead(200, { 'Content-Type': contentTypes['.json'] });
      return response.end(JSON.stringify({ pins }));
    }

    // A host page served from this same origin, so the widget script is a
    // same-origin load and Chromium's private-network rules do not block it.
    if (pathname === '/' || pathname === '/host') {
      const origin = `http://localhost:${server.address().port}`;
      response.writeHead(200, { 'Content-Type': contentTypes['.html'] });
      return response.end(
        `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>host</title></head>`
        + `<body><h1>Host page</h1>`
        + `<script>window.notedisConfig={siteKey:'TEST_SITE_KEY',apiUrl:'${origin}',assetBaseUrl:'${origin}'};</script>`
        + `<script src="${origin}/js/widget.js" async></script></body></html>`
      );
    }

    // A locale supplied by the test (e.g. a pseudo-locale) is served from the
    // same widget-lang path the widget requests, overriding any file on disk.
    const localeMatch = pathname.match(/^\/js\/widget-lang\/([a-z-]+)\.js$/);
    if (localeMatch && extraLocales[localeMatch[1]]) {
      const code = localeMatch[1];
      response.writeHead(200, { 'Content-Type': contentTypes['.js'] });
      return response.end(
        `window.notedisLang=window.notedisLang||{};`
        + `window.notedisLang.${code}=${JSON.stringify(extraLocales[code])};`
      );
    }

    // Otherwise serve a static file from distDir (the published asset tree).
    const relativePath = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
    const filePath = join(distDir, relativePath);
    if (existsSync(filePath) && extname(filePath)) {
      const data = await readFile(filePath);
      response.writeHead(200, { 'Content-Type': contentTypes[extname(filePath)] ?? 'application/octet-stream' });
      return response.end(data);
    }

    response.writeHead(404, { 'Content-Type': contentTypes['.json'] });
    response.end('{}');
  });

  return new Promise((resolve) => {
    server.listen(port, () => {
      const actualPort = server.address().port;
      resolve({
        origin: `http://localhost:${actualPort}`,
        submissions,
        // Override a site/status field after the origin is known (e.g. a custom
        // icon URL that must point at this server).
        setSiteOverride: (key, value) => { site[key] = value; },
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });
}
