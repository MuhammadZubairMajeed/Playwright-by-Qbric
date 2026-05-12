Feature: Todo List management

  Scenario: User can add and complete tasks
    Given I am on the TodoMVC application page
    When I add the following tasks:
      | task       |
      | Option 1   |
      | Option 2   |
      | Option 3   |
    Then I should see the following tasks in the list:
      | task       |
      | Option 1   |
      | Option 2   |
      | Option 3   |
    When I mark all tasks as completed
    Then all tasks should be marked as completed

  Scenario: User can delete a todo item
    Given I am on the TodoMVC application page
    And the user has added "Finish the report" todo
    When the user clicks the delete button for "Finish the report"
    Then "Finish the report" should not be displayed in the todo list
