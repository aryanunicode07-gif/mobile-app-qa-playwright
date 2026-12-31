# Performance Test Plan — DemoBlaze & SauceDemo QA

## 1. Objective
Measure basic page load timings, client-side responsiveness, and Core Web Vitals baselines for DemoBlaze (`https://www.demoblaze.com`) and SauceDemo (`https://www.saucedemo.com`) under mobile emulation (Pixel 7 & iPhone 14) and desktop Chromium.

## 2. Metrics & Target Thresholds
| Metric | Description | Target (Good) | Acceptable |
| :--- | :--- | :--- | :--- |
| **DOMContentLoaded** | Time until HTML is parsed and DOM is ready | `< 1.5s` | `< 3.0s` |
| **Page Load Time (`load`)** | Full page load including images & scripts | `< 3.0s` | `< 5.0s` |
| **LCP (Largest Contentful Paint)** | Render time of largest visible image/text | `< 2.5s` | `< 4.0s` |
| **API Response (`/entries`)** | DemoBlaze catalog endpoint latency | `< 500ms` | `< 1.0s` |

## 3. Test Scenarios
1. **Cold Load — DemoBlaze Homepage:** Measure initial load and product image rendering time.
2. **Category Filter — DemoBlaze Laptops:** Measure time from tapping `Laptops` to grid update.
3. **Cold Load — SauceDemo Login:** Measure login page render time.
4. **Login to Inventory Transition — SauceDemo:** Measure redirect and `/inventory.html` render time for `standard_user`.
5. **Slow User Baseline — SauceDemo:** Observe `performance_glitch_user` delay vs `standard_user`.

## 4. Tools & Approach
- **Browser DevTools:** Chrome Lighthouse (Mobile preset) & Network tab (`Disable cache`).
- **Playwright:** Capture navigation timings via `performance.getEntriesByType('navigation')` during automated runs.
- **Load Testing (Optional Future Scope):** k6 or JMeter against a local mock server (avoid load-testing public demo sites directly).