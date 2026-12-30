import { Page, Locator } from '@playwright/test';
import { StartupPage } from './StartupPage';

export class BasketPage extends StartupPage {
  readonly checkoutButton: Locator;
  readonly basketRows: Locator;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = page.locator('#checkoutButton');
    this.basketRows = page.locator('mat-row');
    this.totalPrice = page.locator('#price');
  }

  async navigate(): Promise<void> {
    await this.goto('/#/basket');
  }

  productRow(productName: string): Locator {
    return this.basketRows.filter({ hasText: productName });
  }

  async increaseQuantity(productName: string): Promise<void> {
    // Basket row button order in the app template: decrease, increase, remove.
    await this.productRow(productName).locator('button').nth(1).click();
  }

  async decreaseQuantity(productName: string): Promise<void> {
    await this.productRow(productName).locator('button').nth(0).click();
  }

  async removeProduct(productName: string): Promise<void> {
    await this.productRow(productName).locator('button').nth(2).click();
  }

  quantityFor(productName: string): Locator {
    return this.productRow(productName)
      .locator('mat-cell')
      .nth(2)
      .locator('span.cell-initial-font');
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
