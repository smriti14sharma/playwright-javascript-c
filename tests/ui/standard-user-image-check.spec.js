import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';

test('Compare product images for standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.STANDARD_USER,
    process.env.STANDARD_PASSWORD
  );

  await expect(inventoryPage.inventoryTitle).toBeVisible();

  const productNames = await inventoryPage.getProductNames();
  const imageDetails = await inventoryPage.getProductImageDetails();

  console.log('Standard user product names:', productNames);
  console.log('Standard user image details:', imageDetails);
});