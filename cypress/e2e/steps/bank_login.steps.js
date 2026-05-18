import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import BankLoginPage from "../pages/Bank_loginPage";

const bankLoginPage = new BankLoginPage();

Given('I am on the bank login page {string}', (url) => {
   bankLoginPage.visit(url);
})

When('I enter valid username {string} and password {string}', (username, password) => {
  bankLoginPage.fillUsername(username);
  bankLoginPage.fillPassword(password);
})

When('I enter invalid username {string} and password {string}', (username, password) => {
  bankLoginPage.fillUsername(username);
  bankLoginPage.fillPassword(password);
})

When("I click the login button", () => {
  bankLoginPage.submit();
});

Then("I should be redirected to the dashboard page", () => {
  cy.url().should("include", "/logged-in-successfully");
});

Then("I should see a welcome message", () => {
  cy.contains("Logged In Successfully");
});

Then("I should see an error message", () => {
  cy.contains("Your username is invalid!");
});

Then("I should see an error message indicating that fields cannot be empty", () => {
  cy.contains("Your username is invalid!");
});








