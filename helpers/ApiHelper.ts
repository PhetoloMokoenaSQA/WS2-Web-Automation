

import { APIRequestContext } from '@playwright/test';
import { randomUUID } from 'node:crypto';

export interface TestUser {
    email: string;
    password: string;
    token: string;
    basketId: number;
}

interface ApiResponse<T> {
    status: string;
    data: T;
}

interface SecurityQuestion {
    id: number;
    question: string;
}

interface Product {
    id: number;
    name: string;
}

export class ApiHelper {
    constructor(private request: APIRequestContext) {}

    async createUser(): Promise<TestUser> {
        const uniqueId = randomUUID();

        const email = `qa-${uniqueId}@example.com`;
        const password = process.env.TEST_USER_PASSWORD;

if (!password) {
    throw new Error('TEST_USER_PASSWORD is not configured.');
}
const securityAnswer = process.env.TEST_USER_SECURITY_ANSWER;

if (!securityAnswer) {
    throw new Error('TEST_USER_SECURITY_ANSWER is not configured.');
}

        // Retrieve an available security question
        const questionsResponse = await this.request.get(
            '/api/SecurityQuestions'
        );

        if (!questionsResponse.ok()) {
            throw new Error(
                `Could not retrieve security questions: ${await questionsResponse.text()}`
            );
        }

        const questionsPayload =
            await questionsResponse.json() as ApiResponse<SecurityQuestion[]>;

        const questionId = questionsPayload.data[0]?.id;

        if (!questionId) {
            throw new Error('No security question was returned.');
        }

        // Register a new customer through the API
        const registrationResponse = await this.request.post(
            '/api/Users',
            {
                data: {
                    email,
                    password,
                    passwordRepeat: password,
                    securityQuestion: {
                        id: questionId
                    },
                    securityAnswer: 'TestAnswer123'
                }
            }
        );

        if (!registrationResponse.ok()) {
            throw new Error(
                `Registration failed: ${await registrationResponse.text()}`
            );
        }

        // Log in and retrieve the authentication token
        const loginResponse = await this.request.post(
            '/rest/user/login',
            {
                data: {
                    email,
                    password
                }
            }
        );

        if (!loginResponse.ok()) {
            throw new Error(
                `Login failed: ${await loginResponse.text()}`
            );
        }

        const loginPayload = await loginResponse.json();
        const authentication = loginPayload.authentication;

        if (!authentication?.token || authentication.bid == null) {
            throw new Error('Login did not return a token and basket ID.');
        }

        return {
            email,
            password,
            token: authentication.token,
            basketId: authentication.bid
        };
    }

    async addAddress(user: TestUser) {
        const response = await this.request.post(
            '/api/Addresss',
            {
                headers: {
                    Authorization: `Bearer ${user.token}`
                },
                data: {
                    country: 'South Africa',
                    fullName: 'Automation Test User',
                    mobileNum: 8212345678,
                    zipCode: '2000',
                    streetAddress: '10 Test Road',
                    city: 'Johannesburg',
                    state: 'Gauteng'
                }
            }
        );

        if (!response.ok()) {
            throw new Error(
                `Address creation failed: ${await response.text()}`
            );
        }

        return response.json();
    }

    async addProductToBasket(
        user: TestUser,
        productName: string
    ) {
        // Retrieve products and find the requested product
        const productsResponse = await this.request.get('/api/Products');

        if (!productsResponse.ok()) {
            throw new Error(
                `Could not retrieve products: ${await productsResponse.text()}`
            );
        }

        const productsPayload =
            await productsResponse.json() as ApiResponse<Product[]>;

        const product = productsPayload.data.find(
            item => item.name === productName
        );

        if (!product) {
            throw new Error(`Product not found: ${productName}`);
        }

        // Add the product directly to the customer's basket
        const response = await this.request.post(
            '/api/BasketItems',
            {
                headers: {
                    Authorization: `Bearer ${user.token}`
                },
                data: {
                    ProductId: product.id,
                    BasketId: user.basketId,
                    quantity: 1
                }
            }
        );

        if (!response.ok()) {
            throw new Error(
                `Adding product to basket failed: ${await response.text()}`
            );
        }

        return response.json();
    }

    async getBasket(user: TestUser) {
        return this.request.get(
            `/rest/basket/${user.basketId}`,
            {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            }
        );
    }
}
