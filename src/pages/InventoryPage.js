
export class InventoryPage {
  constructor(page) {
    this.page = page;

    this.inventoryTitle = page.getByRole('combobox', { name: 'Sort products' });
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');

    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productImages = page.locator('.inventory_item_img img');
    this.sortDropdown = page.locator('.product_sort_container');
    this.productPrices = page.locator('.inventory_item_price');
  }

  async addProductToCart(productName) {
    const product = this.productCards.filter({ hasText: productName });

    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName) {
    const product = this.productCards.filter({ hasText: productName });

    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getProductNames() {
    return this.productNames.allTextContents();
  }

  async getProductPrices() {
    return this.productPrices.allTextContents();
  }

  async getProductImageDetails() {
    return this.productImages.evaluateAll(images =>
      images.map(image => ({
        src: image.getAttribute('src'),
        naturalWidth: image.naturalWidth,
        loaded: image.complete && image.naturalWidth > 0
      }))
    );
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }
}
