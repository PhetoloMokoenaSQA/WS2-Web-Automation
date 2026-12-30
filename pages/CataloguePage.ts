import { Locator, Page } from '@playwright/test';
import { StartupPage } from './StartupPage';

/** Page object for the Juice Shop product catalogue and search screen. */
export class CataloguePage extends StartupPage {
  readonly productCards: Locator;
  readonly searchInput: Locator;
  readonly openSearchButton: Locator;

  constructor(page: Page) {
    super(page);

    // The current Juice Shop catalogue renders each product as article.product.
    this.productCards = page.locator('article.product');

    // Search is implemented by the app-mat-search-bar component.
    this.searchInput = page.locator('app-mat-search-bar input');
    this.openSearchButton = page.getByRole('button', {
      name: 'Open search',
      exact: true,
    });
  }

  async navigate(): Promise<void> {
    await this.goto('/#/search');
  }

  productCard(productName: string): Locator {
    return this.productCards.filter({ hasText: productName });
  }

  async search(searchTerm: string): Promise<void> {
    if (await this.openSearchButton.isVisible().catch(() => false)) {
      await this.openSearchButton.click();
    }

    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.fill(searchTerm);
    await this.searchInput.press('Enter');
  }

  async addProductToBasket(productName: string): Promise<void> {
    const card = this.productCard(productName);
    await card.locator('button.btn-basket').click();
  }

  async openProductDetails(productName: string): Promise<void> {
    const card = this.productCard(productName);

    // Current Juice Shop uses a section with role=button. The second locator
    // supports builds whose product name itself is wrapped in a button.
    const detailsControl = card.locator('section[role="button"]');
    if (await detailsControl.count()) {
      await detailsControl.click();
      return;
    }

    await card.getByRole('button', {
      name: productName,
      exact: true,
    }).click();
  }
}
