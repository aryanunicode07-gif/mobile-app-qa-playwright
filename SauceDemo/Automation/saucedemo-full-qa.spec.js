const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com';

test.describe('SauceDemo — Full Multi-Type QA Suite', () => {
  // 1. Functional + UI Testing (Valid Login)
  test('SD-FUN-01: standard_user logs in and loads inventory', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.inventory_item').first()).toBeVisible();
  });

  // 2. Functional Testing (Locked Out User)
  test('SD-FUN-02: locked_out_user sees error banner', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText(/locked out/i);
  });

  // 3. Responsive + Compatibility Testing (Mobile Overflow)
  test('SD-RES-01: No horizontal overflow on inventory page', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);
  });

  // 4. Functional + Cart Badge Verification
  test('SD-FUN-03: Add Sauce Labs Backpack updates cart badge to 1', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  // 5. Usability Testing (Mobile Hamburger Menu)
  test('SD-USA-01: Burger menu opens and closes cleanly', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('#react-burger-menu-btn').click();
    await expect(page.locator('#logout_sidebar_link')).toBeVisible();
    await page.locator('#react-burger-cross-btn').click();
    await expect(page.locator('#logout_sidebar_link')).toBeHidden();
  });

  // 6. Performance Testing (Login Page Load Baseline)
  test('SD-PER-01: Login page load time baseline', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'load' });
    const loadTimeMs = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return nav ? Math.round(nav.loadEventEnd - nav.startTime) : 0;
    });
    console.log(`SauceDemo Load Time: ${loadTimeMs} ms`);
    expect(loadTimeMs).toBeLessThan(10000);
  });

  // 7. Security Testing (Protected Route & SQLi/XSS Input)
  test('SD-SEC-01: Direct /inventory.html access without auth is blocked', async ({ page }) => {
    await page.goto(`${BASE_URL}/inventory.html`);
    await expect(page.locator('[data-test="error"]')).toContainText(/inventory\.html/i);
  });

  test('SD-SEC-02: Login form rejects SQLi/XSS payload safely', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill("' OR '1'='1");
    await page.locator('[data-test="password"]').fill('<script>alert(1)</script>');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});