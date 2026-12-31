const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Mobile Responsive QA', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('SD-MOB-01: Mobile login works and shows products grid', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').tap();

    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('SD-MOB-02: No horizontal overflow on mobile viewport', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').tap();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalOverflow).toBeFalsy();
  });

  test('SD-MOB-03: Mobile hamburger menu opens and closes cleanly', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').tap();

    await page.locator('#react-burger-menu-btn').tap();
    await expect(page.locator('.bm-menu-wrap')).toBeVisible();
    await expect(page.locator('#logout_sidebar_link')).toBeVisible();

    await page.locator('#react-burger-cross-btn').tap();
    await expect(page.locator('.bm-menu-wrap')).toBeHidden();
  });

  test('SD-MOB-04: Tapping Add to Cart updates mobile cart badge', async ({ page }) => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').tap();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').tap();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});