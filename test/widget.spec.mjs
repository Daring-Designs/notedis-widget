import { test, expect } from '@playwright/test';
import { startStubServer } from './stub-server.mjs';
import { pseudoLocale } from '../i18n.mjs';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const distDir = join(here, '..', 'dist');

// Read a locale's messages straight from the built file's marker block, the
// same way the Notedis app does, so assertions compare against the shipped
// wording instead of copies pasted into the test.
function messagesFor(code) {
  const path = code === 'en'
    ? join(distDir, 'js', 'widget.js')
    : join(distDir, 'js', 'widget-lang', `${code}.js`);
  const source = readFileSync(path, 'utf8');
  const block = source.match(/notedis:messages:start \*\/(.*?)\/\* notedis:messages:end/s);
  return JSON.parse(block[1]);
}

let stub;

test.afterEach(async () => {
  if (stub) {
    await stub.close();
    stub = null;
  }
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
