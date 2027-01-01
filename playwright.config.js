const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 30000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'pixel-7-demoblaze',
      testDir: './DemoBlaze/Automation',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'iphone-14-demoblaze',
      testDir: './DemoBlaze/Automation',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['iPhone 14'],
      },
    },
    {
      name: 'pixel-7-saucedemo',
      testDir: './SauceDemo/Automation',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'iphone-14-saucedemo',
      testDir: './SauceDemo/Automation',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['iPhone 14'],
      },
    },
    {
      name: 'api-demoblaze',
      testDir: './API-Testing',
      testMatch: '**/demoblaze-api.spec.js',
    },
    {
      name: 'api-saucedemo',
      testDir: './API-Testing',
      testMatch: '**/saucedemo-network.spec.js',
    },
    {
      name: 'perf-mobile',
      testDir: './Performance-Testing',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'a11y-mobile',
      testDir: './Accessibility-Testing',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'screenshots-pixel-7',
      testDir: './Visual-Evidence',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['Pixel 7'],
      },
    },
    {
      name: 'screenshots-iphone-14',
      testDir: './Visual-Evidence',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['iPhone 14'],
      },
    },
  ],
});