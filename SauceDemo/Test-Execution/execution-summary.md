# Test Execution Summary — SauceDemo E-Commerce QA

## 1. Execution Overview
- **Application:** `https://www.saucedemo.com`
- **Environment:** Windows, Node.js, Playwright (`@playwright/test`), Chromium
- **Device Profiles:** Mobile Chrome (Pixel 7), Mobile Safari emulation (iPhone 14)
- **Automated Spec:** `SauceDemo/Automation/saucedemo-mobile.spec.js`

## 2. Automated Suite Summary
| Test ID | Scenario | Pixel 7 | iPhone 14 | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `SD-MOB-01` | Login as `standard_user` & load inventory | Pass | Pass | Verified redirect to `/inventory.html` |
| `SD-MOB-02` | No horizontal overflow on mobile | Pass | Pass | `scrollWidth <= innerWidth` |
| `SD-MOB-03` | Add Sauce Labs Backpack to cart | Pass | Pass | Cart badge updated to `1` |
| `SD-MOB-04` | Mobile hamburger menu open & close | Pass | Pass | Verified `Logout` link visibility & close button |

## 3. Manual Test Case Summary
- **Total Manual Cases Defined:** 12 (`SauceDemo/Test-Cases/manual-test-cases.md`)
- **Covered by Automation:** 6 (`SD-FUN-01`, `SD-FUN-03`, `SD-USA-01`, `SD-CMP-01`, `SD-RES-01`, `SD-REG-01`)
- **Pending Manual Execution:** 6 (`SD-FUN-02`, `SD-FUN-04`, `SD-UI-01`, `SD-PER-01`, `SD-SEC-01`, `SD-SEC-02`)

## 4. Defect Summary
- **Total Logged Observations:** 2 (`SD-BUG-001` High — `problem_user` placeholder images, `SD-BUG-002` Low — mobile footer spacing)
- **Critical Blockers (`standard_user`):** 0

## 5. Run Command
```bash
npx playwright test SauceDemo/Automation/saucedemo-mobile.spec.js --headed --reporter=line
npx playwright show-report