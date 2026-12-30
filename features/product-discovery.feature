Feature: Product discovery

  Scenario: A customer can search the catalogue
    Given I am viewing the product catalogue
    When I search for "apple"
    Then matching apple products should be displayed
