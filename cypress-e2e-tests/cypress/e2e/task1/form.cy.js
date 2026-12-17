describe('Task 1 - Form Test', () => {
  it('Form Test 1: Fill checkout form, submit, and assert confirmation', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Add an item and go to checkout
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    // Fill checkout form
    cy.get('[data-test="firstName"]').type('Hafsa');
    cy.get('[data-test="lastName"]').type('Riaz');
    cy.get('[data-test="postalCode"]').type('54000');
    cy.get('[data-test="continue"]').click();

    // Assert overview page then finish
    cy.get('.title').should('have.text', 'Checkout: Overview');
    cy.get('[data-test="finish"]').click();

    // Assert confirmation message
    cy.get('.complete-header')
      .should('be.visible')
      .and('have.text', 'Thank you for your order!');
  });
});