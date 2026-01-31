import { When } from "@badeball/cypress-cucumber-preprocessor";
 When("hace click en KPIs", () => {

   //cy.get('[aria-describedby=":r14:"] > .ant-menu-title-content').click
   cy.contains("KPIs").click({ force: true });
cy.wait(3000);


}); 
 
When("hace click en Add kpi", () => {

    cy.contains("button", "Add Kpi")
      .click({ force: true });    

}); 














