import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/test-fixtures';
import { LoginPage } from '../pages/LoginPage';
import { CataloguePage } from '../pages/CataloguePage';
import { BasketPage } from '../pages/BasketPage';
import { AddressPage } from '../pages/AddressPage';
import { NavbarPage } from '../pages/NavbarPage';

const { Given, When, Then } = createBdd(test);

Given('a registered customer account exists', async ({ customer }) => {
  expect(customer.email).toContain('@example.com');
});

Given('I am on the login page', async ({ page }) => {
  await new LoginPage(page).navigate();
});

When("I sign in with the registered customer's credentials", async ({ page, customer }) => {
  await new LoginPage(page).login(customer.email, customer.password);
});

Then('I should see the authenticated account menu', async ({ page }) => {
  const navbar = new NavbarPage(page);
  await navbar.openAccountMenu();
  await expect(navbar.logoutButton).toBeVisible();
});

When('I submit invalid customer credentials', async ({ page }) => {
  await new LoginPage(page).login('not-a-customer@example.com', 'WrongPassword123!');
});

Then('I should see a login error', async ({ page }) => {
  await expect(page.getByRole('alert')).toBeVisible();
});

Given('I am viewing the product catalogue', async ({ page }) => {
  await new CataloguePage(page).navigate();
});

When('I search for {string}', async ({ page }, term: string) => {
  await new CataloguePage(page).search(term);
});

Then('matching apple products should be displayed', async ({ page }) => {
  await expect(new CataloguePage(page).productCard('Apple Juice (1000ml)')).toBeVisible();
});

Given('I am signed in as a registered customer', async ({ loggedInCustomer }) => {
  expect(loggedInCustomer.token).toBeTruthy();
});

When('I add {string} to my basket', async ({ page }, productName: string) => {
  const catalogue = new CataloguePage(page);
  await catalogue.navigate();
  await catalogue.addProductToBasket(productName);
});

Then('my basket should contain {string}', async ({ page }, productName: string) => {
  const basket = new BasketPage(page);
  await basket.navigate();
  await expect(basket.productRow(productName)).toBeVisible();
});

Given('I am signed in with a saved address and a basket item', async ({ loggedInCustomerWithAddressAndBasket }) => {
  expect(loggedInCustomerWithAddressAndBasket.basketId).toBeGreaterThan(0);
});

When('I start checkout', async ({ page }) => {
  const basket = new BasketPage(page);
  await basket.navigate();
  await basket.checkout();
});

Then('I should see the saved delivery address selection', async ({ page }) => {
  await expect(page).toHaveURL(/#\/address\/select/);
  await expect(page.getByText('Automation Test User', { exact: true })).toBeVisible();
});

Given('I am on the new delivery address page', async ({ page }) => {
  await new AddressPage(page).navigateCreate();
});

When('I leave the required address fields empty', async () => {
  // Intentionally leave the form untouched to verify required-field validation.
});

Then('the address submit button should be disabled', async ({ page }) => {
  await expect(new AddressPage(page).submitButton).toBeDisabled();
});

When('I log out', async ({ page }) => {
  await new NavbarPage(page).logout();
});

Then('the account menu should offer a login option', async ({ page }) => {
  const navbar = new NavbarPage(page);
  await navbar.openAccountMenu();
  await expect(navbar.loginMenuItem).toBeVisible();
});
