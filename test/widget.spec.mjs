import { test, expect } from '@playwright/test';
import { startStubServer } from './stub-server.mjs';
import { pseudoLocale } from '../i18n.mjs';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const distDir = join(here, '..', 'dist');

// Read a locale's messages from the shipped <code>.json, the same file the
// Notedis app reads, so assertions compare against the shipped wording instead
// of copies pasted into the test.
function messagesFor(code) {
  return JSON.parse(readFileSync(join(distDir, 'js', `${code}.json`), 'utf8'));
}

let stub;
let pageErrors;

// Every test fails on an uncaught page error. A broken minifier build (for
// example a mangled variable in a focus() path) throws at runtime without
// changing any assertion, so this guard is what catches it.
test.beforeEach(async ({ page }) => {
  pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
});

test.afterEach(async () => {
  if (stub) {
    await stub.close();
    stub = null;
  }
  expect(pageErrors, `uncaught page errors: ${pageErrors.join('; ')}`).toEqual([]);
});

test('self-hosts every asset, leaking no request to another origin', async ({ page }) => {
  stub = await startStubServer({ distDir, siteOverrides: { language: 'fr', languages: ['fr', 'en'] } });
  const origin = stub.origin;

  const foreign = [];
  page.on('request', (request) => {
    const url = request.url();
    if (url.startsWith('data:') || url.startsWith('blob:')) return;
    if (!url.startsWith(origin)) foreign.push(url);
  });

  await page.goto(`${origin}/`);

  const launcher = page.locator('#notedis-button');
  await expect(launcher).toBeVisible();

  await launcher.click();
  await expect(page.locator('#notedis-launcher-menu')).toBeVisible();

  expect(foreign, `widget fetched from other origins: ${foreign.join(', ')}`).toEqual([]);
});

test('renders the launcher menu in the active language', async ({ page }) => {
  stub = await startStubServer({ distDir, siteOverrides: { language: 'fr', languages: ['fr', 'en'] } });
  const fr = messagesFor('fr');

  await page.goto(`${stub.origin}/`);

  await page.locator('#notedis-button').click();
  const menu = page.locator('#notedis-launcher-menu');
  await expect(menu).toContainText(fr.menuPin);
  await expect(menu).toContainText(fr.menuScreenshot);
});

test('opens pinned-comment mode with localized wording', async ({ page }) => {
  stub = await startStubServer({ distDir, siteOverrides: { language: 'fr', languages: ['fr', 'en'] } });
  const fr = messagesFor('fr');

  await page.goto(`${stub.origin}/`);

  await page.locator('#notedis-button').click();
  await page.locator('#notedis-menu-pin').click();

  // The pin hint banner carries text from the same locale, proving pinned mode
  // reads the widget's translations rather than its own English strings.
  await expect(page.locator('body')).toContainText(fr.pinHint);
});

test('every launcher-menu and pin string goes through translation (pseudo-locale)', async ({ page }) => {
  const pseudo = pseudoLocale();
  stub = await startStubServer({
    distDir,
    siteOverrides: { language: 'xx', languages: ['xx', 'en'] },
    extraLocales: { xx: pseudo },
  });

  await page.goto(`${stub.origin}/`);

  // Launcher menu: both entries must be bracketed, i.e. came from a message key.
  await page.locator('#notedis-button').click();
  const menu = page.locator('#notedis-launcher-menu');
  await expect(menu).toBeVisible();
  const menuText = (await menu.innerText()).trim();
  const unbracketedMenu = menuText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.includes('⟦'));
  expect(unbracketedMenu, `launcher-menu text not translated: ${unbracketedMenu.join(' | ')}`).toEqual([]);

  // Pin mode: its hint banner must be bracketed too.
  await page.locator('#notedis-menu-pin').click();
  await expect(page.locator('body')).toContainText(`⟦${pseudo.pinHint.slice(1, -1)}`);
});

test('loads ua-parser from the host origin and submits structured browser details', async ({ page }) => {
  stub = await startStubServer({ distDir });
  const origin = stub.origin;

  const foreign = [];
  const uaParserResponses = [];
  page.on('request', (request) => {
    const url = request.url();
    if (url.startsWith('data:') || url.startsWith('blob:')) return;
    if (!url.startsWith(origin)) foreign.push(url);
  });
  page.on('response', (response) => {
    if (response.url() === `${origin}/js/vendor/ua-parser.min.js`) uaParserResponses.push(response.status());
  });

  await page.goto(`${origin}/`);
  await page.locator('#notedis-button').click();
  await page.locator('#notedis-menu-screenshot').click();

  const messageBox = page.locator('#notedis-message');
  await messageBox.waitFor({ state: 'visible' });
  await messageBox.fill('Automated submit test');
  await page.locator('#notedis-email').fill('tester@example.com');
  await page.locator('#notedis-overlay button[type="submit"]').click();

  await expect.poll(() => stub.submissions.length, { timeout: 8000 }).toBeGreaterThan(0);
  const payload = stub.submissions[stub.submissions.length - 1];

  // ua-parser.min.js was served from the host origin, not a CDN.
  expect(uaParserResponses).toContain(200);
  // The structured engine field exists only on the ua-parser path; the
  // user-agent fallback would omit it. Its presence proves ua-parser ran.
  expect(payload?.browser_info?.engine).toBeTruthy();
  expect(foreign, `widget fetched from other origins: ${foreign.join(', ')}`).toEqual([]);
});

test('captures the page, annotates it, and submits the annotated image', async ({ page }) => {
  stub = await startStubServer({ distDir });
  const origin = stub.origin;

  const foreign = [];
  page.on('request', (request) => {
    const url = request.url();
    if (url.startsWith('data:') || url.startsWith('blob:')) return;
    if (!url.startsWith(origin)) foreign.push(url);
  });

  await page.goto(`${origin}/`);
  await page.locator('#notedis-button').click();
  await page.locator('#notedis-menu-screenshot').click();

  // Capture the page (loads modern-screenshot from the host origin). The
  // annotation canvas opens on top of the captured image.
  await page.locator('#notedis-take-screenshot').click();
  const canvas = page.locator('#notedis-annotation-canvas');
  await expect(canvas).toBeVisible({ timeout: 10000 });
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.3);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.6, { steps: 8 });
  await page.mouse.up();

  // Finish annotating (returns to the form) and submit.
  await page.locator('#notedis-close-annotation').click();

  await page.locator('#notedis-message').fill('Annotated submit test');
  await page.locator('#notedis-email').fill('tester@example.com');
  await page.locator('#notedis-overlay button[type="submit"]').click();

  await expect.poll(() => stub.submissions.length, { timeout: 10000 }).toBeGreaterThan(0);
  const payload = stub.submissions[stub.submissions.length - 1];
  // A screenshot rode along with the submission.
  const serialized = JSON.stringify(payload);
  expect(serialized).toMatch(/data:image\/(png|jpeg)|screenshot/i);
  expect(foreign, `widget fetched from other origins: ${foreign.join(', ')}`).toEqual([]);
});

test('does not execute script from a malicious API error response', async ({ page }) => {
  // The API error path renders message + pricing_url; a hostile value must not
  // run script or become a javascript: link.
  stub = await startStubServer({
    distDir,
    feedbackError: {
      status: 403,
      body: {
        error_type: 'trial_expired',
        message: '<img src=x onerror="window.__xss=1"> expired',
        metadata: {
          pricing_url: 'javascript:window.__xss=2',
          owner_email: 'owner@example.com',
        },
      },
    },
  });

  const dialogs = [];
  page.on('dialog', (dialog) => { dialogs.push(dialog.message()); dialog.dismiss(); });

  await page.goto(`${stub.origin}/`);
  await page.locator('#notedis-button').click();
  await page.locator('#notedis-menu-screenshot').click();
  await page.locator('#notedis-message').fill('triggering the error path');
  await page.locator('#notedis-email').fill('tester@example.com');
  await page.locator('#notedis-overlay button[type="submit"]').click();

  // Wait for the error to render.
  await page.waitForTimeout(500);

  // The onerror payload must not have run, and no injected <img> should exist.
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  expect(await page.locator('#notedis-overlay img[src="x"]').count()).toBe(0);
  // The pricing link, if present, must not carry a javascript: scheme.
  const hrefs = await page.locator('.notedis-error-pricing-link').evaluateAll(
    (nodes) => nodes.map((node) => node.getAttribute('href')));
  for (const href of hrefs) {
    expect(href ?? '').not.toMatch(/^javascript:/i);
  }
  expect(dialogs).toEqual([]);
});

test('shows a custom launcher icon as an <img> from its URL', async ({ page }) => {
  stub = await startStubServer({ distDir, siteOverrides: { icon: 'custom' } });
  const iconUrl = `${stub.origin}/custom-icon.svg`;
  // The icon URL is the stub origin, known only after it starts.
  await stub.setSiteOverride('icon_url', iconUrl);

  await page.goto(`${stub.origin}/`);
  const button = page.locator('#notedis-button');
  await expect(button).toBeVisible();

  const img = button.locator('img');
  await expect(img).toHaveCount(1);
  await expect(img).toHaveAttribute('src', iconUrl);
  // No built-in SVG path is rendered when a custom icon is used.
  await expect(button.locator('svg')).toHaveCount(0);
});

test('renders the Jot mascot launcher when the site selects it', async ({ page }) => {
  stub = await startStubServer({ distDir, siteOverrides: { icon: 'jot' } });

  await page.goto(`${stub.origin}/`);
  const button = page.locator('#notedis-button');
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute('data-icon', 'jot');

  // The Jot figure replaces the round button: transparent background, and its
  // own SVG groups are present.
  await expect(button).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(button.locator('svg .notedis-jot-figure')).toHaveCount(1);
});

test('ignores a javascript: custom icon URL and falls back to a built-in icon', async ({ page }) => {
  stub = await startStubServer({
    distDir,
    siteOverrides: { icon: 'custom', icon_url: 'javascript:window.__xss=9' },
  });

  await page.goto(`${stub.origin}/`);
  const button = page.locator('#notedis-button');
  await expect(button).toBeVisible();

  // The unsafe URL is rejected: no <img>, the built-in SVG is shown, no script ran.
  await expect(button.locator('img')).toHaveCount(0);
  await expect(button.locator('svg')).toHaveCount(1);
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
});

test('does not follow a javascript: ticket URL on a pinned comment', async ({ page }) => {
  stub = await startStubServer({
    distDir,
    pins: [{
      id: 'pin-1',
      message: 'See this',
      ticket_url: 'javascript:window.__xss=3',
      selector: 'body',
      x: 0.5,
      y: 0.5,
      anchored: true,
    }],
  });

  await page.goto(`${stub.origin}/#notedis-pin=pin-1`);
  await page.waitForTimeout(600);

  // No ticket link with a javascript: scheme should be rendered.
  const hrefs = await page.locator('#notedis-pin-info-ticket').evaluateAll(
    (nodes) => nodes.map((node) => node.getAttribute('href')));
  for (const href of hrefs) {
    expect(href ?? '').not.toMatch(/^javascript:/i);
  }
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
});
