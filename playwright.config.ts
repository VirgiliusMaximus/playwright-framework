import { defineConfig, devices } from '@playwright/test';
import dotenv from "dotenv"
import path from "path"

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
dotenv.config({
  path: process.env.TEST_ENV ? `./env-files/.env.${process.env.TEST_ENV}` : './env-files/.env.demo'
});


/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests/',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 2 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html', { open: 'never', outputFolder: 'test-results' }], ['junit', { outputFile: 'test-results/test-results.xml' }], ['allure-playwright', { outputFolder: 'allure-results' }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    // baseURL: process.env.API_BASE_URL,
    // extraHTTPHeaders: {
    //   'Accept': 'application/json',
    //   'Content-Type': 'application/json',
    //   'Authorization': "Basic YWRtaW46cGFzc3dvcmQxMjM="
    // },

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    headless: true,
    //ignoreHTTPSErrors: true
  },

  /* Configure projects for major browsers */
  projects: [

    {
      name: "setup",
      testMatch: /.*\.setup\.ts/,
      //testMatch: "global.setup.ts"
    },

    {
      dependencies: ['setup'],
      testDir: './tests/ui-test',
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: './authentication/.auth/auth.json'
      },

    },

    {
      dependencies: ['setup'],
      testDir: './tests/ui-test',
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: './authentication/.auth/auth.json'
      },

    },

    {
      dependencies: ['setup'],
      testDir: './tests/ui-test',
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: './authentication/.auth/auth.json'
      },

    },
        {
      name: 'api-tests',
      testDir: './tests/api-test',
      use: {
        baseURL: process.env.API_BASE_URL,
        extraHTTPHeaders: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': "Basic YWRtaW46cGFzc3dvcmQxMjM=",
          'x-api-key': "57ada6b9-f9ea-48ae-950a-e4371cef9162"
        },
      }

    },
    {
      name: 'db-tests',
      testDir: './tests/db-test',
      use: {
        ignoreHTTPSErrors: true,
        bypassCSP: true
      }

    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
