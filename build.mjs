// Build dist/ from src/ and lib/, in the layout the widget's default asset
// paths expect:
//   dist/js/widget.js, widget-pins.js, widget-lang/<code>.js, vendor/<lib>
//
// Our own scripts (the widget, pinned-comment mode, and each language file) are
// minified with esbuild so the published files ship small. The two vendored
// libraries are copied as-is: ua-parser is already minified, and
// modern-screenshot keeps its license banner. Every script is syntax-checked
// before and after minifying. Pass --check to validate without writing dist/.
import { readdirSync, mkdirSync, copyFileSync, rmSync, existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';

const root = dirname(fileURLToPath(import.meta.url));
const checkOnly = process.argv.includes('--check');

// [from, to, minify?]. Minified entries are our own source; copied entries are
// vendored files that already ship in their final form.
const scripts = [
  ['src/widget.js', 'dist/js/widget.js', true],
  ['src/widget-pins.js', 'dist/js/widget-pins.js', true],
];
for (const file of readdirSync(join(root, 'src/lang'))) {
  scripts.push([`src/lang/${file}`, `dist/js/widget-lang/${file}`, true]);
}

const copies = [
  ['lib/modern-screenshot.js', 'dist/js/vendor/modern-screenshot.js'],
  ['lib/modern-screenshot.LICENSE.txt', 'dist/js/vendor/modern-screenshot.LICENSE.txt'],
  ['lib/ua-parser.min.js', 'dist/js/vendor/ua-parser.min.js'],
];

// Every source script must parse before it is minified or shipped.
for (const [from] of [...scripts, ...copies]) {
  if (!from.endsWith('.js')) continue;
  execFileSync(process.execPath, ['--check', join(root, from)], { stdio: 'pipe' });
}
console.log(`checked ${[...scripts, ...copies].filter(([f]) => f.endsWith('.js')).length} source scripts`);

if (checkOnly) {
  process.exit(0);
}

const dist = join(root, 'dist');
if (existsSync(dist)) rmSync(dist, { recursive: true });

const kib = (bytes) => `${(bytes / 1024).toFixed(1)} KiB`;

for (const [from, to, minify] of scripts) {
  const source = readFileSync(join(root, from), 'utf8');
  const result = await transform(source, {
    minify,
    legalComments: 'inline', // keep any @license banners
    target: 'es2019',
  });
  const target = join(root, to);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, result.code);
  // The minified output must still parse.
  execFileSync(process.execPath, ['--check', target], { stdio: 'pipe' });
  const before = Buffer.byteLength(source);
  const after = statSync(target).size;
  const saved = (100 * (1 - after / before)).toFixed(0);
  console.log(`  min ${to.replace('dist/js/', '')}  ${kib(before)} -> ${kib(after)}  (-${saved}%)`);
}

for (const [from, to] of copies) {
  const target = join(root, to);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(join(root, from), target);
  console.log(`  cp  ${to.replace('dist/js/', '')}  ${kib(statSync(target).size)}`);
}

console.log('dist/ built');
