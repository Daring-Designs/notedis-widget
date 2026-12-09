// One IIFE library build per entry. The build script (build.mjs) invokes Vite
// once for the widget and once for pinned-comment mode, because Vite library
// mode emits a single IIFE per build. NOTEDIS_ENTRY selects which. Output goes
// straight to dist/js with the exact file names the widget's default asset
// paths expect, and emptyOutDir is off so the second build keeps the first.
import { defineConfig } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

const entries = {
  widget: { input: 'src/widget.entry.js', fileName: 'widget', name: 'NotedisWidget' },
  pins: { input: 'src/widget-pins.entry.js', fileName: 'widget-pins', name: 'NotedisPins' },
};

const selected = entries[process.env.NOTEDIS_ENTRY ?? 'widget'];

export default defineConfig({
  root,
  build: {
    target: 'es2019',
    emptyOutDir: false,
    outDir: 'dist/js',
    minify: 'oxc',
    lib: {
      entry: resolve(root, selected.input),
      formats: ['iife'],
      name: selected.name,
      fileName: () => `${selected.fileName}.js`,
    },
    rollupOptions: {
      output: {
        // A library IIFE with no exports; nothing should reference the global
        // name, but Vite requires one for the format.
        extend: true,
      },
    },
  },
});
