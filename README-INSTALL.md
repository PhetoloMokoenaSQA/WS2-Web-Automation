# Applying this framework code pack

This pack contains replacement/additional files for the existing `WS2-Web-Automation` project. It has **not** been executed against your local Juice Shop instance. The tests and selectors must be verified later against the exact assessment build.

## 1. Copy the files

Copy the folders `pages`, `fixtures`, `tests`, `features`, `docs`, and `.github` into the root of your existing repository. Merge the files rather than deleting unrelated files you already have.

Copy `playwright.config.ts` into the project root only after keeping a backup of your current configuration.

**Keep your working `helpers/ApiHelper.ts`.** The fixtures in this pack expect the existing class to export `ApiHelper` and `TestUser`, and to provide `createUser()`, `addAddress(user)`, and `addProductToBasket(user, productName)`. Your currently passing helper already does this.

## 2. Environment

Keep `.env` private and add:

```env
BASE_URL=http://localhost:3000
TEST_USER_PASSWORD=your-test-password-here
TEST_USER_SECURITY_ANSWER=your-test-answer-here
```

Do not commit `.env`. Add `.env.example` to Git instead. Merge the lines from `.gitignore.additions` into your existing `.gitignore`; do not replace unrelated ignore rules.

## 3. Install BDD support

The `.feature` files are executable through Playwright-BDD. This version of the package requires Node.js 20.18 or newer and supports Playwright Test 1.53 or newer. Your CI workflow uses Node.js 22. Install it as a development dependency:

```powershell
npm.cmd install --save-dev playwright-bdd
```

The BDD runner has a separate `playwright.bdd.config.ts` so it can coexist with the ordinary `.spec.ts` suite.

## 4. Package scripts

Merge these scripts into the existing `package.json` `scripts` object (do not replace the entire file):

```json
{
  "test": "playwright test",
  "test:chromium": "playwright test --project=chromium",
  "test:all-browsers": "playwright test",
  "bdd:gen": "bddgen --config playwright.bdd.config.ts",
  "test:bdd": "npm run bdd:gen && playwright test --config playwright.bdd.config.ts",
  "test:all": "npm run test && npm run test:bdd",
  "report": "playwright show-report"
}
```

Keep the existing `@playwright/test` dependency. Use your current `npm.cmd` / `npx.cmd` commands in PowerShell.

## 5. GitHub Actions

The workflow starts an official Juice Shop Docker image by default. Set repository variable `JUICE_SHOP_IMAGE` if the assessment supplies a custom target image. The default container may not contain any RC2-specific injected faults, so use the exact assessment image for hidden-fault testing.

Optional Xray Cloud publishing requires repository secrets `XRAY_CLIENT_ID`, `XRAY_CLIENT_SECRET`, and repository variables `XRAY_PROJECT_KEY` and `XRAY_TEST_PLAN_KEY`. Without those values, JUnit results and the HTML report are still uploaded as workflow artifacts, but results are not imported into Xray. An alternative `azure-pipelines.yml` is included; it publishes JUnit results with Azure DevOps `PublishTestResults@2`. Set the target image and `TEST_USER_PASSWORD` pipeline variable/secret in Azure DevOps.

## 6. Later verification checklist

1. Run TypeScript/build checks and fix compile errors.
2. Run the API fixture test and every UI test on Chromium.
3. Confirm UI selectors against the target Juice Shop build; some app versions have different accessible labels.
4. Repair and run Firefox and WebKit on the local machine or CI.
5. Run the seven Gherkin scenarios with `npm run test:bdd`.
6. Confirm screenshots, traces, video, HTML and JUnit output for both runners.
7. Configure Xray credentials/project key if required, and verify the import in Xray.
8. Require a review-buddy approval through GitHub branch protection (or Azure branch policies); the included pull-request template records the review checklist.
9. Run 20 consecutive CI executions to measure flakiness before claiming the <2% threshold.

Do not describe the suite as passing until the above checks have been completed.
