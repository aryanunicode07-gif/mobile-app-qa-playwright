# Manual Test Cases — DemoBlaze E-Commerce QA

## Test Execution Environment
- **Application:** `https://www.demoblaze.com`
- **Viewports:** Desktop Chromium, Mobile Chrome (Pixel 7), Mobile Safari emulation (iPhone 14)

## Test Case Matrix

| Test ID | Module | Testing Type | Test Scenario | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `DB-FUN-01` | Homepage | Functional | Homepage loads product catalog | 1. Open `https://www.demoblaze.com` | Page title contains `STORE` and product cards are visible | Pass (Auto) |
| `DB-FUN-02` | Categories | Functional | Filter products by Laptops | 1. Tap `Laptops` category link | Product grid updates to show laptop items (`Sony vaio`, `MacBook`, `Dell`) | Pass (Auto) |
| `DB-FUN-03` | Product / Cart | Functional | Add product to cart | 1. Open `Samsung galaxy s6`<br>2. Tap `Add to cart` | Alert popup displays `Product added` | Pass (Auto) |
| `DB-FUN-04` | Cart | Functional | View and delete item from cart | 1. Open `Cart`<br>2. Click `Delete` on added item | Item is removed and total price updates | Not Run |
| `DB-FUN-05` | Checkout | Functional | Place order modal validation | 1. Open `Cart` → `Place Order`<br>2. Fill Name & Card<br>3. Click `Purchase` | Confirmation modal shows order ID & amount | Not Run |
| `DB-UI-01` | Navbar & Cards | UI | Alignment and image rendering | 1. Inspect homepage on desktop & mobile | Product images load without broken icons; text does not overlap buttons | Not Run |
| `DB-USA-01` | Navigation | Usability | Mobile tap target & modal clarity | 1. Open Login/Contact modal on Pixel 7 | Close (`×`) and action buttons are easy to tap and labels are clear | Not Run |
| `DB-CMP-01` | Cross-Device | Compatibility | Verify core flows on Pixel 7 & iPhone 14 | 1. Execute automated suite on both Playwright device profiles | All core specs behave consistently on both viewports | Pass (Auto) |
| `DB-RES-01` | Layout | Responsive | No horizontal overflow on mobile | 1. Load homepage on Pixel 7 / iPhone 14<br>2. Compare `scrollWidth` vs `innerWidth` | `scrollWidth <= innerWidth` (no side-to-side scroll) | Pass (Auto) |
| `DB-REG-01` | Full Flow | Regression | Re-run smoke & mobile suite after updates | 1. Run `npx playwright test DemoBlaze/Automation/` | All automated checks pass without regressions | Pass (Auto) |
| `DB-PER-01` | Performance | Performance | Homepage initial load timing | 1. Measure DOMContentLoaded & load time | Homepage loads smoothly within acceptable threshold | Not Run |
| `DB-SEC-01` | Login / Contact | Security | XSS/SQLi-style input handling | 1. Enter `' OR '1'='1` or `<script>alert(1)</script>` in Login/Contact fields<br>2. Submit | Input is safely rejected or escaped; no script execution occurs | Not Run |