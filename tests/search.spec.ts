import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';

test.describe('Juice Shop Product Search', () => {

    test('should display products matching the search term', async ({ page }) => {

        const homePage = new HomePage(page);
        const searchPage = new SearchPage(page);

        await homePage.navigate();

        await searchPage.searchProduct('apple');

        await expect(searchPage.appleJuiceProduct).toBeVisible();

        await expect(
            page.getByText('Banana Juice (1000ml)', { exact: true })
        ).not.toBeVisible();
    });
});