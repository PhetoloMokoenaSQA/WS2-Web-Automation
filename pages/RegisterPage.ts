

import { Page, Locator } from '@playwright/test';
import { StartupPage } from './StartupPage';

export class RegisterPage extends StartupPage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly repeatPasswordInput: Locator;
    readonly securityQuestion: Locator;
    readonly securityAnswerInput: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
        super(page);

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

    async navigate(): Promise<void> {
        await this.goto('/#/register');
    }

    async register(email: string, password: string): Promise<void> {
        await this.fillRegistrationForm(email, password, password);
        await this.registerButton.click();
    }

    async fillRegistrationForm(
        email: string,
        password: string,
        repeatPassword: string
    ): Promise<void> {
        const securityAnswer = process.env.TEST_USER_SECURITY_ANSWER;

        if (!securityAnswer) {
            throw new Error(
                'TEST_USER_SECURITY_ANSWER is not configured.'
            );
        }

        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.repeatPasswordInput.fill(repeatPassword);

        await this.securityQuestion.click();
        await this.page.getByRole('option').first().click();

        await this.securityAnswerInput.fill(securityAnswer);
    }
}
