# Manual Test Cases — SauceDemo E-Commerce QA

## Test Execution Environment
- **Application:** `https://www.saucedemo.com`
- **Viewports:** Desktop Chromium, Mobile Chrome (Pixel 7), Mobile Safari emulation (iPhone 14)

## Test Case Matrix

| Test ID | Module | Testing Type | Test Scenario | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `SD-FUN-01` | Auth | Functional | Login with valid `standard_user` credentials | 1. Open `https://www.saucedemo.com`<br>2. Enter `standard_user` / `secret_sauce`<br>3. Tap `Login` | User is redirected to `/inventory.html` and products grid is visible | Pass (Auto) |
| `SD-FUN-02` | Auth | Functional | Login with `locked_out_user` | 1. Enter `locked_out_user` / `secret_sauce`<br>2. Tap `Login` | Error banner displays locked-out message; login is blocked | Not Run |
| `SD-FUN-03` | Cart | Functional | Add product to cart on mobile | 1. Login as `standard_user`<br>2. Tap `Add to cart` on Sauce Labs Backpack | Cart badge updates to `1` | Pass (Auto) |
| `SD-FUN-04` | Checkout | Functional | Complete checkout with valid details | 1. Open Cart → `Checkout`<br>2. Enter First Name, Last Name, Postal Code<br>3. Tap `Continue` → `Finish` | Order confirmation page displays `Thank you for your order!` | Not Run |
| `SD-UI-01` | Inventory | UI | Product cards, prices & buttons alignment | 1. Inspect inventory page on desktop & mobile | Images, titles, prices, and buttons align cleanly without overlap | Not Run |
| `SD-USA-01` | Navigation | Usability | Mobile hamburger menu opens and closes cleanly | 1. Tap `#react-burger-menu-btn`<br>2. Verify `Logout` link<br>3. Tap close (`×`) button | Menu slides open smoothly and hides cleanly on close | Pass (Auto) |
| `SD-CMP-01` | Cross-Device | Compatibility | Verify core flows on Pixel 7 & iPhone 14 | 1. Execute automated suite on both Playwright device profiles | All core specs behave consistently on both viewports | Pass (Auto) |
| `SD-RES-01` | Layout | Responsive | No horizontal overflow on mobile | 1. Load `/inventory.html` on Pixel 7 / iPhone 14<br>2. Compare `scrollWidth` vs `innerWidth` | `scrollWidth <= innerWidth` (no side-to-side scroll) | Pass (Auto) |
| `SD-REG-01` | Full Flow | Regression | Re-run smoke & mobile suite after updates | 1. Run `npx playwright test SauceDemo/Automation/` | All automated checks pass without regressions | Pass (Auto) |
| `SD-PER-01` | Performance | Performance | Login and inventory page load timing | 1. Measure page load & transition time | Inventory page renders smoothly within acceptable threshold | Not Run |
| `SD-SEC-01` | Auth / Session | Security | Access `/inventory.html` directly without login | 1. Open `https://www.saucedemo.com/inventory.html` in a fresh session | User is blocked and redirected to login with an error message | Not Run |
| `SD-SEC-02` | Auth | Security | SQLi/XSS-style input handling in login form | 1. Enter `' OR '1'='1` or `<script>alert(1)</script>` in username<br>2. Tap `Login` | Input is rejected safely; no script execution occurs | Not Run |