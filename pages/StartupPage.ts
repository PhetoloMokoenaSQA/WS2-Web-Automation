import { Page, expect } from '@playwright/test';

/** Common navigation and first-visit overlay handling. */
export class StartupPage {
  constructor(protected readonly page: Page) {}

  async goto(route: string): Promise<void> {
    await this.page.goto(route);
    await this.dismissStartupOverlays();
  }

  async dismissStartupOverlays(): Promise<void> {
    const welcomeButton = this.page.getByRole('button', {
      name: 'Close Welcome Banner',
      exact: true,
    });

    if (await welcomeButton.isVisible().catch(() => false)) {
      await welcomeButton.click();
      await expect(
        this.page.getByRole('heading', {
          name: 'Welcome to OWASP Juice Shop!',
          exact: true,
        }),
      ).toBeHidden({ timeout: 10_000 });
    }

    // The welcome modal uses Angular Material's overlay backdrop.
    await expect(
      this.page.locator('.cdk-overlay-backdrop-showing'),
    ).toHaveCount(0, { timeout: 10_000 });

    const cookieButton = this.page.getByRole('button', {
      name: 'dismiss cookie message',
      exact: true,
    });

    if (await cookieButton.isVisible().catch(() => false)) {
      await cookieButton.click();
    }
  }
}
