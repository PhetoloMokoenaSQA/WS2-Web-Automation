

import { test, expect } from '@playwright/test';
import { ApiHelper } from '../helpers/ApiHelper';

test.describe('API Test Data Setup', () => {

    test('should create a user, address and basket using APIs', async ({ request }) => {

        const api = new ApiHelper(request);

        // Create and authenticate a customer
        const user = await api.createUser();

        expect(user.token).toBeTruthy();
        expect(user.basketId).toBeGreaterThan(0);

        // Create a delivery address
        const address = await api.addAddress(user);

        expect(address).toBeTruthy();

        // Add a product to the basket
        await api.addProductToBasket(
            user,
            'Apple Juice (1000ml)'
        );

        // Verify the basket
        const basketResponse = await api.getBasket(user);

        expect(basketResponse.ok()).toBeTruthy();

        const basket = await basketResponse.json();

        expect(JSON.stringify(basket)).toContain(
            'Apple Juice (1000ml)'
        );
    });

});
