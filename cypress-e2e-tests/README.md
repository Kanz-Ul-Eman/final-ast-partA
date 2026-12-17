# Part B: Cypress E2E Tests

End-to-end (E2E) test suite built with **Cypress v16** targeting [SauceDemo](https://www.saucedemo.com) and Wikipedia (bonus daily-site test).

## Project Structure

```text
cypress-e2e-tests/
├── cypress/
│   ├── e2e/
│   │   ├── task1/
│   │   │   ├── login.cy.js           # Valid, invalid password, and empty-field login tests
│   │   │   ├── navigation.cy.js      # Menu link & sequential page navigation tests
│   │   │   ├── form.cy.js            # Checkout form submission & order confirmation test
│   │   │   ├── extra_practice.cy.js  # Bonus: visibility, dropdown sort, logout, screenshot, cy.contains()
│   │   │   └── daily_site.cy.js      # Bonus: Wikipedia homepage & search test (1280x720)
│   │   └── task2/
│   │       └── task2_concepts.cy.js  # Chained assertions, aliases (.as), custom command, beforeEach
│   ├── fixtures/
│   ├── screenshots/                  # Auto-generated screenshot from cy.screenshot()
│   └── support/
│       ├── commands.js               # Custom cy.login(username, password) command
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

## Setup

1. Open the `cypress-e2e-tests` folder in a terminal (PowerShell).
2. Install dependencies:
   ```powershell
   npm install
   ```

## How to Run the Tests

### 1. Interactive Mode (Cypress Test Runner)

```powershell
npx cypress open
```

1. Select **E2E Testing**.
2. Choose **Edge** and click **Start E2E Testing**.
3. Click any `.cy.js` file under `cypress/e2e/task1/` or `cypress/e2e/task2/` to run it.
