describe('Task 1 - Navigation Tests', () => {
  it('Navigation Test 1: Click menu link and assert correct page opens', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('#react-burger-menu-btn').click();
    cy.get('#about_sidebar_link').should('be.visible');
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  it('Navigation Test 2: Visit 2 different pages in sequence and assert headings', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Page 1: Products (Inventory)
    cy.get('.title').should('have.text', 'Products');

    // Page 2: Cart
    cy.get('.shopping_cart_link').click();
    cy.get('.title').should('have.text', 'Your Cart');
  });
});