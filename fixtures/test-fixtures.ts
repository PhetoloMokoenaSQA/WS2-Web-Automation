import { test as base, expect, type Page } from '@playwright/test';
import { ApiHelper, type TestUser } from '../helpers/ApiHelper';
import { StartupPage } from '../pages/StartupPage';

type TestFixtures = {
  api: ApiHelper;
  customer: TestUser;
  customerWithAddressAndBasket: TestUser;
  loggedInCustomer: TestUser;
  loggedInCustomerWithAddressAndBasket: TestUser;
};

const DEFAULT_BASKET_PRODUCT = 'Apple Juice (1000ml)';

/**
 * Seeds the authenticated browser session using values returned by the API.
 * Juice Shop stores the JWT in localStorage and the basket ID in sessionStorage;
 * the token cookie is also set to match the normal login flow.
 */
async function seedBrowserAuthentication(
  page: Page,
  user: TestUser,
): Promise<void> {
  await page.addInitScript(
    ({ token, basketId, email }) => {
      window.localStorage.setItem('token', token);
      window.localStorage.setItem('email', email);
      window.sessionStorage.setItem('bid', String(basketId));
      document.cookie = `token=${encodeURIComponent(token)}; path=/; SameSite=Lax`;
    },
    {
      token: user.token,
      basketId: user.basketId,
      email: user.email,
    },
  );
}

export const test = base.extend<TestFixtures>({
  api: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },

  // API-only customer: useful when a test needs credentials for UI login.
  customer: async ({ api }, use) => {
    const user = await api.createUser();
    await use(user);
  },

  // API-only setup: user, address and one basket product, without browser login.
  customerWithAddressAndBasket: async ({ api }, use) => {
    const user = await api.createUser();
    await api.addAddress(user);
    await api.addProductToBasket(user, DEFAULT_BASKET_PRODUCT);
    await use(user);
  },

  // Browser is authenticated using the API-created customer's session data.
  loggedInCustomer: async ({ page, api }, use) => {
    const user = await api.createUser();

    await seedBrowserAuthentication(page, user);

    // Open the application after preparing authentication
    await new StartupPage(page).goto('/#/search');

    await use(user);
},

  // Browser is authenticated and the API has already prepared address + basket.
 loggedInCustomerWithAddressAndBasket: async ({ page, api }, use) => {
    const user = await api.createUser();

    await api.addAddress(user);
    await api.addProductToBasket(user, DEFAULT_BASKET_PRODUCT);

    await seedBrowserAuthentication(page, user);

    await new StartupPage(page).goto('/#/search');

    await use(user);
},
});

export { expect };
