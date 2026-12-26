const { test, expect } = require('../fixtures/test');
const { texts } = require('../data/constrants');

test.beforeEach(async ({ loggedIn, inventory, cartPage }) => {
  await inventory.addProductToCart(texts.backpack);
  await cartPage.open();
});

test('added product appears in cart', async ({ cartPage }) => {
  await expect(cartPage.itemNames).toHaveText([texts.backpack]);
});

test('product can be removed', async ({ cartPage, inventory }) => {
  await cartPage.remove(texts.backpack);
  await expect(cartPage.items).toHaveCount(0);
  await expect(inventory.cartBadge).toHaveCount(0);
});