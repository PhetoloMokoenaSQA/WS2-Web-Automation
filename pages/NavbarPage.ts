import { Page, Locator } from '@playwright/test';

export class NavbarPage {
  readonly accountButton: Locator;
  readonly logoutButton: Locator;
  readonly loginMenuItem: Locator;

  constructor(private readonly page: Page) {
    this.accountButton = page.locator('#navbarAccount');
    this.logoutButton = page.locator('#navbarLogoutButton');
    this.loginMenuItem = page.locator('#navbarLoginButton');
  }

  async openAccountMenu(): Promise<void> {
    await this.accountButton.click();
  }

  async logout(): Promise<void> {
    await this.openAccountMenu();
    await this.logoutButton.click();
  }

  async openLoginMenu(): Promise<void> {
    await this.openAccountMenu();
    await this.loginMenuItem.click();
  }
}
