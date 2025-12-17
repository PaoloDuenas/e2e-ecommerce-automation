class CheckoutComplete {
  getCompleteHeader() {
    return cy.get(".complete-header");
  }

  getBackHomeBtn() {
    return cy.get('[data-test="back-to-products"]');
  }

  getImageContainer() {
    return cy.get("#checkout_complete_container");
  }
}
export default new CheckoutComplete();
