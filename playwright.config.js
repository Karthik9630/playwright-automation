// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* 1. PERMANENT FIX: Global Timeout for the entire test */
  timeout: 60000,

  /* 2. PERMANENT FIX: Timeout for assertions (expect) */
  expect: {
    timeout: 10000,
  },

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    /* 3. PERMANENT FIX: Timeout for actions like .click() and .fill() */
    actionTimeout: 15000,

    headless: false,
    viewport: null,
    launchOptions: {
      slowMo: 1000,
      args: [
        '--start-maximized',
        '--window-size=1300,720'
      ],
    },
    screenshot: "only-on-failure",
    trace: "on",
    video: "on",
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});