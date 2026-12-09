// The translation toolchain. locales/<code>.json is the editable source of
// truth a contributor adds to; en.json is the reference every other locale is
// measured against. This module:
//
//   validate() — every non-English locale must have exactly the same keys as
//     English, with non-empty string values. Throws on any mismatch, listing
//     the missing and extra keys per locale, so a half-finished translation
//     cannot ship.
//
//   writeLangFiles() — regenerates src/lang/<code>.js from the locale JSON,
//     each wrapping its messages in the /* notedis:messages:start/end */ block
//     the Notedis app parses.
//
//   syncEnglish() — rewrites the English messages block inside src/widget.js
//     from en.json, keeping the widget's shipped English in step with the
//     source of truth.
//
// Run `node i18n.mjs` to do all three; import the functions from the build.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const localesDir = join(root, 'locales');
const langOutDir = join(root, 'src', 'lang');
const widgetPath = join(root, 'src', 'widget.js');

const languageNames = {
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  pt: 'Português',
  nl: 'Nederlands',
};

export function localeCodes() {
  return readdirSync(localesDir)
    .filter((name) => name.endsWith('.json'))
    .map((name) => name.replace(/\.json$/, ''))
    .sort();
}

function readLocale(code) {
  return JSON.parse(readFileSync(join(localesDir, `${code}.json`), 'utf8'));
}

export function validate() {
  const english = readLocale('en');
  const englishKeys = Object.keys(english);
  const englishKeySet = new Set(englishKeys);
  const problems = [];

  for (const [key, value] of Object.entries(english)) {
    if (typeof value !== 'string' || value.length === 0) {
      problems.push(`en: "${key}" must be a non-empty string`);
    }
  }

  for (const code of localeCodes()) {
    if (code === 'en') continue;
    const locale = readLocale(code);
    const keys = new Set(Object.keys(locale));
    const missing = englishKeys.filter((key) => !keys.has(key));
    const extra = [...keys].filter((key) => !englishKeySet.has(key));
    if (missing.length) problems.push(`${code}: missing ${missing.length} key(s): ${missing.join(', ')}`);
    if (extra.length) problems.push(`${code}: ${extra.length} key(s) not in English: ${extra.join(', ')}`);
    for (const [key, value] of Object.entries(locale)) {
      if (typeof value !== 'string' || value.length === 0) {
        problems.push(`${code}: "${key}" must be a non-empty string`);
      }
    }
  }

  if (problems.length) {
    throw new Error(`Translation validation failed:\n  - ${problems.join('\n  - ')}`);
  }
  return localeCodes();
}

function markerBlock(messages) {
  // Pretty JSON so the app's regex + json_decode read it, and a diff stays
  // legible.
  return `/* notedis:messages:start */ ${JSON.stringify(messages, null, 4)} /* notedis:messages:end */`;
}

export function writeLangFiles() {
  for (const code of localeCodes()) {
    if (code === 'en') continue; // English ships inside widget.js
    const messages = readLocale(code);
    const name = languageNames[code] ?? code.toUpperCase();
    const body = `// Notedis widget text: ${code} (${name}). Generated from locales/${code}.json by i18n.mjs.\n`
      + `// The object below is strict JSON with the same keys as English in widget.js.\n`
      + `window.notedisLang = window.notedisLang || {};\n`
      + `window.notedisLang.${code} = ${markerBlock(messages)};\n`;
    writeFileSync(join(langOutDir, `${code}.js`), body);
  }
}

export function syncEnglish() {
  const english = readLocale('en');
  const source = readFileSync(widgetPath, 'utf8');
  const pattern = /\/\* notedis:messages:start \*\/[\s\S]*?\/\* notedis:messages:end \*\//;
  if (!pattern.test(source)) {
    throw new Error('Could not find the English messages marker block in src/widget.js');
  }
  // Indent the block to sit inside `messages = { en: ... }` (8 spaces).
  const rendered = markerBlock(english).replace(/\n/g, '\n        ');
  writeFileSync(widgetPath, source.replace(pattern, rendered));
}

// A pseudo-locale wraps every English value in brackets, keeping any
// {placeholders} intact. A browser test runs the widget in it and fails on any
// visible string without brackets — i.e. a string that bypasses translation.
export function pseudoLocale() {
  const english = readLocale('en');
  const pseudo = {};
  for (const [key, value] of Object.entries(english)) {
    pseudo[key] = `⟦${value}⟧`;
  }
  return pseudo;
}

const isMain = process.argv[1] && process.argv[1].endsWith('i18n.mjs');
if (isMain) {
  const codes = validate();
  writeLangFiles();
  syncEnglish();
  console.log(`i18n: validated ${codes.length} locales (${codes.join(', ')}), wrote lang files and synced English`);
}
