const { test, expect } = require('../fixtures/test');

test('valid user can log in', async ({ loggedIn, page }) => {
  await expect(page).toHaveURL(/inventory/);
});

const invalid = [
  { name: 'locked user', user: 'locked_out_user', pass: 'secret_sauce', error: 'locked out' },
  { name: 'wrong password', user: 'standard_user', pass: 'wrong', error: 'do not match' },
  { name: 'empty username', user: '', pass: 'secret_sauce', error: 'Username is required' },
];

for (const data of invalid) {
  test(`login fails: ${data.name}`, async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(data.user, data.pass);
    await expect(loginPage.error).toContainText(data.error);
  });
}