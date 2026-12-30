# GitHub Actions CI pipeline setup

This patch replaces the existing `.github/workflows/playwright.yml` and `playwright.config.ts`.

## What the workflow does

- Runs on pushes and pull requests targeting `main` or `master`.
- Runs nightly at 01:00 UTC (03:00 in Johannesburg, UTC+2).
- Supports manual execution through `workflow_dispatch`.
- Starts the Juice Shop Docker image before the tests.
- Runs the Playwright UI suite and the Playwright-BDD Gherkin suite.
- Runs Chromium, Firefox and WebKit projects from the Playwright configurations.
- Retries failed tests up to two times in CI; local runs have no retries.
- Saves screenshots, videos and traces for failed test runs.
- Publishes HTML and JUnit report files as a GitHub Actions artifact.
- Optionally imports both JUnit XML files into Xray Cloud.

## Required GitHub repository configuration

In GitHub, open the repository and go to **Settings → Secrets and variables → Actions**.

Add this repository secret:

- `TEST_USER_PASSWORD`: the non-production password used by the registration UI test.

The workflow also supports this repository variable:

- `JUICE_SHOP_IMAGE`: the Docker image for the assessment target. If omitted, the workflow uses `bkimminich/juice-shop:latest`. Set this to the exact assessment/RC2 image if the assessor provided one; the default image is not guaranteed to contain assessment-specific faults.

### Optional Xray Cloud configuration

Add repository secrets:

- `XRAY_CLIENT_ID`
- `XRAY_CLIENT_SECRET`

Add repository variables:

- `XRAY_PROJECT_KEY`
- `XRAY_TEST_PLAN_KEY` (optional)

The workflow authenticates with the Xray Cloud REST API v2 and imports `test-results/junit.xml` and `bdd-test-results/junit.xml` when the files exist. Each report import creates/updates execution results according to the Xray import endpoint behaviour. If the Xray credentials and project key are absent, the step reports that it was skipped.

## Branch review requirement

The workflow does not itself enforce buddy approval. Configure a GitHub ruleset or branch protection rule for `main` that requires at least one approving pull-request review and requires the CI status check before merging. Ask the assigned review buddy to submit the approval on each relevant PR.

## How to view reports

After a workflow completes, open the run in **Actions**, scroll to **Artifacts**, and download `juice-shop-test-evidence-<run number>`. It contains the HTML report folders, JUnit XML files, screenshots, videos and traces that were retained.

## Important verification notes

The workflow and configuration must still be run against the actual project and assessment target. A successful workflow file edit does not prove that the tests pass. Confirm the configured Docker image, test data, selectors, cross-browser support, BDD execution and Xray import. Measure flakiness across 20 consecutive CI runs before claiming the assessment's flakiness target.
