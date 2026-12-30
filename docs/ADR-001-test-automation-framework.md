
# ADR-001: Test Automation Framework

**Date:** 30 December 2026  
**Status:** Accepted

## 1. Context

The project requires an automated web testing framework for OWASP Juice Shop. The framework must support maintainable UI tests, cross-browser execution, parallel testing, reporting, and integration with a CI/CD pipeline.

The solution must also support automated test data preparation without relying on the application's user interface.

## 2. Decision

The project will use Playwright with TypeScript as the test automation technology.

The following technical decisions have been made:

### Programming Language: TypeScript

TypeScript was selected because it provides type checking, improves code readability, and integrates directly with Playwright.

### Test Runner: Playwright Test

Playwright Test will be used to execute automated tests. It provides browser management, fixtures, parallel execution, assertions, retries, and test reporting.

### Design Pattern: Page Object Model (POM)

The Page Object Model will separate page interactions from test scenarios.

Each application page will have its own page class containing reusable locators and interaction methods. This will reduce duplicated code and make tests easier to maintain.

### Assertions: Playwright Expect

The built-in Playwright `expect` library will be used to verify application behaviour, page content, navigation, and user interactions.

Assertions will use automatic waiting wherever possible instead of fixed delays.

### Reporting: HTML Report

The built-in Playwright HTML reporter will be used to generate test execution reports.

Screenshots, traces, and videos will be retained for failed tests to assist with troubleshooting.

### Test Data Strategy: API and Fixtures

API requests will be preferred when creating and preparing test data such as users, baskets, and addresses.

Playwright fixtures will be used for reusable setup and teardown operations.

Test data preparation will not depend on navigating through the user interface.

### Environment Configuration

Environment-specific settings will be stored separately from test code.

The application URL will be configured using environment variables. Credentials and other sensitive information will be stored in CI secrets rather than hard-coded in the project.

### Browser Strategy

The framework will support:

- Chromium
- Firefox
- WebKit

Tests will be executed across the three browser projects to identify browser-specific issues.

### Continuous Integration

GitHub Actions will be used to automate test execution.

The pipeline will be configured to run tests when pull requests are created and on a scheduled nightly basis.

Test reports and failure evidence will be published as CI artifacts. Test results will also be prepared for integration with the team's Xray or Azure test management platform.

## 3. Consequences

The selected framework provides a reusable and maintainable structure for automated testing.

The Page Object Model reduces duplication, while Playwright fixtures and API requests improve test setup and execution.

Cross-browser testing increases confidence that the application behaves consistently across supported browsers.

The HTML report and failure evidence make it easier to investigate failed tests.

The framework introduces dependencies on Node.js, Playwright, browser binaries, and the CI environment. These must be maintained to ensure consistent execution.

## 4. Retry Policy

Local test execution will use zero retries to make failures easier to identify.

CI execution will allow up to two retries for failed tests. Retry results will be monitored and reported so that flaky tests are not hidden.

## 5. Summary

Playwright with TypeScript, Page Object Model, API-based test data preparation, and GitHub Actions was selected as the automation solution because it supports the project's requirements for maintainability, cross-browser testing, reporting, and continuous integration.
