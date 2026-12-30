
import { test, expect } from '@playwright/test';

test('browser can open a local page', async ({ page }) => {

  await page.setContent(`
    <html>
      <head>
        <title>Browser Smoke Test</title>
      </head>
      <body>
        <h1>Browser is working</h1>
      </body>
    </html>
  `);

  await expect(page).toHaveTitle('Browser Smoke Test');

  await expect(
    page.getByRole('heading', { name: 'Browser is working' })
  ).toBeVisible();

});