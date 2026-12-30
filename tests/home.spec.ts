

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Juice Shop Homepage', () => {

    test('should successfully load the homepage', async ({ page }) => {

        const homePage = new HomePage(page);

        await homePage.navigate();

        await expect(page).toHaveURL(/\/#\/$/);

        await homePage.verifyHomePageLoaded();

    });

});