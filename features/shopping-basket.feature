Feature: Shopping basket

  Scenario: An authenticated customer can add a product to the basket
    Given I am signed in as a registered customer
    When I add "Apple Juice (1000ml)" to my basket
    Then my basket should contain "Apple Juice (1000ml)"
