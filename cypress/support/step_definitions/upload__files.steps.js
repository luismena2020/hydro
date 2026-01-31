
import { When } from "@badeball/cypress-cucumber-preprocessor";


When("hace click en Upload Files", () => {
   cy.contains("Upload Files").click({ force: true });
});

When("hace click en Upload GIS Files", () => {
    cy.get(".ant-spin", { timeout: 15000 }).should("not.exist");
        cy.get(".ant-modal-mask").should("not.exist");

        cy.contains("button", "Upload GIS Files").click();
});

When("hace click en Add Files", () => {
    cy.contains("button", "Add Files").click();

});

When("carga archivo json", () => {
      cy.get(".ant-upload")
            .find('input[type="file"]')
            .attachFile({
                filePath: "maps/S67_valves.geojson",
                encoding: "utf-8"
            });

//----------------  seleccionar  Type ----------------
 cy.get('.ant-select-selector').eq(0).click()
cy.wait(2000);
cy.get('.ant-select-dropdown')
  .contains('.ant-select-item-option', 'TANK')
  .click()


//--------------- seleccionar Location ----------------



   cy.get('.ant-select-selector').eq(1).click()
cy.wait(2000);


cy.get('.ant-select-dropdown')
  .should('be.visible')
  .contains('.ant-select-tree-title', 'Defiance')
  .click()

//---aceptar



cy.contains('button', 'Accept')
  .should('be.visible')
  .click()
 

}); 

    




      
 

       

        
        //--------------------------- upload gis
        /* 
            cy.get(".anticon-plus-circle")
          .closest("button")
          .click();
         */



      

            //----------------  Seleccionar ubicacion en el mapa
   //cy.contains("button", "Accept").click();

        //cy.contains("Upload complete", { timeout: 15000 }).should("be.visible");

   
















