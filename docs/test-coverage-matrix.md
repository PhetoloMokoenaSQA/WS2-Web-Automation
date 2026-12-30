

# OWASP Juice Shop - UI Test Coverage Matrix

## Objective

Identify and test the application's highest-priority functional risks
using automated UI tests.

| Risk ID | Product Risk | Priority | Test Scenario |
|---|---|---|---|
| R01 | User registration | High | TC01 - Register a new customer |
| R01 | User registration | High | TC02 - Reject registration with mismatched passwords |
| R02 | User authentication | High | TC03 - Login with valid credentials |
| R02 | User authentication | High | TC04 - Reject login with invalid credentials |
| R03 | Product discovery | High | TC05 - Display the product catalogue |
| R03 | Product discovery | High | TC06 - Search for a product |
| R04 | Product information | Medium | TC07 - Open product details |
| R04 | Product information | Medium | TC08 - Display correct product information |
| R05 | Shopping basket | High | TC09 - Add a product to the basket |
| R05 | Shopping basket | High | TC10 - Remove a product from the basket |
| R06 | Basket calculations | High | TC11 - Update product quantity |
| R06 | Basket calculations | High | TC12 - Calculate the correct basket total |
| R07 | Delivery address | High | TC13 - Add a delivery address |
| R07 | Delivery address | High | TC14 - Reject invalid address information |
| R08 | Checkout | High | TC15 - Proceed to checkout |
| R08 | Checkout | High | TC16 - Prevent checkout without required information |
| R09 | Customer feedback | Medium | TC17 - Submit product feedback |
| R09 | Customer feedback | Medium | TC18 - Submit a product review |
| R10 | Session management | High | TC19 - Logout successfully |
| R10 | Session management | High | TC20 - Prevent access to authenticated features after logout |

## Execution Strategy

- Use Playwright with TypeScript.
- Apply the Page Object Model.
- Use API fixtures for test data preparation.
- Execute UI tests on Chromium, Firefox and WebKit.
- Capture screenshots and traces for failures.
- Publish HTML test reports through CI.

## Test Status

All scenarios are planned. Execution status will be updated
as the test cases are implemented and verified.
