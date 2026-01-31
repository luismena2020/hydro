// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import 'cypress-file-upload';
import 'cypress-real-events/support'

beforeEach(() => {
  cy.intercept('POST', '**/sentry.io/**', {
    statusCode: 204
  });
});


Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Sentry') ||
    err.message.includes('ResizeObserver')) {
    return false;
  }
});

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes("Cannot read properties of null")) {
    return false; // evita que Cypress falle
  }
});
