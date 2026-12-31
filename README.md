# Mobile App QA Portfolio — Playwright & Multi-Domain Testing

A structured QA portfolio project validating **DemoBlaze** (`https://www.demoblaze.com`) and **SauceDemo** (`https://www.saucedemo.com`) across mobile web emulation (Pixel 7 & iPhone 14 viewports in Chromium), manual testing documentation, API checks, SQL validation queries, performance baselines, and CI/CD setup.

## Tech Stack
- **Automation:** Playwright (`@playwright/test`), JavaScript, Node.js
- **Browsers / Viewports:** Chromium (Desktop, Pixel 7, iPhone 14 emulation)
- **Tools:** VS Code, Git, GitHub, GitHub Actions

## Testing Coverage
1. **Manual Testing** — Test plans, test cases, bug reports, execution summaries
2. **Functional Testing** — Login, category filtering, cart, checkout, logout flows
3. **UI & Usability Testing** — Card alignment, mobile menu, alert/toast UX observations
4. **Compatibility & Responsive Testing** — Pixel 7 & iPhone 14 viewport overflow checks
5. **Regression Testing** — Automated Playwright suites
6. **Performance Testing** — Load time and Core Web Vitals baselines
7. **Security Testing** — Auth/session checks and invalid/XSS/SQLi input handling
8. **API Testing** — DemoBlaze endpoint test cases
9. **SQL Testing** — Reference validation queries for inventory, cart, and orders
10. **CI/CD** — GitHub Actions workflow template for automated runs

## Project Structure
```text
mobile-app-qa-playwright/
├── DemoBlaze/
│   ├── Test-Plan/test-plan.md
│   ├── Test-Cases/manual-test-cases.md
│   ├── Bug-Reports/bug-reports.md
│   ├── Screenshots/
│   ├── Test-Execution/execution-summary.md
│   └── Automation/
├── SauceDemo/
│   ├── Test-Plan/test-plan.md
│   ├── Test-Cases/manual-test-cases.md
│   ├── Bug-Reports/bug-reports.md
│   ├── Screenshots/
│   ├── Test-Execution/execution-summary.md
│   └── Automation/
├── API-Testing/api-test-cases.md
├── SQL-Testing/sql-validation-queries.sql
├── Performance-Testing/performance-test-plan.md
├── CI-CD/github-actions-playwright.yml
├── playwright.config.js
└── README.md