import { When } from "@badeball/cypress-cucumber-preprocessor";

When("hace click en User Manager", () => {
   cy.contains("User Manager").click({ force: true });
});

When("hace click en New user", () => {
   cy.contains("button", "New user")
      .click({ force: true });
      cy.wait(10000);
});


//-----nuevo usuario
//- user information-------------
//-nombres

//cy.get('#firstName').type('Juan');
When("ingresar datos en user information", () => {
   cy.get("#firstName")
      .should("be.visible")
      .clear()
      .type("Juan");
   //---apellido
   cy.get("#lastName")
      .should("be.visible")
      .clear()
      .type("Pérez");
   //---email
   cy.get("#email")
      .should("be.visible")
      .clear()
      .type("juan.perez@test.com");
   //-----time zone
   // Haz click para abrir la lista
   cy.get('#timeZone').parent().click();

   cy.get('div.ant-select-item-option-content')
      .contains("(GMT-05:00) New York, Lima, Bogotá")
      .click({ force: true });

   //- role
   cy.get('#roleId').parent().click();

   cy.get('div.ant-select-item-option-content')
      .contains("Administrator")
      .click({ force: true });


   //--telefono
   cy.get("#phoneNumber")
      .should("be.visible")
      .clear()
      .type("+977 9841298567");

   //-passwod--
   cy.get("#password")
      .should("be.visible")
      .clear()
      .type("P@ssw0rd123");

   //---re password
   cy.get("#rePassword")
      .should("be.visible")
      .clear()
      .type("P@ssw0rd123", { log: false });

   //--- theme
   cy.get('#themeId').parent().click();

   cy.get('div.ant-select-item-option-content')
      .contains("Light")
      .click({ force: true });

   //---grabar y continuar
   cy.contains('button', 'Save and continue')
      .should('be.visible')
      .click();

});

//----assign location----------------
//--- regions


When("ingresar datos en assign location", () => {

cy.get('#rc_select_10').parent().click({ force: true });

// 2. Esperar que aparezcan las opciones y seleccionar la correcta
cy.get('div.ant-select-item-option-content')
   .contains("Canada")
   .click({ force: true });

//---------- locations
cy.get('#rc_select_11').parent().click({ force: true });


// 2. Seleccionar la opción que contiene el texto
cy.get('div.ant-select-item-option-content')
   .contains("Canada Test")
   .click({ force: true });

//--- click en chechbox oculto


cy.contains('.itemTreeContainer span', 'Canada Test')
  .parents('.itemTreeContainer')
  .realHover()

cy.contains('.itemTreeContainer span', 'Canada Test')
  .parents('.itemTreeContainer')
  .find('.flagItemTree')
  .should('be.visible')
  .click()


//--- guardar


// Hacer click en el botón "Save"
cy.contains('span.button-label', 'Save')
   .parent('button') // sube al botón padre
   .click();

});
