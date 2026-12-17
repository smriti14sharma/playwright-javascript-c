
export class CartPage {
  constructor(page) {
    this.page = page;

    this.cartTitle = page.getByText('Your Cart', { exact: true });
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async verifyProductInCart(productName) {
    return this.page.locator('.cart_item')
      .filter({ hasText: productName });
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
