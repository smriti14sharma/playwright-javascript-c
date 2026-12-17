
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { InventoryPage } from '../../src/pages/InventoryPage.js';
import { CartPage } from '../../src/pages/CartPage.js';
import { CheckoutPage } from '../../src/pages/CheckoutPage.js';

test('C1 - Standard user completes a purchase', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Login
  await loginPage.open();
  await loginPage.login(
    process.env.STANDARD_USER,
    process.env.STANDARD_PASSWORD
  );

  // Step 2: Verify inventory page
  await expect(inventoryPage.inventoryTitle).toBeVisible();

  // Step 3: Add two products to cart
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.addProductToCart('Sauce Labs Bike Light');

  await expect(inventoryPage.cartBadge).toHaveText('2');

  // Step 4: Open cart and verify products
  await inventoryPage.openCart();

  await expect(cartPage.cartTitle).toBeVisible();
  await expect(cartPage.cartItems).toHaveCount(2);

  const backpack = await cartPage.verifyProductInCart('Sauce Labs Backpack');
  const bikeLight = await cartPage.verifyProductInCart('Sauce Labs Bike Light');

  await expect(backpack).toBeVisible();
  await expect(bikeLight).toBeVisible();

  // Step 5: Proceed to checkout
  await cartPage.proceedToCheckout();

  await checkoutPage.enterCustomerDetails(
    'Smriti',
    'Sharma',
    '141001'
  );

  await checkoutPage.continueToOverview();

  // Step 6: Finish order and verify confirmation
  await checkoutPage.finishOrder();

  await expect(checkoutPage.orderConfirmation).toBeVisible();
});
