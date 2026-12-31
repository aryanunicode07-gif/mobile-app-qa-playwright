const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testMatch: [
    'DemoBlaze/Automation/**/*.spec.js',
    'SauceDemo/Automation/**/*.spec.js',
  ],
  fullyParallel: true,
  retries: 0,
  workers: 1,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'Mobile Chrome (Pixel 7)',
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'Mobile Safari (iPhone 14)',
      use: { ...devices['iPhone 14'], browserName: 'chromium' },
    },
  ],
});