

# OWASP Juice Shop - Web Automation Framework

## 1. Project Overview

This project is a web application test automation framework developed for testing OWASP Juice Shop.

It uses Playwright with TypeScript to automate functional UI tests, API-based test-data preparation and browser compatibility testing.

The framework follows the Page Object Model (POM) design pattern and uses Playwright-BDD for behaviour-driven testing.

## 2. Technology Stack

- Programming Language: TypeScript
- Automation Framework: Playwright
- Test Runner: Playwright Test
- Design Pattern: Page Object Model
- BDD: Gherkin and Playwright-BDD
- API Testing: Playwright APIRequestContext
- Reporting: HTML and JUnit XML
- CI/CD: GitHub Actions
- Browsers: Chromium, Firefox and WebKit

## 3. Project Structure

```text
WS2-Web-Automation/
│
├── .github/
│   ├── workflows/
│   └── pull_request_template.md
│
├── docs/
│   ├── ADR-001-test-automation-framework.md
│   ├── CI-PIPELINE-SETUP.md
│   ├── defect-report-template.md
│   └── test-coverage-matrix.md
│
├── features/
│   ├── address-validation.feature
│   ├── authentication.feature
│   ├── checkout.feature
│   ├── product-discovery.feature
│   ├── session-management.feature
│   └── shopping-basket.feature
│
├── fixtures/
│   └── test-fixtures.ts
│
├── helpers/
│   └── ApiHelper.ts
│
├── pages/
│   ├── AddressPage.ts
│   ├── BasketPage.ts
│   ├── CataloguePage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── NavbarPage.ts
│   ├── RegisterPage.ts
│   ├── SearchPage.ts
│   └── StartupPage.ts
│
├── steps/
│   └── juice-shop.steps.ts
│
├── tests/
│   ├── address-checkout.spec.ts
│   ├── api-setup.spec.ts
│   ├── authentication.spec.ts
│   ├── basket.spec.ts
│   ├── browser-smoke.spec.ts
│   ├── catalogue.spec.ts
│   ├── fixture-test.spec.ts
│   ├── home.spec.ts
│   ├── registration.spec.ts
│   └── reviews-session.spec.ts
│
├── .env.example
├── playwright.config.ts
├── playwright.bdd.config.ts
├── package.json
└── README.md
```

## 4. Prerequisites

Install the following before running the project:

- Node.js 22 or later
- npm
- Git
- Docker Desktop
- Visual Studio Code (recommended)

## 5. Installation

Clone the repository:

```bash
git clone https://github.com/PhetoloMokoenaSQA/WS2-Web-Automation.git
```

Navigate into the project:

```bash
cd WS2-Web-Automation
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a local environment file:

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Update `.env` with the local test configuration:

```env
BASE_URL=http://localhost:3000
TEST_USER_PASSWORD=your-test-password
TEST_USER_SECURITY_ANSWER=your-test-answer
```

Never commit the actual `.env` file.

## 6. Starting OWASP Juice Shop

The default local target can be started using Docker:

```bash
docker run -d --rm --name juice-shop -p 3000:3000 bkimminich/juice-shop:latest
```

Open:

http://localhost:3000

For assessment-specific testing, use the supplied assessment application image instead of the standard image.

## 7. Running Automated Tests

Run all configured UI browser projects:

```bash
npm test
```

Run Chromium only:

```bash
npm run test:chromium
```

Run the Gherkin BDD scenarios:

```bash
npm run test:bdd
```

Run UI and BDD tests sequentially:

```bash
npm run test:all
```

Open the HTML report:

```bash
npm run report
```

## 8. Test Coverage

The framework contains 20 planned functional UI test cases covering:

1. User registration
2. Customer authentication
3. Product catalogue and discovery
4. Product information
5. Shopping basket
6. Basket calculations
7. Delivery addresses
8. Checkout
9. Product reviews
10. Session management

Additional API setup and fixture tests support reusable test-data preparation.

Six Gherkin feature files contain seven BDD scenarios.

Refer to `docs/test-coverage-matrix.md` for the detailed test coverage.

## 9. Test Data Strategy

API requests and Playwright fixtures are used to prepare reusable test data.

The framework supports creating:

- Customer accounts
- Authentication sessions
- Delivery addresses
- Shopping baskets
- Basket products

Test data preparation is performed through APIs rather than through the UI wherever possible.

## 10. Reporting and Failure Evidence

Playwright generates:

- HTML execution reports
- JUnit XML reports
- Screenshots on test failure
- Traces on test failure
- Videos retained for failed tests

Reports are configured to be uploaded as GitHub Actions workflow artifacts.

## 11. Continuous Integration

GitHub Actions is configured to support:

- Playwright UI test execution
- Gherkin BDD execution
- Chromium, Firefox and WebKit
- HTML and JUnit reporting
- Failure evidence publication
- Optional Xray Cloud test-result import

The workflow is currently configured for manual execution while the framework is being completed and verified.

Pull-request and scheduled nightly execution will be enabled after the test suite has been verified.

## 12. Verification Status

The API setup and reusable fixture tests have passed during initial local development.

The complete UI suite, all BDD scenarios, cross-browser execution and CI pipeline still require final verification against the assessment application.

No full-suite passing status or flakiness threshold is claimed until those checks have been completed.

## 13. Documentation

Additional project documentation is available in the `docs/` folder:

- Architecture Decision Record
- CI pipeline setup
- Test coverage matrix
- Defect report template

---

**Project:** WS2 Web Automation  
**Framework:** Playwright with TypeScript  
**Target Application:** OWASP Juice Shop
