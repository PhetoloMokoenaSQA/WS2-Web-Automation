Feature: Customer authentication

  Scenario: A registered customer can sign in
    Given a registered customer account exists
    And I am on the login page
    When I sign in with the registered customer's credentials
    Then I should see the authenticated account menu

  Scenario: Invalid credentials are rejected
    Given I am on the login page
    When I submit invalid customer credentials
    Then I should see a login error
