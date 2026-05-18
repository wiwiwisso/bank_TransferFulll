Feature: Bank Login

  Background:
    Given I am on the bank login page "https://practicetestautomation.com/practice-test-login/"

  Scenario: Successful login with valid credentials
    When I enter valid username "student" and password "Password123"
    And I click the login button
    Then I should be redirected to the dashboard page
    And I should see a welcome message

  Scenario: Unsuccessful login with invalid credentials
    When I enter invalid username "invalidUser" and password "invalidPass"
    And I click the login button
    Then I should see an error message
