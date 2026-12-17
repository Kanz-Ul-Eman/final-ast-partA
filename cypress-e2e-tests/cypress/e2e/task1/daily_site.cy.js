describe('Task 1 - Bonus 5: Daily Website Test (Wikipedia)', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('https://en.wikipedia.org/wiki/Main_Page');
  });

  it('Visits Wikipedia homepage and verifies main elements', () => {
    cy.url().should('include', 'wikipedia.org');
    cy.get('input[name="search"]').first().should('be.visible');
  });

  it('Searches for Software testing and verifies the article page', () => {
    cy.get('input[name="search"]').first().type('Software testing{enter}');
    cy.url().should('include', '/wiki/Software_testing');
    cy.get('#firstHeading').should('contain.text', 'Software testing');
    cy.contains('Software testing').should('be.visible');
  });
});