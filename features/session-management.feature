Feature: Session management

  Scenario: A customer can log out
    Given I am signed in as a registered customer
    When I log out
    Then the account menu should offer a login option
