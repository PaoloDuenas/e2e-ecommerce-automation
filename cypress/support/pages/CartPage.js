class CartPage {
  getCheckoutButton() {
    return cy.get("#checkout");
  }

  getCheckoutButtonDataTest() {
    return cy.get('[data-test="checkout"]');
  }

  getCartItem(name) {
    return cy.contains(".inventory_item_name", name);
  }

  getContinueShoppingBtn() {
    return cy.get('[data-test="continue-shopping"]');
  }
}
export default new CartPage();
