

import { test, expect } from '../fixtures/test-fixtures';

test('should prepare a customer with an address and basket', async ({
    customerWithAddressAndBasket,
    page
}) => {
    const user = customerWithAddressAndBasket;

    expect(user.email).toContain('@example.com');
    expect(user.token).toBeTruthy();
    expect(user.basketId).toBeGreaterThan(0);

    const response = await page.request.get(
        `/rest/basket/${user.basketId}`,
        {
            headers: {
                Authorization: `Bearer ${user.token}`
            }
        }
    );

    expect(response.ok()).toBeTruthy();

    const basket = await response.json();

    expect(JSON.stringify(basket)).toContain(
        'Apple Juice (1000ml)'
    );
});
