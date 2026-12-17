# Part A: BDD Shopping Cart (Cucumber + Java)

## Project Structure

- `src/main/java/shop/Cart.java` — Shopping cart business logic
- `src/test/resources/features/cart.feature` — Gherkin feature file (15 scenarios)
- `src/test/resources/junit-platform.properties` — Cucumber configuration & report plugins
- `src/test/java/shop/RunCucumberTest.java` — JUnit 5 Cucumber suite runner
- `src/test/java/shop/CartSteps.java` — Step definitions (reusable steps, DataTable, error handling)
- `src/test/java/shop/ParameterTypes.java` — Custom `{money}` parameter type
- `src/test/java/shop/Hooks.java` — `@Before`, `@After`, and `@AfterStep` hooks
- `src/test/java/shop/World.java` — Shared scenario state (injected via PicoContainer)
- `reports/cucumber-report.html` — Generated HTML test report
- `reports/cucumber-report.json` — Generated JSON test report

## Setup

1. Make sure **Java 17+** and **Apache Maven** are installed:
   ```powershell
   java -version
   mvn -version
   ```
2. Open the `bdd-shopping-cart` folder in a terminal and compile the project to download dependencies:
   ```powershell
   mvn test-compile
   ```

## Maven Run Commands

Run all scenarios:

```powershell
mvn test
```

Clean build and run all scenarios:

```powershell
mvn clean test
```

## Tag Commands (PowerShell)

Run only `@smoke` scenarios:

```powershell
mvn test "-Dcucumber.filter.tags=@smoke"
```

Run only `@regression` scenarios:

```powershell
mvn test "-Dcucumber.filter.tags=@regression"
```

Run only `@negative` scenarios:

```powershell
mvn test "-Dcucumber.filter.tags=@negative"
```

Exclude `@negative` scenarios:

```powershell
mvn test "-Dcucumber.filter.tags=not @negative"
```
