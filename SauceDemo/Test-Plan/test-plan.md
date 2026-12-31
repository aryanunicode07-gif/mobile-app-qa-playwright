# Test Plan — SauceDemo E-Commerce QA

## 1. Objective
Validate SauceDemo (`https://www.saucedemo.com`) across manual and automated testing workflows on Windows using Playwright mobile emulation (Pixel 7 and iPhone 14 viewports in Chromium).

## 2. Testing Types Covered
1. **Manual Testing:** Exploratory checks, manual test case execution, bug reporting, and traceability.
2. **Functional Testing:** Login (`standard_user`, `locked_out_user`), product sorting, add/remove cart, checkout flow, logout.
3. **UI Testing:** Product cards alignment, pricing display, cart badge visibility, button states.
4. **Usability Testing:** Mobile hamburger menu toggle, clear error messages, tap target usability.
5. **Compatibility Testing:** Cross-viewport consistency across Pixel 7 and iPhone 14 emulation.
6. **Responsive Testing:** Horizontal overflow checks (`scrollWidth <= innerWidth`) and mobile grid reflow.
7. **Regression Testing:** Re-running automated specs after changes.
8. **Performance Testing:** Initial page load timing and interaction responsiveness checks.
9. **Security Testing:** Invalid/blank credentials handling, SQLi/XSS-style inputs, protected route access after logout.
10. **API & SQL Alignment:** Validation query coverage for inventory, cart, and order tables.

## 3. Environment & Scope
- **In Scope:** Live SauceDemo web UI and mobile emulated flows.
- **Out of Scope:** Real payment processing and native `.apk`/`.ipa` builds.
- **Tools:** VS Code, Node.js, Playwright (`@playwright/test`), Chromium.

## 4. Entry & Exit Criteria
- **Entry:** SauceDemo reachable and Playwright environment installed.
- **Exit:** Planned manual cases documented, bugs logged, automated specs passing.