class InventoryPage {
  getInventoryList() {
    return cy.get(".inventory_list");
  }

  getCartBadge() {
    return cy.get(".shopping_cart_badge");
  }

  getAddToCartBtn(productName) {
    const formatName = productName.toLowerCase().replace(/ /g, "-");
    return cy.get(`[data-test="add-to-cart-${formatName}"]`);
  }

  getProductPrice(productName) {
    return cy
      .contains(".inventory_item", productName)
      .find(".inventory_item_price")
      .invoke("text");
  }
}
export default new InventoryPage();
