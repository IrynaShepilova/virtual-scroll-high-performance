describe('Virtual Scroll High Performance', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('opens the application', () => {
    cy.contains('Virtual Scroll High Performance').should('be.visible');
    cy.contains('Users').should('be.visible');
    cy.contains('Posts').should('be.visible');
    cy.contains('Showing 10000 of 10000').should('be.visible');
  });

  it('searches posts', () => {
    cy.get('[data-cy="post-search"]').type('angular');

    cy.url().should('contain', 'search=angular');

    cy.get('[data-cy="post-card-button"]')
      .should('have.length.greaterThan', 0);

    cy.get('[data-cy="posts-count"]')
      .should('contain.text', 'Showing')
      .and('not.contain.text', 'Showing 10000 of 10000');
  });

  it('filters posts by selected user', () => {
    cy.get('[data-cy="user-card-button"][data-user-id="1"]').click();

    cy.url().should('contain', 'users=1');

    cy.get('[data-cy="posts-count"]')
      .should('not.contain.text', 'Showing 10000 of 10000');

    cy.get('[data-cy="post-card-button"]')
      .should('have.length.greaterThan', 0)
      .each(($post) => {
        cy.get('[data-cy="post-card-button"]').should('have.attr', 'data-user-id', '1');
      });
  });

  it('filters posts by selected users', () => {
    cy.get('[data-cy="user-card-button"][data-user-id="1"]').click();
    cy.get('[data-cy="user-card-button"][data-user-id="2"]').click();

    cy.url().should('match', /users=1(%2C|,)2/);

    cy.get('[data-cy="post-card-button"]')
      .should('have.length.greaterThan', 0)
      .each(($post) => {
        const userId = $post.attr('data-user-id');
        expect(['1', '2']).to.include(userId);
      });

    cy.get('[data-cy="posts-count"]')
      .should('not.contain.text', 'Showing 10000 of 10000');
  });

  it('opens post dialog with comments', () => {
    cy.get('[data-cy="post-card-button"]')
      .first()
      .click();

    cy.get('[data-cy="post-dialog"]')
      .should('be.visible');

    cy.get('[data-cy="post-dialog-title"]')
      .should('be.visible');

    cy.contains(/Comments \(\d+\)/)
      .should('be.visible');

    cy.get('[data-cy="post-comment"]')
      .should('have.length.greaterThan', 0);

    cy.get('[data-cy="post-dialog-close"]')
      .click();

    cy.get('[data-cy="post-dialog"]')
      .should('not.exist');
  });

  it('restores state from URL', () => {
    cy.visit('/?users=1,2&search=angular&sort=title');

    cy.get('[data-cy="user-card-button"][data-user-id="1"]')
      .should('have.class', 'selected');

    cy.get('[data-cy="user-card-button"][data-user-id="2"]')
      .should('have.class', 'selected');

    cy.get('[data-cy="post-search"]')
      .should('have.value', 'angular');

    cy.get('[data-cy="post-sort"]')
      .should('have.value', 'title');

    cy.get('[data-cy="posts-count"]')
      .should('not.contain.text', 'Showing 10000 of 10000');

    cy.get('[data-cy="post-card-button"]')
      .should('have.length.greaterThan', 0)
      .each(($post) => {
        const userId = $post.attr('data-user-id');
        expect(['1', '2']).to.include(userId);
      });
  });


});
