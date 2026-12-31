# Test Plan — DemoBlaze E-Commerce QA

## 1. Objective
Validate DemoBlaze (`https://www.demoblaze.com`) across manual and automated testing workflows on Windows using Playwright mobile emulation (Pixel 7 and iPhone 14 viewports in Chromium).

## 2. Testing Types Covered
1. **Manual Testing:** Exploratory checks, test case execution, defect logging, traceability.
2. **Functional Testing:** Catalog loading, category filtering, product details, cart add/remove, checkout modal.
3. **UI Testing:** Card layout, image rendering, navbar alignment, button visibility.
4. **Usability Testing:** Tap targets, modal close behavior, alert clarity.
5. **Compatibility Testing:** Cross-viewport consistency across Pixel 7 and iPhone 14 emulation.
6. **Responsive Testing:** Horizontal overflow checks (`scrollWidth <= innerWidth`) and mobile reflow.
7. **Regression Testing:** Re-running automated specs after changes.
8. **Performance Testing:** Page load and basic response observations.
9. **Security Testing:** Input handling checks for XSS/SQLi-style payloads in forms.
10. **API & SQL Alignment:** Endpoint verification and order/cart SQL validation notes.

## 3. Environment & Scope
- **In Scope:** Live DemoBlaze web UI and mobile emulated flows.
- **Out of Scope:** Real payment gateways and native `.apk`/`.ipa` builds.
- **Tools:** VS Code, Node.js, Playwright (`@playwright/test`), Chromium.

## 4. Entry & Exit Criteria
- **Entry:** DemoBlaze reachable and Playwright suite installed.
- **Exit:** Planned manual cases documented, bugs logged, automated specs passing.