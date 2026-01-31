const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const addCucumberPreprocessorPlugin =
  require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;
const createEsbuildPlugin =
  require("@badeball/cypress-cucumber-preprocessor/esbuild").createEsbuildPlugin;



module.exports = defineConfig({


  e2e: {
    baseUrl: "https://webportalhdv2qa-dff0bzd6cycch7h2.z01.azurefd.net",
    defaultCommandTimeout: 10000,
    setupNodeEvents(on, config) {
      // plugins aquí
    },
    experimentalSessionAndOrigin: true,
    specPattern: "**/*.feature",
    //stepDefinitions: "cypress/support/step_definitions/**/*.js", // ruta correcta
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },
   
  },
  
 /*  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: true
  }, */

});
