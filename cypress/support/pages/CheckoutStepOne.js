class CheckoutStepOne {
  fillInformation(first, last, zip) {
    cy.get('[data-test="firstName"]').type(first);
    cy.get('[data-test="lastName"]').type(last);
    cy.get('[data-test="postalCode"]').type(zip);
  }

  getContinueBtnId() {
    return cy.get("#continue");
  }

  getContinueBtnDataTest() {
    return cy.get('[data-test="continue"]');
  }

  continue() {
    this.getContinueBtnDataTest().click();
  }
}
export default new CheckoutStepOne();
