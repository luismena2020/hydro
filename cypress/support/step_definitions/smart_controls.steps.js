import { When } from "@badeball/cypress-cucumber-preprocessor";
 When("hace click en Smart Controls", () => {



cy.get('[aria-describedby=":r1e:"] > .ant-menu-title-content')
.click()

cy.wait(3000);

}); 
 
When("hace click en Add Controller", () => {

    cy.contains("button", "Add Controller")
      .click({ force: true });    

}); 

When("ingresar datos en formulario Add Controllers", () => {
    cy.get('#name')
        .should("be.visible")
        .type("control1");

    //------------------------
cy.get('rc_select_3').click
cy.get('.ant-select-selection-item')
      .contains("Defiance")
      .click({ force: true });

}); 


