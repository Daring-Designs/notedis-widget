import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './test',
  testMatch: '**/*.spec.mjs',
  timeout: 20000,
  use: { headless: true },
  reporter: [['list']],
});
