import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:52792',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  globalSetup: './tests/preview.mjs',
});
