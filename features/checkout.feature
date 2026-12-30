Feature: Checkout

  Scenario: Checkout displays the customer's saved delivery address
    Given I am signed in with a saved address and a basket item
    When I start checkout
    Then I should see the saved delivery address selection
