# Test Execution Summary — DemoBlaze E-Commerce QA

## 1. Execution Overview
- **Application:** `https://www.demoblaze.com`
- **Environment:** Windows, Node.js, Playwright (`@playwright/test`), Chromium
- **Device Profiles:** Mobile Chrome (Pixel 7), Mobile Safari emulation (iPhone 14)
- **Automated Spec:** `DemoBlaze/Automation/demoblaze-mobile.spec.js`

## 2. Automated Suite Summary
| Test ID | Scenario | Pixel 7 | iPhone 14 | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `DB-MOB-01` | Homepage loads & displays product cards | Pass | Pass | Verified title & `#tbodyid .card` visibility |
| `DB-MOB-02` | No horizontal overflow on mobile | Pass | Pass | `scrollWidth <= innerWidth` |
| `DB-MOB-03` | Category filter (`Laptops`) updates grid | Pass | Pass | Verified laptop items in `#tbodyid` |
| `DB-MOB-04` | Product page & `Add to cart` alert | Pass | Pass | Alert dialog confirmed `Product added` |

## 3. Manual Test Case Summary
- **Total Manual Cases Defined:** 12 (`DemoBlaze/Test-Cases/manual-test-cases.md`)
- **Covered by Automation:** 6 (`DB-FUN-01`, `DB-FUN-02`, `DB-FUN-03`, `DB-CMP-01`, `DB-RES-01`, `DB-REG-01`)
- **Pending Manual Execution:** 6 (`DB-FUN-04`, `DB-FUN-05`, `DB-UI-01`, `DB-USA-01`, `DB-PER-01`, `DB-SEC-01`)

## 4. Defect Summary
- **Total Logged Observations:** 2 (`DB-BUG-001`, `DB-BUG-002` — Low severity UI/UX items)
- **Critical / High Blockers:** 0

## 5. Run Command
```bash
npx playwright test DemoBlaze/Automation/demoblaze-mobile.spec.js --headed --reporter=line
npx playwright show-report