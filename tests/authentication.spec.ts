import { test, expect } from '../fixtures/test-fixtures';
import { LoginPage } from '../pages/LoginPage';
import { NavbarPage } from '../pages/NavbarPage';

test.describe('Customer authentication', () => {
  test('TC03 - logs in with valid customer credentials', async ({ page, customer }) => {
    const loginPage = new LoginPage(page);
    const navbar = new NavbarPage(page);

    await loginPage.navigate();
    await loginPage.login(customer.email, customer.password);

    await expect(navbar.accountButton).toBeVisible();
    await navbar.openAccountMenu();
    await expect(navbar.logoutButton).toBeVisible();
  });

  test('TC04 - rejects invalid login credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('missing-user@example.com', 'InvalidPassword123!');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/#\/login/);
  });
});
