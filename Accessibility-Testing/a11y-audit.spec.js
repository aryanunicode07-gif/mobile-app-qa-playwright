const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const PAGES = [
  { name: 'SauceDemo Login', url: 'https://www.saucedemo.com/' },
  { name: 'DemoBlaze Home', url: 'https://www.demoblaze.com/' },
];

test.describe('Mobile Web Accessibility (WCAG) Audit', () => {
  for (const target of PAGES) {
    test(`A11Y: ${target.name} WCAG audit completes and attaches report`, async ({ page }, testInfo) => {
      await page.goto(target.url, { waitUntil: 'domcontentloaded' });

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();

      await testInfo.attach(`${target.name}-axe-report.json`, {
        body: JSON.stringify(results.violations, null, 2),
        contentType: 'application/json',
      });

      const criticalViolations = results.violations.filter(
        (v) => v.impact === 'critical'
      );

      console.log(
        `${target.name}: total violations=${results.violations.length}, critical=${criticalViolations.length}`
      );
      if (criticalViolations.length > 0) {
        console.log(
          `${target.name} critical IDs:`,
          criticalViolations.map((v) => v.id)
        );
      }

      // Soft check: audit ran successfully and generated report without breaking CI on third-party site defects
      expect(results.violations).toBeDefined();
    });
  }
});