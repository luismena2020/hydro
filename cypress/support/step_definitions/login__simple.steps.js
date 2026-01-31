import { Given} from "@badeball/cypress-cucumber-preprocessor";

Given("el usuario ingresa credenciales en la aplicación web", () => {
  
 /*  cy.visit(
    "https://hydrodigitalaaddev.b2clogin.com/hydrodigitalaaddev.onmicrosoft.com/b2c_1_login/oauth2/v2.0/authorize?client_id=78727c4f-186b-43b4-8136-36026d182106&scope=78727c4f-186b-43b4-8136-36026d182106%20openid%20profile%20offline_access&redirect_uri=https%3A%2F%2Fwebportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net%2F&response_type=code&response_mode=fragment"
  );
});
 */
  //cy.visit("https://webportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net/");
 // cy.visit("https://hydrodigitalaaddev.b2clogin.com");

   /*  cy.visit(
    "https://hydrodigitalaaddev.b2clogin.com/hydrodigitalaaddev.onmicrosoft.com/b2c_1_login/oauth2/v2.0/authorize?client_id=78727c4f-186b-43b4-8136-36026d182106&scope=78727c4f-186b-43b4-8136-36026d182106%20openid%20profile%20offline_access&redirect_uri=https%3A%2F%2Fwebportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net%2F&client-request-id=019ba552-c42e-77af-a075-df12c411e084&response_mode=fragment&response_type=code&x-client-SKU=msal.js.browser&x-client-VER=3.30.0&client_info=1&code_challenge=XnOjdREBjyaWA_FYZ1ERgOpeUt1egLFwU9kzJ6AEiQk&code_challenge_method=S256&nonce=019ba552-c43c-7efe-8593-02b25ecd1600&state=eyJpZCI6IjAxOWJhNTUyLWM0MmYtNzU4YS04MDZiLWY5Yjc2YzYwZTZlZiIsIm1ldGEiOnsiaW50ZXJhY3Rpb25UeXBlIjoicmVkaXJlY3QifX0%3D"
   // "https://hydrodigitalaaddev.b2clogin.com/hydrodigitalaaddev.onmicrosoft.com/b2c_1_login/oauth2/v2.0/authorize?client_id=78727c4f-186b-43b4-8136-36026d182106&scope=78727c4f-186b-43b4-8136-36026d182106%20openid%20profile%20offline_access&redirect_uri=https%3A%2F%2Fwebportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net%2F&response_mode=fragment&response_type=code"
  );   */
  cy.visit('https://webportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net/');

  cy.origin(
    "https://hydrodigitalaaddev.b2clogin.com",
    //"https://webportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net/",
    () => {
      //cy.get('[id="email"]').type("jovita.herrera@qa.hydrodigital.com"),

      
      cy.get('#email').type("jovita.herrera@qa.hydrodigital.com"),
      //cy.get('[id="password"]').type("Default$23"),
                cy.get('#password').type("Default$23"),
                cy.get("button[type='submit']").click();

    }
  );


});

