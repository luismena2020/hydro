import { When } from "@badeball/cypress-cucumber-preprocessor";
 When("hace click en Assets", () => {
/*     cy.get('span.anticon')
  .first()
  .should('be.visible') 
  .eq(2)
  .click() 
*/
/* cy.get('div[style*="z-index: 9999"]', { timeout: 15000 })
  //.should('not.exist')
  .should('not.be.visible')
  
  cy.get('div.flex.items-center')
.eq(0)
  .should('be.visible')
  .click() */
 


cy.get('[style="width: 56px;"] > :nth-child(1)')
.click()

cy.wait(3000);
//cy.get(':nth-child(3) > .ant-collapse-header > .ant-collapse-expand-icon')
cy.get('svg[data-icon="right"]')
  .eq(2)   // o el índice correcto
  .click({ force: true })

cy.wait(3000);

  cy.get('input.ant-checkbox-input')
  .check({ force: true })

}); 
 


