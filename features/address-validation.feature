Feature: Delivery address validation

  Scenario: An incomplete address cannot be submitted
    Given I am signed in as a registered customer
    And I am on the new delivery address page
    When I leave the required address fields empty
    Then the address submit button should be disabled
