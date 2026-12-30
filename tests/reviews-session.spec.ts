import { randomUUID } from 'node:crypto';
import { test, expect } from '../fixtures/test-fixtures';
import { CataloguePage } from '../pages/CataloguePage';
import { NavbarPage } from '../pages/NavbarPage';

const apple = 'Apple Juice (1000ml)';

test.describe('Product reviews and session management', () => {
  test('TC17 - shows the review form to an authenticated customer', async ({ page, loggedInCustomer }) => {
    const catalogue = new CataloguePage(page);
    await catalogue.navigate();
    await catalogue.openProductDetails(apple);

    await expect(page.getByRole('textbox', { name: 'Text field to review a product' })).toBeVisible();
  });

  test('TC18 - submits a product review', async ({ page, loggedInCustomer }) => {
    const catalogue = new CataloguePage(page);
    const review = `Automated review ${randomUUID()}`;

    await catalogue.navigate();
    await catalogue.openProductDetails(apple);
    await page.getByRole('button', { name: 'Expand for Reviews' }).click();
    await page.getByRole('textbox', { name: 'Text field to review a product' }).fill(review);
    await page.getByRole('button', { name: 'Send the review' }).click();

    await expect(page.getByText(review, { exact: true })).toBeVisible();
  });

  test('TC19 - logs out successfully', async ({ page, loggedInCustomer }) => {
    const navbar = new NavbarPage(page);
    await navbar.logout();
    await navbar.openAccountMenu();

    await expect(navbar.loginMenuItem).toBeVisible();
  });

  test('TC20 - redirects an unauthenticated customer from a protected route', async ({ page, loggedInCustomer }) => {
    const navbar = new NavbarPage(page);
    await navbar.logout();
    await page.goto('/#/address/select');

    await expect(page).toHaveURL(/#\/login/);
  });
});
