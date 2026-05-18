Feature: Bank Transfer as Administrator or Purchase Manager

  #classic example
  @happy @instant
  Scenario: Successful instant bank transfer for administrator role
    Given I am logged in to my bank account as "administrator"
    When I fill Beneficiary Name as "wissem Wiwi"
    And I fill IBAN as "DZ123456789106789"
    And I fill LABEL as "test transfer"
    And I fill Amount as "20"
    And I select transfer Mode as "instant"
    And I fill a valid transfer date as "12-05-2026"
    When I click the transfer button
    Then I should see a message as "successful transfer"

  #scenario outline example
  @happy @scheduled @tomorrow
  Scenario Outline: Successful scheduled bank transfer for tomorrow for Purchase Manager role
    Given I am logged in to my bank account as "purchaseManager"
    When I fill Beneficiary Name as "<name>"
    And I fill IBAN as "<iban>"
    And I fill LABEL as "<label>"
    And I fill Amount as "<amount>"
    And I select transfer Mode as "<transferMode>"
    And I fill a valid transfer date as "tomorrow"
    And I click the transfer button
    Then I should see a message as "<result>"

    Examples:
      | name          | iban              | label         | amount    | transferMode | result                                     |
      | wissem meridj | DZ123456789106789 | test transfer |        20 | scheduled    | successful transfer scheduled for tomorrow |
      | wissem meridj | DZ123456789106790 | test transfer |       0.1 | instant      | successful instant transfer                |
      | wissem meridj | DZ123456789106791 | test transfer | 100000.01 | scheduled    | unsuccessful transfer                      |

  @negative @invalidIBAN
  Scenario Outline: Unsuccessful bank transfer with invalid IBAN for Purchase Manager role
    Given I am logged in to my bank account as "purchaseManager"
    When I fill Beneficiary Name as "<name>"
    And I fill IBAN as "<iban>"
    And I fill LABEL as "<label>"
    And I fill Amount as "<amount>"
    And I select transfer Mode as "<transferMode>"
    And I fill a valid transfer date as "tomorrow"
    And I click the transfer button
    Then I should see a message as "<result>"

    Examples:
      | name          | iban        | label         | amount | transferMode | result                |
      | wissem meridj | DZ123456789 | test transfer |     20 | scheduled    | unsuccessful transfer |

  @negative @Unauthorised
  Scenario Outline: Unsuccessful bank transfer attempt by Unauthorised user
    Given I am logged in to my bank account as "user"
    When I fill Beneficiary Name as "<name>"
    And I fill IBAN as "<iban>"
    And I fill LABEL as "<label>"
    And I fill Amount as "<amount>"
    And I select transfer Mode as "<transferMode>"
    And I fill a valid transfer date as "tomorrow"
    And I click the transfer button
    Then I should see a message as "<result>"

    Examples:
      | name           | iban              | label         | amount | transferMode | result                                         |
      | wissem wissamo | FR123456789106789 | test transfer |     20 | scheduled    | unsuccessful transfer due to unauthorised role |
