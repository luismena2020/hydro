class LoginPage {
  visit() {
    cy.visit("https://example.com");
  }

  login(user, pass) {
    cy.get("#user").type(user);
    cy.get("#password").type(pass);
    cy.get("#login").click();
  }
}

export default new LoginPage();
