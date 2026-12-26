const base = require('@playwright/test');
const { LoginPage } = require('../pages/loginpage');
const { Inventory } = require('../pages/inventory');
const { CartPage } = require('../pages/cartPage');
const { CheckoutPage } = require('../pages/checkoutPage');
const users = require('../data/users');

const test = base.test.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventory: async ({ page }, use) => use(new Inventory(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  loggedIn: async ({ loginPage }, use) => {
    const { username, password } = users.standard_user;
    await loginPage.open();
    await loginPage.login(username, password);
    await use();
  },
});

module.exports = { test, expect: base.expect };