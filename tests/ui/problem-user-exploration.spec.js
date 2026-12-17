import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';
import { CartPage } from '../../src/pages/CartPage.js';

test('C3 - Explore broken behaviors for problem user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Login as problem user
  await loginPage.open();
  await loginPage.login(
    process.env.PROBLEM_USER,
    process.env.STANDARD_PASSWORD
  );

  // Step 2: Verify inventory page
  await expect(inventoryPage.inventoryTitle).toBeVisible();

  // Step 3: Capture product names and image sources
  const productNames = await inventoryPage.getProductNames();
  const imageDetails = await inventoryPage.getProductImageDetails();

  console.log('Product names:', productNames);
  console.log('Product image details:', imageDetails);

    // Step 4: Check product sorting by name (A to Z)
  await inventoryPage.sortProducts('az');

  const sortedProductNames = await inventoryPage.getProductNames();

  console.log('Product names after A-Z sorting:', sortedProductNames);

  // Step 5: Check product sorting by price (low to high)
  await inventoryPage.sortProducts('lohi');

  const lowToHighProductNames = await inventoryPage.getProductNames();
  const lowToHighPrices = await inventoryPage.getProductPrices();

  console.log('Product names after price low-to-high sorting:', lowToHighProductNames);
  console.log('Product prices after low-to-high sorting:', lowToHighPrices);

    // Step 6: Check Add to Cart behavior
  await inventoryPage.addProductToCart('Sauce Labs Backpack');

  const cartCount = await inventoryPage.cartBadge.textContent();

  console.log('Cart badge after adding Backpack:', cartCount);

    // Step 7: Check Remove from Cart behavior
  await inventoryPage.removeProductFromCart('Sauce Labs Backpack');

  const cartCountAfterRemoval = await inventoryPage.cartBadge.count();

  console.log('Cart badge count after removal:', cartCountAfterRemoval);

    // Step 8: Verify cart contents after removal
  await inventoryPage.openCart();

  console.log(
    'Cart items after removal:',
    await cartPage.cartItems.count()
  );
});