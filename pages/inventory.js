class Inventory {
  constructor(page) {
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('.product_sort_container');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemNames = page.locator('.inventory_item_name');
  }

  async addProductToCart(name) {
    await this.inventoryItems
      .filter({ hasText: name })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getProductPrices() {
    const prices = await this.itemPrices.allTextContents();
    return prices.map((p) => parseFloat(p.replace('$', '')));
  }

  async getProductNames() {
    return this.itemNames.allTextContents();
  }
}
module.exports = { Inventory };