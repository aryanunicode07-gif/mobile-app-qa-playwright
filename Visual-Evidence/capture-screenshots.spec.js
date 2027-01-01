const { test } = require('@playwright/test');
const path = require('path');

test.describe('Automated Screenshot Evidence Capture', () => {
  test('Capture SauceDemo mobile UI evidence', async ({ page }, testInfo) => {
    const project = testInfo.project.name;
    const outDir = path.join('SauceDemo', 'Screenshots');

    // 1. Login Page
    await page.goto('https://www.saucedemo.com/', { waitUntil: 'domcontentloaded' });
    await page.screenshot({ path: path.join(outDir, `01-login-${project}.png`), fullPage: true });

    // 2. Inventory / Products Page
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForSelector('.inventory_list');
    await page.screenshot({ path: path.join(outDir, `02-products-${project}.png`), fullPage: true });

    // 3. Add item & Cart Page
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('.shopping_cart_link');
    await page.waitForSelector('.cart_list');
    await page.screenshot({ path: path.join(outDir, `03-cart-${project}.png`), fullPage: true });
  });

  test('Capture DemoBlaze mobile UI evidence', async ({ page }, testInfo) => {
    const project = testInfo.project.name;
    const outDir = path.join('DemoBlaze', 'Screenshots');

    // 1. Home Page
    await page.goto('https://www.demoblaze.com/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.card-title a', { timeout: 20000 });
    await page.screenshot({ path: path.join(outDir, `01-home-${project}.png`), fullPage: true });

    // 2. Product Details Page
    await page.locator('.card-title a').first().click();
    await page.waitForSelector('.name', { timeout: 20000 });
    await page.screenshot({ path: path.join(outDir, `02-product-detail-${project}.png`), fullPage: true });

    // 3. Cart Page (use 'attached' since empty cart tbody can have 0px height)
    await page.click('#cartur');
    await page.waitForSelector('#tbodyid', { state: 'attached', timeout: 20000 });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(outDir, `03-cart-${project}.png`), fullPage: true });
  });
});