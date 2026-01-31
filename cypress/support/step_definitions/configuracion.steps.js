import { When } from "@badeball/cypress-cucumber-preprocessor";
 When("hace click en Setting", () => {
    cy.get('div[style*="z-index: 9999"]', { timeout: 20000 })
        .should("not.exist");

    cy.get('[data-icon="setting"]')
        .should("be.visible")
        .click({ force: true});
    cy.wait(6000);
}); 
 
 /* When("hace click en Setting", () => {
  cy.get('.anticon-setting', { timeout: 10000 })
    .should('be.visible')
    .click({ force: true }); 
}); */
