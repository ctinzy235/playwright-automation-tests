import { test } from '../fixtures/baseTest';
import { loginData } from '../test-data/testData';
import { goto, randomString } from '../utils/helpers';

test.describe('Login', () => {
  test('standard user can login successfully', async ({ page, inventoryPage, loginPage }) => {
    await goto(page);
    await loginPage.login(loginData.valid.username, loginData.valid.password);
    await loginPage.expectLoginSuccess();
    await inventoryPage.expectOnInventoryPage();
  });

  test('locked out user sees an error message', async ({ page, loginPage }) => {
    await goto(page);
    await loginPage.login(loginData.locked.username, loginData.locked.password);
    await loginPage.expectLoginError();
  });

  test('invalid credentials show an error message', async ({ page, loginPage }) => {
    await goto(page);
    await loginPage.login(randomString(), randomString());
    await loginPage.expectLoginError();
  });

  test('first inventory item shows title, description, price and add to cart button', async ({
    page,
    inventoryPage,
    loginPage,
  }) => {
    await goto(page);
    await loginPage.login(loginData.valid.username, loginData.valid.password);

    await inventoryPage.expectOnInventoryPage();
    await inventoryPage.expectFirstItemVisible();
  });

});
