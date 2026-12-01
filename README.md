# Cypress CI/CD Integration

![Cypress E2E Automation Pipeline](https://github.com)

An end-to-end (E2E) test automation framework built with **Cypress (v16.2.1)** and **JavaScript**, targeting the **TestMu AI Selenium Playground** (`https://www.testmuai.com/selenium-playground/`) and integrated with **GitHub Actions** for continuous testing.

## ✨ Key Features

- **XPath & CSS Selector Support**: Configured with `@cypress/xpath` alongside native Cypress commands for flexible element locators.
- **Rich HTML & JSON Reporting**: Integrated with `cypress-mochawesome-reporter` (`cypress/reports/html`), featuring interactive dashboard charts, standalone inline assets, and embedded failure screenshots.
- **Automated Video & Screenshot Capture**: Records compressed test execution videos (`cypress/videos`) and captures screenshots automatically when assertions fail (`cypress/screenshots`).
- **Automated CI/CD Pipeline**: Uses `cypress-io/github-action@v6` to cache dependencies, run tests headlessly on Chrome, and upload failure screenshots and test videos as GitHub Actions artifacts.

## 📂 Project Structure

```text
Cypress-CI-CD-Integration-/
├── .github/workflows/       # GitHub Actions CI/CD workflow definitions
├── cypress/
│   ├── e2e/                 # End-to-end test specifications
│   ├── fixtures/            # Static test data files
│   ├── reports/html/        # Generated Mochawesome HTML & JSON reports
│   ├── screenshots/         # Screenshots captured on test failure
│   ├── support/             # Custom commands and global setup
│   └── videos/              # Recorded test execution videos
├── .gitignore               # Git ignore rules
├── cypress.config.js        # Cypress baseUrl, video, and Mochawesome reporter config
├── package-lock.json        # Locked dependency tree
└── package.json             # Project dependencies (cypress, cypress-mochawesome-reporter, @cypress/xpath)
```

## 🚀 Prerequisites

- [Node.js](https://nodejs.org) (v18 or higher recommended)
- [npm](https://npmjs.com)
- Google Chrome installed locally

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Cypress-CI-CD-Integration-
   ```

2. **Install dependencies:**
   ```bash
   npm ci
   ```

## 🧪 Running Tests

- **Open the Cypress Interactive Test Runner:**
  ```bash
  npx cypress open
  ```

- **Run all tests headlessly in Electron (default):**
  ```bash
  npx cypress run
  ```

- **Run all tests headlessly in Chrome (matching CI):**
  ```bash
  npx cypress run --browser chrome
  ```

- **View Mochawesome HTML Reports:**
  After running tests, open the generated HTML report inside `cypress/reports/html/` in any web browser.

## 🔄 CI/CD Workflow (GitHub Actions)

The **Cypress E2E Automation Pipeline** runs automatically on every `push` or `pull_request` targeting `main` or `master` on `ubuntu-latest`:

1. **Checkout Repository**: Clones the repository using `actions/checkout@v4`.
2. **Run Cypress Tests**: Installs dependencies, caches Cypress binaries, and executes the E2E suite on **Chrome** via `cypress-io/github-action@v6`.
3. **Upload Failure Screenshots**: Archives `cypress/screenshots` as a `cypress-screenshots` artifact (`if: failure()`, retained for **7 days**).
4. **Upload Test Videos**: Archives `cypress/videos` as a `cypress-videos` artifact (`if: always()`, retained for **7 days**).

> **Note:** Update `cypress.yml` in the status badge URL at the top of this file if your `.github/workflows/` YAML file uses a different filename.

## 🤝 Contributing

1. Fork the repository.
2. Create a new feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m 'Add new test spec'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a Pull Request.
