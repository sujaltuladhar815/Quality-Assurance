import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-object/login.po';
const testData = require('../fixtures/login.fixtures.json');

test.beforeEach(async ({page}) => {
  await page.goto('/');
})

test.describe('Valid Login Tests', () => {
  test('login with valid credentials', async ({ page }) => { 
    const login = new LoginPage(page);
    await login.login(testData.validUser.Email,testData.validUser.Password);
    await login.verifyValidLogin();
  });
})

test.describe('Invalid Login Tests', () => {
  test('login with invalid email', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(testData.invalidUser.Email, testData.validUser.Password);
    await login.verifyInvalidLogin();
  });

  test('login with invalid password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(testData.validUser.Email, testData.invalidUser.Password);
    await login.verifyInvalidLogin();
  });

  test('login with empty email', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login("",testData.validUser.Password);
    await login.verifyInvalidLogin();
  });

  test('login with empty password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(testData.validUser.Email, "");
    await login.verifyInvalidLogin();
  });

  test('login with empty email and password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login("", "");
    await login.verifyInvalidLogin();
  });

})