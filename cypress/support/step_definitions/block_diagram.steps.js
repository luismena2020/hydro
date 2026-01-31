import { When } from "@badeball/cypress-cucumber-preprocessor";
 When("hace click en block diagram", () => {

    cy.get('[aria-describedby=":r16:"] > .ant-menu-title-content').click()
    cy.wait(3000);

}); 
 
When("hace click en Add diagram", () => {

    cy.get('.sc-beySbL').click()
    cy.wait(3000);

    

}); 
