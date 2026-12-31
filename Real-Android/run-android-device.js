const { _android: android } = require('playwright');

(async () => {
  console.log('Checking connected Android devices via ADB...');
  const [device] = await android.devices();

  if (!device) {
    console.error('No Android device found. Check USB cable, USB Debugging, and run: adb devices');
    process.exit(1);
  }

  console.log(`Connected device: ${device.model()} (serial: ${device.serial()})`);

  // Force-stop Chrome before starting a clean session (optional)
  await device.shell('am force-stop com.android.chrome');

  const context = await device.launchBrowser();
  const page = await context.newPage();

  // 1. SauceDemo Smoke Check on Real Android Chrome
  console.log('Testing SauceDemo on real Android Chrome...');
  await page.goto('https://www.saucedemo.com/', { waitUntil: 'domcontentloaded' });
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForSelector('.inventory_list', { timeout: 15000 });
  console.log('SauceDemo login passed on real device! URL:', page.url());
  await page.screenshot({ path: 'Real-Android/saucedemo-real-android.png' });

  // 2. DemoBlaze Smoke Check on Real Android Chrome
  console.log('Testing DemoBlaze on real Android Chrome...');
  await page.goto('https://www.demoblaze.com/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.card-title', { timeout: 15000 });
  const title = await page.title();
  console.log('DemoBlaze loaded on real device! Title:', title);
  await page.screenshot({ path: 'Real-Android/demoblaze-real-android.png' });

  await context.close();
  await device.close();
  console.log('Real Android device smoke run completed.');
})().catch((err) => {
  console.error('Real Android run failed:', err);
  process.exit(1);
});