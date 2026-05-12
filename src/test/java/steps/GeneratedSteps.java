package steps;

import com.microsoft.playwright.*;
import io.cucumber.datatable.DataTable;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

import java.util.List;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

public class GeneratedSteps {

    private Page page;
    private Browser browser;
    private Playwright playwright;

    @Before
    public void setUp() {
        playwright = Playwright.create();
        browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(true));
        page = browser.newPage();
    }

    @After
    public void tearDown() {
        if (page != null) {
            page.close();
        }
        if (browser != null) {
            browser.close();
        }
        if (playwright != null) {
            playwright.close();
        }
    }

    @Given("I am on the TodoMVC application page")
    public void i_am_on_the_todomvc_application_page() {
        page.navigate("https://todomvc.com/examples/react/dist/");
    }

    @When("I add the following tasks:")
    public void i_add_the_following_tasks(DataTable dataTable) {
        List<String> tasks = dataTable.column(0).subList(1, dataTable.height());
        Locator newTodo = page.getByPlaceholder("What needs to be done?");
        for (String task : tasks) {
            newTodo.fill(task);
            newTodo.press("Enter");
        }
    }

    @Then("I should see the following tasks in the list:")
    public void i_should_see_the_following_tasks_in_the_list(DataTable dataTable) {
        List<String> expectedTasks = dataTable.column(0).subList(1, dataTable.height());
        Locator taskLabels = page.locator(".todo-list li label");
        assertThat(taskLabels).hasText(expectedTasks.toArray(new String[0]));
    }

    @When("I mark all tasks as completed")
    public void i_mark_all_tasks_as_completed() {
        Locator items = page.locator(".todo-list li .toggle");
        long count = items.count();
        for (int i = 0; i < count; i++) {
            items.nth(i).check();
        }
    }

    @Then("all tasks should be marked as completed")
    public void all_tasks_should_be_marked_as_completed() {
        Locator items = page.locator(".todo-list li");
        long count = items.count();
        for (int i = 0; i < count; i++) {
            assertThat(items.nth(i)).hasClass("completed");
        }
    }

    @Given("the user has added {string} todo")
    public void the_user_has_added_todo(String task) {
        Locator newTodo = page.getByPlaceholder("What needs to be done?");
        newTodo.fill(task);
        newTodo.press("Enter");
    }

    @When("the user clicks the delete button for {string}")
    public void the_user_clicks_the_delete_button_for(String task) {
        Locator todoItem = page.locator(".todo-list li").filter(new Locator.FilterOptions().setHasText(task));
        todoItem.hover();
        todoItem.locator(".destroy").click();
    }

    @Then("{string} should not be displayed in the todo list")
    public void should_not_be_displayed_in_the_todo_list(String task) {
        Locator todoItem = page.locator(".todo-list li").filter(new Locator.FilterOptions().setHasText(task));
        assertThat(todoItem).hasCount(0);
    }
}
