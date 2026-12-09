// Lint the widget sources. The point of no-undef here is the module split: if a
// function moves to another module but still references an identifier left
// behind, a bundler treats that identifier as a global and the error only
// surfaces at runtime on some untested path. no-undef catches it at build time.
// no-import-assign guards the other refactor trap — reassigning an imported
// binding — once the sources become ES modules.
const browserGlobals = {
  window: 'readonly',
  document: 'readonly',
  navigator: 'readonly',
  location: 'readonly',
  console: 'readonly',
  fetch: 'readonly',
  setTimeout: 'readonly',
  clearTimeout: 'readonly',
  requestAnimationFrame: 'readonly',
  localStorage: 'readonly',
  FormData: 'readonly',
  FileReader: 'readonly',
  Image: 'readonly',
  Blob: 'readonly',
  URL: 'readonly',
  CustomEvent: 'readonly',
  Event: 'readonly',
  Element: 'readonly',
  CSS: 'readonly',
  confirm: 'readonly',
  MutationObserver: 'readonly',
  getComputedStyle: 'readonly',
  notedisConfig: 'readonly',
  notedisLang: 'readonly',
  notedisPins: 'writable',
  notedisWidget: 'writable',
  UAParser: 'readonly',
  modernScreenshot: 'readonly',
};

export default [
  {
    // ES modules: the widget core, its entry, and extracted modules.
    files: ['src/**/*.js'],
    ignores: ['src/widget-pins.js', 'src/widget-pins.entry.js', 'src/lang/**'],
    languageOptions: {
      ecmaVersion: 2025, // import attributes: `with { type: 'json' }`
      sourceType: 'module',
      globals: browserGlobals,
    },
    rules: {
      'no-undef': 'error',
      'no-import-assign': 'error',
    },
  },
  {
    // The standalone pinned-comment IIFE and the generated language scripts.
    files: ['src/widget-pins.js', 'src/widget-pins.entry.js', 'src/lang/**/*.js'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'script',
      globals: browserGlobals,
    },
    rules: {
      'no-undef': 'error',
      'no-import-assign': 'error',
    },
  },
];
