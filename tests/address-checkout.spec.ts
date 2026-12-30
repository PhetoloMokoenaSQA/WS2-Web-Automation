import { test, expect } from '../fixtures/test-fixtures';
import { AddressPage } from '../pages/AddressPage';
import { BasketPage } from '../pages/BasketPage';

const testAddress = {
  fullName: 'Automation Test User',
  country: 'South Africa',
  mobileNum: '8212345678',
  zipCode: '2000',
  streetAddress: '10 Test Road',
  city: 'Johannesburg',
  state: 'Gauteng',
};

test.describe('Delivery address and checkout', () => {
  test('TC13 - creates a delivery address through the UI', async ({ page, loggedInCustomer }) => {
    const addressPage = new AddressPage(page);
    await addressPage.navigateCreate();
    await addressPage.fillAddress(testAddress);
    await addressPage.submitButton.click();

    await expect(page).toHaveURL(/#\/address\/select|#\/address\/saved/);
    await expect(page.getByText('Automation Test User', { exact: true })).toBeVisible();
  });

  test('TC14 - prevents submitting an incomplete delivery address', async ({ page, loggedInCustomer }) => {
    const addressPage = new AddressPage(page);
    await addressPage.navigateCreate();

    await expect(addressPage.submitButton).toBeDisabled();
  });

  test('TC15 - starts checkout and displays the saved delivery address', async ({ page, loggedInCustomerWithAddressAndBasket }) => {
    const basket = new BasketPage(page);
    const addressPage = new AddressPage(page);

    await basket.navigate();
    await basket.checkout();
    await expect(page).toHaveURL(/#\/address\/select/);
    await expect(page.getByText('Automation Test User', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  });

  test('TC16 - prevents checkout when the basket is empty', async ({ page, loggedInCustomer }) => {
    const basket = new BasketPage(page);
    await basket.navigate();

    await expect(basket.checkoutButton).toBeDisabled();
  });
});
