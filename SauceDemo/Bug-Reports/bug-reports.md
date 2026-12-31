# Bug Reports — SauceDemo E-Commerce QA

## Defect Summary
- **Application:** `https://www.saucedemo.com`
- **Status Note:** Below is the defect log with known SauceDemo test-account behaviors and mobile UI observations to verify during manual testing. Update `Status` and `Screenshot` paths after capturing locally.

---

### Bug ID: `SD-BUG-001`
- **Title:** Product images fail to match items when logged in as `problem_user`
- **Module:** Inventory / Product Grid
- **Testing Type:** Functional / UI
- **Severity:** High
- **Priority:** High
- **Environment:** Chromium (Desktop, Pixel 7 & iPhone 14 emulation)
- **Steps to Reproduce:**
  1. Open `https://www.saucedemo.com`.
  2. Log in with `problem_user` / `secret_sauce`.
  3. Inspect the product images on `/inventory.html`.
- **Expected Result:** Each product displays its correct unique image.
- **Actual Result:** All product cards show the same placeholder image (`sl-404`), breaking visual verification.
- **Screenshot:** `SauceDemo/Screenshots/sd-bug-001.png` *(add after capturing)*
- **Status:** Open / Known Test-User Behavior

---

### Bug ID: `SD-BUG-002`
- **Title:** Footer social links and privacy spacing feel cramped on narrow mobile viewports
- **Module:** Footer / Layout
- **Testing Type:** UI / Responsive
- **Severity:** Low
- **Priority:** Low
- **Environment:** Chromium (Pixel 7 & iPhone 14 emulation)
- **Steps to Reproduce:**
  1. Log in as `standard_user` on a mobile viewport.
  2. Scroll down to the footer section.
- **Expected Result:** Social icons and copyright text have comfortable mobile tap spacing and padding.
- **Actual Result:** Social icons sit close together with minimal vertical padding.
- **Screenshot:** `SauceDemo/Screenshots/sd-bug-002.png` *(add after capturing)*
- **Status:** Open (UX Observation)

---

### Bug ID: `SD-BUG-003` (Template for New Defects)
- **Title:** `[Short summary of the issue]`
- **Module:** `[Auth / Inventory / Cart / Checkout]`
- **Testing Type:** `[Functional / UI / Security / Performance]`
- **Severity:** `[Critical / High / Medium / Low]`
- **Priority:** `[High / Medium / Low]`
- **Environment:** Windows, Chromium (`[Pixel 7 / iPhone 14 / Desktop]`)
- **Steps to Reproduce:**
  1. `[Step 1]`
  2. `[Step 2]`
- **Expected Result:** `[What should happen]`
- **Actual Result:** `[What actually happened]`
- **Screenshot:** `SauceDemo/Screenshots/[file-name].png`
- **Status:** `[Open / Fixed / Deferred]`