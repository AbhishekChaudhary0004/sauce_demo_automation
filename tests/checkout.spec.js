const { test, expect } = require('../fixtures/test');
const { texts, customer } = require('../data/constrants');

test.beforeEach(async ({ loggedIn, inventory, cartPage }) => {
  await inventory.addProductToCart(texts.backpack);
  await cartPage.open();
  await cartPage.checkout();
});

test('user can complete an order', async ({ checkoutPage }) => {
  await checkoutPage.fillDetails(customer);
  await checkoutPage.finish();
  await expect(checkoutPage.confirmation).toHaveText(texts.orderDone);
});

test('first name is required', async ({ checkoutPage }) => {
  await checkoutPage.fillDetails({ ...customer, firstName: '' });
  await expect(checkoutPage.error).toContainText('First Name is required');
});