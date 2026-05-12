package todoapp.tests.runner;

import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;
import org.junit.runner.RunWith;

@RunWith(Cucumber.class)
@CucumberOptions(
    features = "src/test/resources/features",
    glue     = {"todoapp.tests.steps"},
    plugin   = {"pretty", "html:target/cucumber-reports/report.html"},
    dryRun   = false
)
public class TestRunner {
}
