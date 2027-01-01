[![Playwright QA Suite](https://github.com/aryanunicode07-gif/mobile-app-qa-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/aryanunicode07-gif/mobile-app-qa-playwright/actions/workflows/playwright.yml)

# Mobile App QA Portfolio — Playwright & Multi-Domain Testing

A structured QA portfolio project validating **DemoBlaze** (https://www.demoblaze.com/) and **SauceDemo** (https://www.saucedemo.com/) across mobile web emulation (Pixel 7 & iPhone 14 viewports in Chromium), real Android ADB smoke checks, manual testing documentation, API & network checks, accessibility audits (`@axe-core/playwright`), SQL validation queries, performance baselines, automated screenshot evidence, and GitHub Actions CI/CD.

## Tech Stack
- **Automation:** Playwright (`@playwright/test`), JavaScript, Node.js
- **Accessibility:** `@axe-core/playwright` (WCAG 2A / 2AA JSON report attachments)
- **Browsers / Viewports:** Chromium (Pixel 7 & iPhone 14 emulation) + Real Android Chrome (ADB)
- **Tools:** VS Code, Git, GitHub, GitHub Actions

## Testing Coverage
1. **Manual Testing** — Test plans, test cases, bug reports, execution summaries
2. **Functional Testing** — Login, category filtering, cart, checkout, logout flows
3. **UI & Usability Testing** — Card alignment, mobile menu, alert/toast UX observations
4. **Compatibility & Responsive Testing** — Pixel 7 & iPhone 14 viewport overflow checks
5. **Regression Testing** — Automated Playwright suites (`demoblaze-full-qa.spec.js`, `saucedemo-full-qa.spec.js`, `mobile-responsive.spec.js`)
6. **Performance Testing** — Navigation timing & load baselines (`Performance-Testing/perf-check.spec.js`)
7. **Security Testing** — Auth/session checks and invalid/XSS/SQLi input handling
8. **API & Network Testing** — DemoBlaze API specs & SauceDemo network contract checks (`API-Testing/`)
9. **SQL Testing** — Reference validation queries for inventory, cart, and orders (`SQL-Testing/sql-validation-queries.sql`)
10. **CI/CD** — GitHub Actions workflow with HTML report & failure artifact uploads (`.github/workflows/playwright.yml`)

## Additional Portfolio Suites
- **Accessibility Audit:** `Accessibility-Testing/a11y-audit.spec.js` (`a11y-mobile`)
- **Automated Screenshot Evidence:** `Visual-Evidence/capture-screenshots.spec.js` (`screenshots-pixel-7`, `screenshots-iphone-14`)
- **Real Android Device Smoke (ADB):** `Real-Android/run-android-device.js`

## Project Structure
```text
mobile-app-qa-playwright/
├── .github/workflows/
│   └── playwright.yml
├── Accessibility-Testing/
│   └── a11y-audit.spec.js
├── API-Testing/
│   ├── api-test-cases.md
│   ├── demoblaze-api.spec.js
│   └── saucedemo-network.spec.js
├── CI-CD/
│   └── github-actions-playwright.yml
├── DemoBlaze/
│   ├── Automation/
│   │   └── demoblaze-full-qa.spec.js
│   ├── Bug-Reports/
│   ├── Screenshots/
│   ├── Test-Cases/
│   ├── Test-Execution/
│   └── Test-Plan/
├── Performance-Testing/
│   ├── perf-check.spec.js
│   └── performance-test-plan.md
├── Real-Android/
│   └── run-android-device.js
├── SauceDemo/
│   ├── Automation/
│   │   ├── mobile-responsive.spec.js
│   │   └── saucedemo-full-qa.spec.js
│   ├── Bug-Reports/
│   ├── Screenshots/
│   ├── Test-Cases/
│   ├── Test-Execution/
│   └── Test-Plan/
├── SQL-Testing/
│   └── sql-validation-queries.sql
├── Visual-Evidence/
│   └── capture-screenshots.spec.js
├── playwright.config.js
├── package.json
└── README.md
## Mobile UI Screenshot Evidence
| SauceDemo (Pixel 7) | DemoBlaze (Pixel 7) |
| --- | --- |
| ![SauceDemo Login](SauceDemo/Screenshots/01-login-screenshots-pixel-7.png) | ![DemoBlaze Home](DemoBlaze/Screenshots/01-home-screenshots-pixel-7.png) |
| ![SauceDemo Cart](SauceDemo/Screenshots/03-cart-screenshots-pixel-7.png) | ![DemoBlaze Cart](DemoBlaze/Screenshots/03-cart-screenshots-pixel-7.png) |

## Key Commands
```bash
npx playwright test --reporter=line
npx playwright test --project=api-demoblaze --project=api-saucedemo --reporter=line
npx playwright test --project=perf-mobile --project=a11y-mobile --reporter=line
npx playwright test --project=screenshots-pixel-7 --project=screenshots-iphone-14 --reporter=line
node Real-Android/run-android-device.js