Cypress.Commands.add("loginStandard", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.get("#user-name").type("standard_user");
  cy.get("#password").type("secret_sauce");
  cy.get("#login-button").click();
});

Cypress.Commands.add("resetAppState", () => {
  cy.window().then((win) => {
    win.sessionStorage.clear();
    win.localStorage.clear();
  });
});
