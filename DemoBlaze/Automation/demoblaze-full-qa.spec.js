const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.demoblaze.com';
const API_URL = 'https://api.demoblaze.com';

test.describe('DemoBlaze — Full Multi-Type QA Suite', () => {
  // 1. Functional + UI Testing
  test('DB-FUN-01: Homepage loads catalog and product cards are visible', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(/STORE/);
    const cards = page.locator('#tbodyid .card');
    await expect(cards.first()).toBeVisible({ timeout: 10000 });
    expect(await cards.count()).toBeGreaterThan(0);
  });

  // 2. Functional Testing (Category Filter)
  test('DB-FUN-02: Category filter for Laptops updates product grid', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('link', { name: 'Laptops' }).click();
    await expect(page.locator('#tbodyid')).toContainText(/Sony vaio|MacBook|Dell/i, { timeout: 10000 });
  });

  // 3. Responsive + Compatibility Testing (Mobile Overflow)
  test('DB-RES-01: No horizontal overflow on mobile viewport', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.locator('#tbodyid .card').first().waitFor({ state: 'visible', timeout: 10000 });
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);
  });

  // 4. Usability + Functional Testing (Add to cart alert)
  test('DB-FUN-03: Open product and verify Add to cart alert', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('link', { name: 'Samsung galaxy s6' }).first().click();
    const dialogPromise = page.waitForEvent('dialog');
    await page.getByRole('link', { name: 'Add to cart' }).click();
    const dialog = await dialogPromise;
    expect(dialog.message()).toContain('Product added');
    await dialog.accept();
  });

  // 5. Performance Testing (Navigation Load Time Baseline)
  test('DB-PER-01: Homepage load timing baseline', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'load' });
    const loadTimeMs = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      return nav ? Math.round(nav.loadEventEnd - nav.startTime) : 0;
    });
    console.log(`DemoBlaze Load Time: ${loadTimeMs} ms`);
    expect(loadTimeMs).toBeLessThan(10000);
  });

  // 6. Security Testing (XSS / SQLi-style Input Handling)
  test('DB-SEC-01: Login modal handles malicious input safely', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill("' OR '1'='1");
    await page.locator('#loginpassword').fill('<script>alert(1)</script>');
    const dialogPromise = page.waitForEvent('dialog');
    await page.getByRole('button', { name: 'Log in' }).click();
    const dialog = await dialogPromise;
    expect(dialog.message()).toMatch(/User does not exist|Wrong password/i);
    await dialog.accept();
  });

  // 7. API Testing (Catalog & Invalid Login)
  test('DB-API-01: /entries returns HTTP 200 and product items', async ({ request }) => {
    const res = await request.get(`${API_URL}/entries`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.Items)).toBe(true);
    expect(body.Items.length).toBeGreaterThan(0);
  });

  test('DB-API-02: /login rejects invalid password cleanly', async ({ request }) => {
    const res = await request.post(`${API_URL}/login`, {
      data: { username: 'testuser', password: 'wrongpassword' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.errorMessage).toBeDefined();
  });
});