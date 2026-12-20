
import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.goto('/');
})

test('login with valid credentials', async ({ page }) => {

  const email = "testsujal@gmail.com";
  const password = "test@123";

  await page.locator('#email').fill(email);
  await page.locator('#password').fill(password);

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page).toHaveURL(baseURL + 'contactList');

  await expect(
    page.getByRole('heading', { name: 'Contact List' })
  ).toBeVisible();

});


test('login with invalid email', async ({ page }) => {


  await page.locator('#email').fill('invalidemail@gmail.com');
  await page.locator('#password').fill('test@123');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#error')).toBeVisible();

});


test('login with invalid password', async ({ page }) => {


  await page.locator('#email').fill('testsujal@gmail.com');
  await page.locator('#password').fill('wrongpassword');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#error')).toBeVisible();

});


test('login with empty email', async ({ page }) => {


  await page.locator('#password').fill('test@123');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#error')).toBeVisible();

});


test('login with empty password', async ({ page }) => {

  await page.locator('#email').fill('testsujal@gmail.com');

  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#error')).toBeVisible();

});
