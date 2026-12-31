const { test, expect } = require('@playwright/test');

const TARGETS = [
  { name: 'SauceDemo', url: 'https://www.saucedemo.com/' },
  { name: 'DemoBlaze', url: 'https://www.demoblaze.com/' },
];

test.describe('Mobile Web Performance Checks', () => {
  for (const target of TARGETS) {
    test(`PERF: ${target.name} navigation timing stays within threshold`, async ({ page }) => {
      const start = Date.now();
      await page.goto(target.url, { waitUntil: 'domcontentloaded' });

      const metrics = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        if (!nav) return null;
        return {
          ttfbMs: Math.round(nav.responseStart - nav.requestStart),
          domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
          loadEventMs: Math.round(nav.loadEventEnd - nav.startTime),
        };
      });

      const elapsedMs = Date.now() - start;
      console.log(`${target.name} metrics:`, { ...metrics, elapsedMs });

      expect(elapsedMs).toBeLessThan(25000);
      if (metrics && metrics.domContentLoadedMs > 0) {
        expect(metrics.domContentLoadedMs).toBeLessThan(20000);
      }
    });
  }
});