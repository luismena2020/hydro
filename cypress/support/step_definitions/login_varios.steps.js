import { Given, When } from '@badeball/cypress-cucumber-preprocessor'

Given('el usuario está en la página de login', () => {
  
 cy.visit('https://webportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net/');
  //cy.visit('https://hydrodigitalaaddev.b2clogin.com/hydrodigitalaaddev.onmicrosoft.com/b2c_1_login/oauth2/v2.0/authorize?client_id=78727c4f-186b-43b4-8136-36026d182106&scope=78727c4f-186b-43b4-8136-36026d182106%20openid%20profile%20offline_access&redirect_uri=https%3A%2F%2Fwebportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net%2F&client-request-id=019b4ecc-dfa9-78d0-8922-c48f985648f7&response_mode=fragment&response_type=code&x-client-SKU=msal.js.browser&x-client-VER=3.30.0&client_info=1&code_challenge=VVvXo-7rirTtBMtS28m2bG44t___j_mdlrJRvZ5h7IA&code_challenge_method=S256&nonce=019b4ecc-dfb5-7c21-a44d-ad134a75a413&state=eyJpZCI6IjAxOWI0ZWNjLWRmYWEtNzgyMS1hNzk1LWQ4YTA3ODA2Y2FlMSIsIm1ldGEiOnsiaW50ZXJhY3Rpb25UeXBlIjoicmVkaXJlY3QifX0%3D')
})



When('ingresa {string} y {string}', (user, password) => {

  cy.origin(
    'https://hydrodigitalaaddev.b2clogin.com',
    { args: { user, password } },
    ({ user, password }) => {

     
      cy.get('#email')
    .should('be.visible')
    .clear()
    .type(user)

  cy.get('#password')
    .should('be.visible')
    .clear()
    .type(password, { log: false })

  cy.get('button[type="submit"]')
    .should('be.enabled')
    .click()
    }
  )
  cy.wait(18000);
})

