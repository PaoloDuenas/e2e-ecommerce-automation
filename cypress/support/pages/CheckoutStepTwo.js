class CheckoutStepTwo {
  getTitle() {
    return cy.get(".title");
  }

  getItemName(name) {
    return cy.contains(".inventory_item_name", name);
  }

  getPaymentInfo() {
    return cy.get(".summary_info_label").contains("Payment Information");
  }


  getFinishBtnId() {
    return cy.get("#finish");
  }

  getFinishBtnDataTest() {
    return cy.get('[data-test="finish"]');
  }
}
export default new CheckoutStepTwo();
