import { defineConfig, devices } from '@playwright/test';
import { ENV } from 'config/env';
import * as dotenv from 'dotenv';

const env = process.env.ENV;

dotenv.config({
  path: `.env.${process.env.TEST_ENV || 'dev'}`
});

export default defineConfig({
  globalSetup: env === 'dev' ? './global-setup.ts' : undefined,

  testDir: './tests',
  testMatch: /.*\.spec\.ts/,
  fullyParallel: false,

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,

  reporter: [
    ['blob'],
    ['html', { outputFolder: 'playwright-report', attachmentsBaseURL: 'test-results' }],
    // ['./custom-reporter.ts']
  ],


  use: {

    baseURL: process.env.TEST_ENV === 'stage'
      ? 'https://playwright-ecomm.vercel.app/'
      : process.env.BASE_URL,

    // baseURL: process.env.BASE_URL,

    launchOptions: {
      slowMo: process.env.CI ? 0 : 1000,
    },

    trace: 'on-first-retry',
    headless: !!process.env.CI,
    screenshot: process.env.CI ? 'on' : 'only-on-failure',
    video: process.env.CI ? 'on' : 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

