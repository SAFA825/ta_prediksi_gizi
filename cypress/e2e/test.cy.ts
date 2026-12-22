describe('Login', () => {
  it('shows the login page', () => {
    cy.visit('/')
    cy.contains('ion-button', 'Masuk')
  })
})
