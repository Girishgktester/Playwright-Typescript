// spec: specs/saucedemo-login.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import LoginPage from '../../src/pages/LoginPage';
import InventoryPage from '../../src/pages/InventoryPage';

test.describe('SauceDemo Login', { tag: ['@smoke', '@critical'] }, () => {
  test('Standard user can log in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await test.step('Start with a fresh browser session and navigate to https://www.saucedemo.com.', async () => {
      await loginPage.goto('https://www.saucedemo.com');
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    });

    await test.step('Enter standard_user in the Username textbox.', async () => {
      await loginPage.fillUsername(users.standard.username);
      await expect(loginPage.usernameInput).toHaveValue(users.standard.username);
    });

    await test.step('Enter secret_sauce in the Password textbox.', async () => {
      await loginPage.fillPassword(users.standard.password);
      await expect(loginPage.passwordInput).toHaveValue(users.standard.password);
    });

    await test.step('Select the Login button.', async () => {
      await loginPage.submit();
      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(inventoryPage.productsHeading).toBeVisible();
    });
  });
});
