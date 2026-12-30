

import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly repeatPasswordInput: Locator;
    readonly securityQuestion: Locator;
    readonly securityAnswerInput: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
    this.page = page;

    this.emailInput = page.getByLabel('Email');

this.passwordInput = page.getByRole('textbox', {
    name: 'Field for the password',
    exact: true
});

this.repeatPasswordInput = page.getByRole('textbox', {
    name: 'Field to confirm the password',
    exact: true
});

this.securityQuestion = page.getByRole('combobox');

this.securityAnswerInput = page.getByPlaceholder(
    'Answer to your security question'
);

this.registerButton = page.getByRole('button', {
    name: 'Register',
    exact: true
});

    }

    //async navigate() {
    //await this.page.goto('/#/register');
    //await this.dismissPopups();
//}

    async register(email: string, password: string) {
    await this.fillRegistrationForm(email, password, password);
    await this.registerButton.click();
}

async dismissPopups() {

    // Step 1: Close the welcome dialog
    const welcomeButton = this.page.getByRole('button', {
        name: 'Close Welcome Banner',
        exact: true
    });

    if (await welcomeButton.isVisible()) {
        await welcomeButton.click();

        // Confirm that the welcome dialog has closed
        await expect(
            this.page.getByRole('heading', {
                name: 'Welcome to OWASP Juice Shop!'
            })
        ).toBeHidden({ timeout: 10000 });
    }

    // Step 2: Wait for the Angular backdrop to be removed
    await expect(
        this.page.locator('.cdk-overlay-backdrop-showing')
    ).toHaveCount(0, { timeout: 10000 });

    // Step 3: Dismiss the cookie notification
    const cookieButton = this.page.getByRole('button', {
        name: 'dismiss cookie message'
    });

    if (await cookieButton.isVisible()) {
        await cookieButton.click();
    }
}

  async navigate() {
    await this.page.goto('/#/register');
    await this.dismissPopups();
}

async fillRegistrationForm(
    email: string,
    password: string,
    repeatPassword: string
) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.repeatPasswordInput.fill(repeatPassword);

    await this.securityQuestion.click();
    await this.page.getByRole('option').first().click();

    await this.securityAnswerInput.fill('AutomationTestAnswer');
}
}
