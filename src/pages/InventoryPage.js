
export class InventoryPage {
  constructor(page) {
    this.page = page;

    this.inventoryTitle = page.getByText('Products', { exact: true });
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item')
      .filter({ hasText: productName });

    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
