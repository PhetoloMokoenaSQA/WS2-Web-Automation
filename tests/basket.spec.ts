import { test, expect } from '../fixtures/test-fixtures';
import { CataloguePage } from '../pages/CataloguePage';
import { BasketPage } from '../pages/BasketPage';

const apple = 'Apple Juice (1000ml)';

test.describe('Shopping basket', () => {
  test('TC09 - adds a product to the basket through the UI', async ({ page, loggedInCustomer }) => {
    const catalogue = new CataloguePage(page);
    const basket = new BasketPage(page);

    await catalogue.navigate();
    await catalogue.addProductToBasket(apple);
    await basket.navigate();

    await expect(basket.productRow(apple)).toBeVisible();
  });

  test('TC10 - removes a product from the basket', async ({ page, loggedInCustomerWithAddressAndBasket }) => {
    const basket = new BasketPage(page);
    await basket.navigate();
    await expect(basket.productRow(apple)).toBeVisible();

    await basket.removeProduct(apple);
    await expect(basket.productRow(apple)).toHaveCount(0);
  });

  test('TC11 - increases the quantity of a basket product', async ({ page, loggedInCustomerWithAddressAndBasket }) => {
    const basket = new BasketPage(page);
    await basket.navigate();
    await basket.increaseQuantity(apple);

    await expect(basket.quantityFor(apple)).toHaveText('2');
  });

  test('TC12 - displays the basket total after changing quantity', async ({ page, loggedInCustomerWithAddressAndBasket }) => {
    const basket = new BasketPage(page);
    await basket.navigate();
    await basket.increaseQuantity(apple);

    await expect(basket.totalPrice).toBeVisible();
    await expect(basket.totalPrice).not.toContainText('NaN');
  });
});
