package shop;

import io.cucumber.java.After;
import io.cucumber.java.AfterStep;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;

public class Hooks {
    private final World world;

    public Hooks(World world) {
        this.world = world;
    }

    @Before
    public void setUp() {
        world.reset();
    }

    @After
    public void tearDown() {
        world.cart = null;
        world.lastException = null;
    }

    @AfterStep
    public void afterStep(Scenario scenario) {
        if (scenario.isFailed()) {
            String msg = "Step failed in scenario: " + scenario.getName();
            System.out.println(msg);
            scenario.attach(msg, "text/plain", "Failure Info");
        }
    }
}