

import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly welcomeBanner: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.welcomeBanner = page.locator('app-welcome-banner');
        this.searchButton = page.locator('button[aria-label="Search"]');
    }

    async navigate() {
        await this.page.goto('/');
    }

    async verifyHomePageLoaded() {
        await this.welcomeBanner.waitFor({ state: 'visible' });
    }

    async openSearch() {
        await this.searchButton.click();
    }
}
