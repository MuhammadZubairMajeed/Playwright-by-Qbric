const { test, expect } = require('@playwright/test');

test.describe('ToDoMVC', () => {
  const TODO_ITEMS = [
    'Option 1',
    'Option 2',
    'Option 3'
  ];

  test('should allow me to add todo items', async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');

    // create a new todo locator
    const newTodo = page.getByPlaceholder('What needs to be done?');

    // Create 3 items.
    for (const item of TODO_ITEMS) {
      await newTodo.fill(item);
      await newTodo.press('Enter');
    }

    // Assert that the items are in the list.
    //await expect(page.getByTestId('todo-title')).toHaveText(TODO_ITEMS);
    await expect(page.locator('.todo-list li label')).toHaveText(TODO_ITEMS);

    // Check each item one by one.
    for (let i = 0; i < TODO_ITEMS.length; i++) {
      const item = page.locator('.todo-list li').nth(i);
      await item.locator('.toggle').check();
      await expect(item).toHaveClass('completed');
    }
  });

  test('should allow me to add, complete, delete and filter tasks', async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');
    const newTodo = page.getByPlaceholder('What needs to be done?');
    const tasks = [
      "Open the car door",
      "Sit in the car",
      "Turn the switch on",
      "Start the car",
      "Put the gear in D mode",
      "Drive the car"
    ];

    for (const task of tasks) {
      await newTodo.fill(task);
      await newTodo.press('Enter');
    }

    // Mark first two tasks as completed
    await page.locator('.todo-list li .toggle').nth(0).check();
    await page.locator('.todo-list li .toggle').nth(1).check();

    // Delete the last task
    await page.locator('.todo-list li').last().hover();
    await page.locator('.todo-list li .destroy').last().click();

    // Click on Active and check count
    await page.locator('.filters a[href="#/active"]').click();
    let listItems = page.locator('.todo-list li');
    console.log('Active tasks count:', await listItems.count());
    await expect(listItems).toHaveCount(3);

    // Click on All and check count
    await page.locator('.filters a[href="#/"]').click();
    listItems = page.locator('.todo-list li');
    console.log('All tasks count:', await listItems.count());
    await expect(listItems).toHaveCount(5);

    // Click on Completed and check count
    await page.locator('.filters a[href="#/completed"]').click();
    listItems = page.locator('.todo-list li');
    console.log('Completed tasks count:', await listItems.count());
    await expect(listItems).toHaveCount(2);
  });

  test('should allow me to delete a todo item', async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');

    const newTodo = page.getByPlaceholder('What needs to be done?');

    await newTodo.fill('Task 1');
    await newTodo.press('Enter');
    await newTodo.fill('Task 2');
    await newTodo.press('Enter');

    await expect(page.locator('.todo-list li label')).toHaveText(['Task 1', 'Task 2']);

    const firstItem = page.locator('.todo-list li').nth(0);
    await firstItem.hover();
    await firstItem.locator('.destroy').click();

    await expect(page.locator('.todo-list li label')).toHaveText(['Task 2']);
  });
});
