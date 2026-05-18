import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import BankTransferPage from "../pages/Bank_transferPage";
import BankLoginPage from "../pages/Bank_loginPage";

const bankTransferPage = new BankTransferPage();
const bankLoginPage = new BankLoginPage();

// Define a variable to hold user data
before(() => {
  cy.fixture("users").then((data) => {
    users = data;
  });
});

// Step definition for logging in with different user roles
Given('I am logged in to my bank account as {string}', (role) => {

  BankLoginPage.visit("https://practicetestautomation.com/practice-test-login/");
  if (role === "administrator") {   
    
    BankLoginPage.loginAsAuthorisedTransferUser(users[role]);
  } else if (role === "purchaseManager") {
    BankLoginPage.loginAsAuthorisedTransferUser(users[role]);
  } else if (role === "user") {
    BankLoginPage.loginAsAnauthorisedTransferUser(users[role]);
  }
})


// Fill Beneficiary name
When('I fill Beneficiary Name as {string}', (name) => {
    bankTransferPage.fillBeneficiaryName(name);
})

// Fill IBAN
When('I fill IBAN as {string}', (iban) => {
    bankTransferPage.fillIBAN(iban);
})

// Fill LABEL
When('I fill LABEL as {string}', (label) => {
    bankTransferPage.fillLabel(label);
})

// Fill Amount
When('I fill Amount as {string}', (amount) => {
    bankTransferPage.fillAmount(amount);
})

// Select transfer Mode
When('I select transfer Mode as {string}', (mode) => {
    bankTransferPage.selectTransferMode(mode);
})

When('I click the transfer button', () => {
    bankTransferPage.clickTransferButton();
})

When("I fill a valid transfer date as {string}", (date) => {
    if (date === "tomorrow") {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        bankTransferPage.fillTransferDate(tomorrow);

    } else {
        bankTransferPage.fillTransferDate(date);
    }
});

Then('I should see a message as {string}', (message) => {
    bankTransferPage.verifyTransferMessage(message);
})














