const { defineConfig } = require("cypress");
const { timestamp } = require("rxjs");

module.exports = defineConfig({
  projectId: "3mtbzu",
  // ...rest of the Cypress project config
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    video: true,
    reporter: 'mochawesome',
    reporterOptions: {
      reportDIr: 'cypress/results',
      overwrite: false,
      html: false,
      json: true,
      timestamp: "mmddyyyy_hhmmss" }
    },
});
