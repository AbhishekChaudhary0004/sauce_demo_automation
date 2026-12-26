class CartPage {
  constructor(page) {
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.items = page.locator('.cart_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async open() {
    await this.cartLink.click();
  }

  async remove(name) {
    await this.items.filter({ hasText: name }).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
module.exports = { CartPage };