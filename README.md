# Swag Labs UI Test Automation

[![Swag-Labs Parallel Test Build](https://github.com/Nara-Bayaraa/Swag-Labs-E2E-Automation-Cypress/actions/workflows/parallel-test-build.yml/badge.svg)](https://github.com/Nara-Bayaraa/Swag-Labs-E2E-Automation-Cypress/actions/workflows/parallel-test-build.yml)

Cypress end-to-end (E2E) test suite for the [Swag Labs](https://www.saucedemo.com/) B2C e-commerce demo store. 106 tests across 17 specs and 10 page objects, run in parallel on every push in about 2.5 minutes.

## At a glance

| Area | Details |
| --- | --- |
| Tests | 106, each with a unique, traceable ID such as `LOGIN-NEG-001` |
| Specs | 17, grouped by feature: login, inventory, product, cart, checkout, sidebar |
| Architecture | Page Object Model with 10 page objects and 7 custom Cypress commands |
| CI | GitHub Actions on every push and pull request, 5 parallel threads, about 2.5 minutes |
| Reporting | Per-spec Mochawesome JSON merged into one HTML report, uploaded as a build artifact |

## What the suite covers

**Login.** Standard user login and logout, invalid password, empty username and password validation, closing the error message.

**Inventory.** Product names, prices and count, sorting A to Z, Z to A, low to high and high to low, header and footer, layout at desktop, tablet and mobile viewports.

**Product detail.** Name, description, image and price, adding and removing the item from the cart, navigation back to the inventory page.

**Cart.** Adding single and multiple items, removing items, badge count, Continue Shopping navigation.

**Checkout.** Form validation, overview totals for single and multiple items, order completion.

**Sidebar.** Open and close, All Items, About and Logout links, Reset App State, plus an HTTP 200 check on the About link with `cy.request`.

## Engineering decisions

**Every test has a unique ID.** IDs follow `AREA-TYPE-NNN`, for example `CKO-NEG-002` or `SB-UI-NAV-003`. A failure in the report points to exactly one test. I audited the suite and removed every duplicate ID.

**A test must prove what its name says.** `SB-UI-003` claimed the X button closes the sidebar but never clicked X, so it passed without testing anything. It now clicks X before it checks the sidebar is closed.

**A test that never runs is worse than no test.** An unclosed `it` block had nested `CART-UI-REM-003` inside another test, so it never executed. Closing the block means all 3 cart removal tests run again.

**Flaky tests get a fix, not a retry.** The Reset App State tests failed now and then because the reset link was clicked before the sidebar finished opening. The test now waits for the sidebar to be visible, and I confirmed the fix with 5 back-to-back green runs.

**CI stays current.** All GitHub Actions run on Node 24, ahead of Node 20 being removed from GitHub runners.

## Tech stack

| Tool | Version | Purpose |
| --- | --- | --- |
| Cypress | 14.3.2 | E2E browser automation |
| Node.js | 20.x | JavaScript runtime |
| Mochawesome | 7.1.3 | HTML reporting |
| mochawesome-merge | 5.0.0 | Merge parallel reports |
| mochawesome-report-generator | 6.2.0 | Build HTML report from merged JSON |
| Faker.js | 9.8.0 | Dynamic test data generation |
| cypress-parallel | 0.15.0 | Parallel test execution |
| dotenv | 16.5.0 | Environment variables |
| GitHub Actions | latest | CI/CD pipeline |

## Project structure

```
cypress/
├── e2e/
│   ├── cart/
│   ├── checkout/
│   ├── inventory/
│   ├── login/
│   ├── product/
│   └── sidebar/
└── support/
    ├── helpers/
    │   └── generate-user-data.js
    ├── page-objects/
    ├── commands.js
    ├── constants.js
    └── e2e.js
```

## How to run

**Prerequisites:** Node.js 20 or higher, npm installed.

Clone the repo:

```bash
git clone https://github.com/Nara-Bayaraa/Swag-Labs-E2E-Automation-Cypress.git
cd Swag-Labs-E2E-Automation-Cypress
```

Install dependencies:

```bash
npm install
```

Run all tests headless:

```bash
npm run cy:run
```

Open Cypress GUI:

```bash
npm run cy:open
```

Run a specific suite:

```bash
npm run test:login
npm run test:cart
npm run test:inventory
npm run test:product
npm run test:checkout
npm run test:sidebar
```

Run all tests in parallel:

```bash
npm run cy:parallel
```

## Reports

After a test run, generate and view the HTML report:

```bash
npm run merge:reports
npm run generate:report
npx serve reports/html
```

| Report | Path |
| --- | --- |
| HTML report | `reports/html/index.html` |
| Failure screenshots | `cypress/screenshots/` |
| Raw JSON results | `reports/mochawesome/` |

## Continuous integration

Fully automated with GitHub Actions.

Triggers on every push to main, every pull request, and on manual dispatch. The workflow installs dependencies, runs Cypress tests in parallel, and uploads HTML reports as downloadable artifacts.

See the full workflow in [`.github/workflows/parallel-test-build.yml`](./.github/workflows/parallel-test-build.yml).

## Test data management

Test data is generated on the fly using Faker.js through the `generate-user-data.js` helper. Sensitive credentials such as the standard user username and password are stored as GitHub Actions secrets and injected at runtime, never committed to the repo.

## Roadmap

- Move product names and prices into a shared `products.json` fixture
- Cross-browser runs in Firefox and Edge
- Visual regression testing

## Author

Nara Bayaraa, QA Automation Engineer based in Chicago, IL

- GitHub: https://github.com/Nara-Bayaraa
- LinkedIn: https://linkedin.com/in/Nara-Bayaraa
- Email: nara.byra@gmail.com
