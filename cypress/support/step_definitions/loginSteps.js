import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pageObjects/loginPage";

const login = new LoginPage();


Given("I am on the login page", () => {
  cy.visit("https://dev-app.filmd.co.uk/", { failOnStatusCode: false, timeout: 20000 });
  cy.get('body').should('be.visible'); // Basic check to ensure page loads
});

When("I enters email {string} and password {string}", (email, password) => {
  login.enterEmail(email || Cypress.env('validEmail'));
  login.enterPassword(password || Cypress.env('validPassword'));
});


When("clicks on login button", () => {
  login.clickLogin();
});

Then("I should see the dashboard page", () => {
  login.verifyDashboardVisible();
});

Then("I should see an error message {string}", (errorMessage) => {
  login.verifyErrorMessage(errorMessage);
});

