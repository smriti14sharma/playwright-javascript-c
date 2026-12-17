
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';

test('C2 - Locked-out user cannot login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.LOCKED_OUT_USER,
    process.env.STANDARD_PASSWORD
  );

  await expect(page).toHaveURL(/saucedemo\.com\/$/);

  await expect(
    page.getByText(
      'Epic sadface: Sorry, this user has been locked out.',
      { exact: true }
    )
  ).toBeVisible();
});
