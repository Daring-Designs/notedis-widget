// Build dist/ — the only supported way to produce it.
//
//   1. Validate the locales (every locale matches English's keys).
//   2. Clear dist/ and lay down the companion files: vendor libraries, and
//      every locale as both a widget-lang/<code>.js script (what the widget
//      loads at runtime) and a <code>.json file (what the Notedis app reads).
//   3. Bundle src/widget.entry.js and src/widget-pins.entry.js with Vite, each
//      a minified IIFE at its expected name in dist/js.
//
// Run with `node build.mjs`. `--check` validates and lints without writing.
import { rmSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, localeCodes, writeLangFiles } from './i18n.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const checkOnly = process.argv.includes('--check');
const run = (command, args) => execFileSync(command, args, { cwd: root, stdio: 'inherit' });
const kib = (bytes) => `${(bytes / 1024).toFixed(1)} KiB`;

// 1. Validate locales and lint the sources. Either throws on failure.
const codes = validate();
console.log(`i18n: validated ${codes.length} locales (${codes.join(', ')})`);
run(join(root, 'node_modules/.bin/eslint'), ['src/']);
console.log('lint: clean');

if (checkOnly) {
  process.exit(0);
}

// Regenerate the runtime language scripts from the locale JSON.
writeLangFiles();

// 2. Lay down dist companion files.
const dist = join(root, 'dist');
if (existsSync(dist)) rmSync(dist, { recursive: true });
mkdirSync(join(dist, 'js', 'widget-lang'), { recursive: true });
mkdirSync(join(dist, 'js', 'vendor'), { recursive: true });

for (const name of ['modern-screenshot.js', 'modern-screenshot.LICENSE.txt', 'ua-parser.min.js']) {
  copyFileSync(join(root, 'lib', name), join(dist, 'js', 'vendor', name));
}

for (const code of localeCodes()) {
  const json = readFileSync(join(root, 'locales', `${code}.json`), 'utf8');
  // The JSON the Notedis app reads (en.json plus every translation).
  writeFileSync(join(dist, 'js', `${code}.json`), json);
  if (code !== 'en') {
    // The runtime script the widget loads for a non-English site.
    copyFileSync(join(root, 'src', 'lang', `${code}.js`), join(dist, 'js', 'widget-lang', `${code}.js`));
  }
}

// 3. Bundle each entry as its own minified IIFE.
const vite = join(root, 'node_modules/.bin/vite');
for (const entry of ['widget', 'pins']) {
  execFileSync(vite, ['build'], { cwd: root, stdio: 'inherit', env: { ...process.env, NOTEDIS_ENTRY: entry } });
}

for (const file of ['widget.js', 'widget-pins.js']) {
  console.log(`  ${file}  ${kib(statSync(join(dist, 'js', file)).size)}`);
}
console.log('dist/ built');
