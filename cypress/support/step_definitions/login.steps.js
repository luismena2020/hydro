import { Given, When } from "@badeball/cypress-cucumber-preprocessor";

Given("el usuario ingresa a la aplicación web", () => {


  cy.visit("https://webportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net/");

});



When("inicia sesión con credenciales válidas", () => {


  //-------------------------------------------------------------
  cy.origin(
    "https://hydrodigitalaaddev.b2clogin.com",

    () => {


      cy.get('#email').type("jovita.herrera@qa.hydrodigital.com"),

        cy.get('#password').type("Default$23"),
        cy.get("button[type='submit']").click();

    }
  );
  cy.wait(10000);


});

