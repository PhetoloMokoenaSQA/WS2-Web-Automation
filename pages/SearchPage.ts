
import { Page, Locator } from '@playwright/test';

export class SearchPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly appleJuiceProduct: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.getByRole('textbox');
        this.appleJuiceProduct = page.getByText(
            'Apple Juice (1000ml)',
            { exact: true }
        );
    }

async dismissPopups() {
    const welcomeDialog = this.page.getByRole('dialog').filter({
        has: this.page.getByRole('heading', {
            name: 'Welcome to OWASP Juice Shop!'
        })
    });

    if (await welcomeDialog.isVisible()) {
        await welcomeDialog.getByRole('button', {
            name: 'Close Welcome Banner'
        }).click();

        // Wait until the welcome dialog is actually closed
        await welcomeDialog.waitFor({ state: 'hidden' });
    }

    const cookieButton = this.page.getByRole('button', {
        name: 'dismiss cookie message'
    });

    if (await cookieButton.isVisible()) {
        await cookieButton.click();
    }
}
    async searchProduct(productName: string) {
    await this.dismissPopups();

    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.fill(productName);
    await this.searchInput.press('Enter');
}
}