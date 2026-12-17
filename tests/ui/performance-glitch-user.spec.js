
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';

test('C4 - Performance glitch user can login and view products', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  // Step 1: Open application
  await loginPage.open();

  // Step 2: Login as performance glitch user
  await loginPage.login(
    process.env.PERFORMANCE_GLITCH_USER,
    process.env.STANDARD_PASSWORD
  );

  // Step 3: Verify inventory page is displayed
  await expect(inventoryPage.inventoryTitle).toBeVisible({
  timeout: 15000
});

  // Step 4: Verify products are displayed
  await expect(inventoryPage.productCards).toHaveCount(6);
});
