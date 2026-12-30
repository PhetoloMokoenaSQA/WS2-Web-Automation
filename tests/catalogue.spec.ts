import { test, expect } from '@playwright/test';
import { CataloguePage } from '../pages/CataloguePage';

const apple = 'Apple Juice (1000ml)';

test.describe('Product catalogue and discovery', () => {
  test('TC05 - displays the product catalogue', async ({ page }) => {
    const catalogue = new CataloguePage(page);
    await catalogue.navigate();

    await expect(page.getByText('All Products', { exact: true })).toBeVisible();
    await expect(page.locator('article.product').first()).toBeVisible();
  });

  test('TC06 - displays products matching a search term', async ({ page }) => {
    const catalogue = new CataloguePage(page);
    await catalogue.navigate();
    await catalogue.search('apple');

    await expect(catalogue.productCard(apple)).toBeVisible();
    await expect(catalogue.productCard('Banana Juice (1000ml)')).toHaveCount(0);
  });

  test('TC07 - opens product details', async ({ page }) => {
    const catalogue = new CataloguePage(page);
    await catalogue.navigate();
    await catalogue.openProductDetails(apple);

    await expect(page.getByRole('heading', { name: apple, exact: true })).toBeVisible();
    await expect(page.locator('.item-price')).toBeVisible();
  });

  test('TC08 - displays an empty state when no products match', async ({ page }) => {
    const catalogue = new CataloguePage(page);
    await catalogue.navigate();
    await catalogue.search(`no-such-product-${Date.now()}`);

    await expect(page.locator('article.product')).toHaveCount(0);
  });
});
