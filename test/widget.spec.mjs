import { test, expect } from '@playwright/test';
import { startStubServer } from './stub-server.mjs';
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
