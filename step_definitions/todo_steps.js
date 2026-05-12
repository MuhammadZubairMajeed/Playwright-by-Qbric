const { Given, When, Then, Before, After, BeforeAll, AfterAll } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');

let browser;
let page;

BeforeAll(async function () {
    browser = await chromium.launch();
});

AfterAll(async function () {
    await browser.close();
});

Before(async function () {
    page = await browser.newPage();
});

After(async function () {
    await page.close();
});

Given('I am on the TodoMVC application page', async function () {
  await page.goto('https://todomvc.com/examples/react/dist/');
});

When('I add the following tasks:', async function (dataTable) {
  const newTodo = page.getByPlaceholder('What needs to be done?');
  const tasks = dataTable.raw().slice(1).map(row => row[0]);
  for (const task of tasks) {
    await newTodo.fill(task);
    await newTodo.press('Enter');
  }
});

Then('I should see the following tasks in the list:', async function (dataTable) {
  const tasks = dataTable.raw().slice(1).map(row => row[0]);
  await expect(page.locator('.todo-list li label')).toHaveText(tasks);
});

When('I mark all tasks as completed', async function () {
    const items = page.locator('.todo-list li .toggle');
    const count = await items.count();
    for (let i = 0; i < count; i++) {
        await items.nth(i).check();
    }
});

Then('all tasks should be marked as completed', async function () {
    const items = page.locator('.todo-list li');
    const count = await items.count();
    for (let i = 0; i < count; i++) {
        await expect(items.nth(i)).toHaveClass('completed');
    }
});

Given('the user has added {string} todo', async function (task) {
  const newTodo = page.getByPlaceholder('What needs to be done?');
  await newTodo.fill(task);
  await newTodo.press('Enter');
});

When('the user clicks the delete button for {string}', async function (task) {
  const todoItem = page.locator('.todo-list li').filter({ hasText: task });
  await todoItem.hover();
  await todoItem.locator('.destroy').click();
});

Then('{string} should not be displayed in the todo list', async function (task) {
  const todoItem = page.locator('.todo-list li').filter({ hasText: task });
  await expect(todoItem).toHaveCount(0);
});

