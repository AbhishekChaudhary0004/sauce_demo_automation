const { test, expect } = require('../fixtures/test');
const { texts, sortOptions } = require('../data/constrants');

test.beforeEach(async ({ loggedIn }) => {});

test('cart badge shows correct count', async ({ inventory }) => {
  await inventory.addProductToCart(texts.backpack);
  await inventory.addProductToCart(texts.bikeLight);
  await expect(inventory.cartBadge).toHaveText('2');
});

for (const [label, option] of Object.entries(sortOptions)) {
  test(`products sort by ${label}`, async ({ inventory }) => {
    await inventory.sortBy(option);
    const byPrice = label.startsWith('price');
    const actual = byPrice ? await inventory.getProductPrices() : await inventory.getProductNames();
    const expected = [...actual].sort(byPrice ? (a, b) => a - b : undefined);
    if (label.endsWith('Desc')) expected.reverse();
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
  });
}