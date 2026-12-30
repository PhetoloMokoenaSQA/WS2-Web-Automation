


import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { RegisterPage } from '../pages/RegisterPage';

test.describe('Juice Shop User Registration', () => {

    test('TC01 - should register a new customer successfully', async ({ page }) => {
        const password = process.env.TEST_USER_PASSWORD;

        if (!password) {
            throw new Error('TEST_USER_PASSWORD is not configured.');
        }

        const email = `qa-${randomUUID()}@example.com`;
        const registerPage = new RegisterPage(page);

        await registerPage.navigate();
        await registerPage.register(email, password);

        await expect(page).toHaveURL(/#\/login/);
    });

    test('TC02 - should prevent registration when passwords do not match', async ({ page }) => {
        const password = process.env.TEST_USER_PASSWORD;

        if (!password) {
            throw new Error('TEST_USER_PASSWORD is not configured.');
        }

        const email = `qa-${randomUUID()}@example.com`;
        const registerPage = new RegisterPage(page);

        await registerPage.navigate();

        await registerPage.fillRegistrationForm(
            email,
            password,
            `${password}Different`
        );

        await expect(registerPage.registerButton).toBeDisabled();
    });

});

