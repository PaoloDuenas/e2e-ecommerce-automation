import InventoryPage from "../support/pages/InventoryPage";
import CartPage from "../support/pages/CartPage";
import CheckoutStepOne from "../support/pages/CheckoutStepOne";
import CheckoutStepTwo from "../support/pages/CheckoutStepTwo";
import CheckoutComplete from "../support/pages/CheckoutComplete";

const data = require("../fixtures/sauceData.json");

describe("Regression Test Suite - Advanced (Data-Test/Fixtures)", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/*.jpg").as("imagesLoaded");
    cy.log("Intercept configurado");

    cy.loginStandard();
  });

  afterEach(() => {
    cy.resetAppState();
  });

  // TEST 1
  it("1. Add specific product from Fixture using Data-Test", () => {
    const product = data.products[0];

    InventoryPage.getAddToCartBtn(product.name).click();
    InventoryPage.getCartBadge().should("have.text", "1");
  });

  // TEST 2
  it("2. Validate Price Logic (Async)", () => {
    const product = data.products[1];

    InventoryPage.getProductPrice(product.name).then(($priceText) => {
      const priceString = $priceText.replace("$", "");
      const priceNumber = parseFloat(priceString);

      cy.log(`El precio capturado es: ${priceNumber}`);

      expect(priceNumber).to.equal(9.99);
      expect(priceNumber).to.be.lessThan(10);
    });
  });

  // TEST 3
  it("3. Verify Cart and Advance to Checkout", () => {
    InventoryPage.getAddToCartBtn(data.products[0].name).click();

    cy.get('[data-test="shopping-cart-link"]').click();
    CartPage.getCartItem(data.products[0].name).should("be.visible");

    CartPage.getCheckoutButtonDataTest().click();
    CheckoutStepOne.fillInformation("Juan", "Regression", "99999");
    CheckoutStepOne.continue();

    cy.url().should("include", "/checkout-step-two.html");
  });

  // TEST 4
  it("4. Verify Checkout Overview and Finish", () => {
    InventoryPage.getAddToCartBtn(data.products[0].name).click();
    cy.get('[data-test="shopping-cart-link"]').click();
    CartPage.getCheckoutButtonDataTest().click();
    CheckoutStepOne.fillInformation("Ana", "Test", "12345");
    CheckoutStepOne.continue();

    CheckoutStepTwo.getTitle().should("contain", "Checkout: Overview");
    CheckoutStepTwo.getItemName(data.products[0].name).should("be.visible");
    CheckoutStepTwo.getPaymentInfo().should("exist");

    CheckoutStepTwo.getFinishBtnDataTest().click();
    cy.url().should("include", "/checkout-complete.html");
  });

  // TEST 5
  it("5. Verify Complete Page and Back Home", () => {
    InventoryPage.getAddToCartBtn(data.products[0].name).click();
    cy.get('[data-test="shopping-cart-link"]').click();
    CartPage.getCheckoutButtonDataTest().click();
    CheckoutStepOne.fillInformation("A", "B", "1");
    CheckoutStepOne.continue();
    CheckoutStepTwo.getFinishBtnDataTest().click();

    CheckoutComplete.getCompleteHeader().should(
      "contain",
      "Thank you for your order!"
    );
    CheckoutComplete.getImageContainer().should("be.visible");

    CheckoutComplete.getBackHomeBtn().click();
    InventoryPage.getInventoryList().should("be.visible");
  });
});
