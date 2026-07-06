describe('template spec', () => {
  it('test1', () => {
    cy.visit('https://www.youtube.com/watch?v=oJV5whmzfZI&t=1062s')
    
    cy.get('button[aria-label="Guide"] div').click();
    cy.get('tp-yt-paper-item[focused=""]').click();
    cy.get('#center [name="search_query"]').click();
    cy.get('#center [name="search_query"]').type('test{enter}');
    cy.get('#center button.ytSearchboxComponentClearButton div.ytSpecTouchFeedbackShapeFill').click();
  });

  it('uapp', function() {
    cy.visit('https://portal-test.uapp.uk/')
    
  });

  it('test3', function() {
    cy.visit('https://portal-test.uapp.uk')
    
  });
})