import { When } from "@badeball/cypress-cucumber-preprocessor";


When("hace click en Locations", () => {
    // Espera que no haya loaders u overlays activos
/* cy.get(".ant-spin", { timeout: 10000 }).should("not.exist");
cy.get(".ant-modal-mask", { timeout: 10000 }).should("not.exist");
*/
// Click en Locations



cy.contains("span.ant-menu-title-content", "Locations")
  .should("be.visible")
  .click({ force: true }); 

   //cy.contains("Locations").click({ force: true });
});

When("hace click en View Locations", () => {
    
// Hacer click en Locations
/* cy.contains("span.ant-menu-title-content", "View Locations")
  .should("be.visible")
  .click({ force: true }); */
   cy.contains("View Locations").click({ force: true });
});

When("hace click en Add location", () => {
    cy.get(".ant-spin", { timeout: 10000 }).should("not.exist");
    cy.get(".ant-modal-mask").should("not.exist");

    cy.contains("button", "Add location").click();
});

When("ingresa información en formulario", () => {
    cy.get("#name")
        .should("be.visible")
        .type("Breña");

    //------------------------
    cy.get('input[type="number"][min="-180"][max="180"]')
        .should("be.visible")
        .clear()
        .type("-77.0444");
    //-----------------------------------
    cy.get('input[type="number"][min="-90"][max="90"]')
        .should("be.visible")
        .focus()
        .type("{selectall}{backspace}")
        .type("-12.0607");
    //-------------------------
    /* cy.get("#zoom")
        .should("have.value", "12"); */
    //------------
    cy.contains("button", "Accept")
        .should("be.visible")
        .and("not.be.disabled")
        .click();

}); 

    



