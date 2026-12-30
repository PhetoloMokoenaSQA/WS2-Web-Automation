

import { Page, Locator } from '@playwright/test';
import { StartupPage } from './StartupPage';

export class HomePage extends StartupPage {
    readonly welcomeBanner: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        super(page);

        this.welcomeBanner = page.locator('app-welcome-banner');

        this.searchButton = page.locator(
            'button[aria-label="Search"]'
        );
    }

    async navigate(): Promise<void> {
        await this.goto('/');
    }

    async verifyHomePageLoaded(): Promise<void> {
        await this.welcomeBanner.waitFor({
            state: 'visible'
        });
    }

    async openSearch(): Promise<void> {
        await this.searchButton.click();
    }
}

