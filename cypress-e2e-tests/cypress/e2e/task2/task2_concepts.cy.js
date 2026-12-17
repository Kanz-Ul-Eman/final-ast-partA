describe('Part B - Task 2: Assertions, Aliases, Custom Command & beforeEach', () => {
  beforeEach(() => {
    // Using the custom command defined in cypress/support/commands.js
    cy.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
  });

  it('Assertion 1 (be.visible): Verifies app logo is visible', () => {
    cy.get('.app_logo').should('be.visible');
  });

  it('Assertion 2 (have.text): Verifies page heading text', () => {
    cy.get('.title').should('have.text', 'Products');
  });

  it('Assertion 3 (have.attr): Verifies product image has src attribute', () => {
    cy.get('.inventory_item_img img')
      .first()
      .should('have.attr', 'src');
  });

  it('Negative Assertion (not.exist): Verifies cart badge does not exist when cart is empty', () => {
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('Alias Practice: Uses aliases (.as) to reuse DOM elements and verify cart update', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('addBackpackBtn');
    cy.get('@addBackpackBtn').should('be.visible').click();

    cy.get('.shopping_cart_badge').as('cartBadge');
    cy.get('@cartBadge').should('be.visible').and('have.text', '1');
  });

  it('Alias Practice 2: Uses alias with cart navigation and asserts item in cart', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('.shopping_cart_link').as('cartLink').click();

    cy.url().should('include', '/cart.html');
    cy.get('.inventory_item_name')
      .should('be.visible')
      .and('contain.text', 'Sauce Labs Bike Light');
  });
});