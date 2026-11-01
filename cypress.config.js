
const { defineConfig } = require("cypress");
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
    video: true,                 // 1. Enable video recording
    videoCompression: 32,        // 2. Optional: Adjust compression (0 to 51, lower is higher quality)
    videosFolder: 'cypress/videos',// 3. Optional: Customize where videos are saved

    reporter: 'cypress-mochawesome-reporter', // Set global reporter
    reporterOptions: {
        reportDir: 'cypress/reports/html',
        charts: true,                // Generates dashboard charts
        reportPageTitle: 'E2E Report', // Title of the HTML page
        embeddedScreenshots: true,   // Automatically embeds failure screenshots
        inlineAssets: true,          // Inline CSS/JS to keep the HTML file standalone
        saveJson: true,
        overwrite: false,            // Prevents parallel workers from deleting each other's files
        saveHtml: true               // Ensures unique HTML chunks are generated per parallel spec,
    },
    allowCypressEnv: false,

    e2e: {
        baseUrl: 'https://www.testmuai.com/selenium-playground/',
        setupNodeEvents(on, config) {

            on('task', {
                log(message) {
                    console.log(message);
                    return null;
                },

            })
        }
    }
})