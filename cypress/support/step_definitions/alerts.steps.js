import { When } from "@badeball/cypress-cucumber-preprocessor";
 When("hace click en Alerts", () => {

    cy.get('[aria-describedby=":r1c:"] > .ant-menu-title-content').click()
    cy.wait(3000);

}); 
 
When("hace click en Add Alert", () => {

    cy.get('.sc-beySbL').click()
    cy.wait(3000);

    

}); 
