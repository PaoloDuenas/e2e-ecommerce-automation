import InventoryPage from "../support/pages/InventoryPage";
import CartPage from "../support/pages/CartPage";
import CheckoutStepOne from "../support/pages/CheckoutStepOne";
import CheckoutStepTwo from "../support/pages/CheckoutStepTwo";
import CheckoutComplete from "../support/pages/CheckoutComplete";

describe("Smoke Test Suite - Basic Flow (IDs/Classes)", () => {
  before(() => {
    cy.log("--- Iniciando Suite de Smoke ---");
  });

  beforeEach(() => {
    cy.visit("https://www.saucedemo.com/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();
  });

  afterEach(() => {
    cy.resetAppState();
    cy.log("Estado reseteado");
  });

  after(() => {
    cy.log("--- Smoke Suite Finalizada ---");
  });

  //TEST 1
  it("1. Inventory Page loads and displays list", () => {
    cy.url().should("include", "/inventory.html");
    InventoryPage.getInventoryList().should("be.visible");
  });

  //TEST 2
  it("2. Add item to cart updates badge", () => {
    // Usamos selector de clase genérico
    cy.get(".btn_inventory").first().click();
    InventoryPage.getCartBadge().should("have.text", "1");
  });

  //TEST 3
  it("3. Navigate to Cart Page", () => {
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    CartPage.getCheckoutButton().should("be.visible");
  });

  //TEST 4
  it("4. Checkout Step One Validation", () => {
    cy.get(".shopping_cart_link").click();
    CartPage.getCheckoutButton().click();

     cy.get("#first-name").type("Test");
    cy.get("#last-name").type("User");
    cy.get("#postal-code").type("12345");

    CheckoutStepOne.getContinueBtnId().click();
    cy.url().should("include", "/checkout-step-two.html");
  });

  //TEST 5
  it("5. User can Logout successfully", () => {
    cy.get("#react-burger-menu-btn").click();
    cy.get("#logout_sidebar_link").click();
    cy.get("#login-button").should("be.visible");
  });
});
