const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'eh2oj9',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    experimentalstudio: true,
  },
});
