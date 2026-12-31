const { test, expect } = require('@playwright/test');

test.describe('DemoBlaze Mobile Responsive QA', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.demoblaze.com');
  });

  test('DB-MOB-01: Homepage loads and displays product cards on mobile', async ({ page }) => {
    await expect(page).toHaveTitle(/STORE/i);
    await expect(page.locator('#tbodyid .card').first()).toBeVisible();
  });

  test('DB-MOB-02: No horizontal overflow on mobile viewport', async ({ page }) => {
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBeFalsy();
  });

  test('DB-MOB-03: Mobile category filter (Laptops) updates product list', async ({ page }) => {
    await page.getByRole('link', { name: 'Laptops' }).tap();
    await expect(page.locator('#tbodyid')).toContainText(/Sony vaio|MacBook|Dell/i);
  });

  test('DB-MOB-04: Opening a product page and tapping Add to cart shows alert', async ({ page }) => {
    await page.getByRole('link', { name: 'Samsung galaxy s6' }).tap();
    await expect(page).toHaveURL(/.*prod\.html/);

    page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain('Product added');
      await dialog.accept();
    });

    await page.getByRole('link', { name: 'Add to cart' }).tap();
  });
});