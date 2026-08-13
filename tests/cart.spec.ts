import { test } from '../fixtures/baseTest';
import { loginData } from '../test-data/testData';
import { goto } from '../utils/helpers';

test.describe('Cart', () => {

  test('first inventory item is added correctly in cart', async ({
    page,
    cartPage,
    inventoryPage,
    loginPage,
  }) => {
    await goto(page);
    await loginPage.login(loginData.valid.username, loginData.valid.password, test.info());

    await inventoryPage.expectOnInventoryPage();

    const firstItem = await inventoryPage.getFirstItemDetails();
    await inventoryPage.addFirstItemToCart();
    await inventoryPage.openCart();

    await cartPage.expectOnCartPage();
    await cartPage.expectFirstItemAddedCorrectly(firstItem);
  });
});
