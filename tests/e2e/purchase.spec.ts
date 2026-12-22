import { test, expect } from '../../src/fixtures/index';
import { env } from '../../src/config/env';

test.describe('purchase product', () => {
  test('logged-in customer buys a product', async ({
    homePage,
    loginPage,
    accountPage,
    productPage,
    checkoutPage,
  }) => {
    await test.step('log in', async () => {
      await homePage.goTo();
      await homePage.header.openSignIn();
      await loginPage.login(env.customerEmail, env.customerPassword);
      await expect(accountPage.myAccountHeading).toBeVisible();
    });

    await test.step('add product to cart', async () => {
      await homePage.searchProduct('Combination Pliers');
      await homePage.openProduct('Combination Pliers');
      await productPage.addToCart();
    });

    await test.step('checkout', async () => {
      await productPage.goToCart();
      await checkoutPage.proceedToCheckoutFirst();
      await checkoutPage.proceedToCheckoutSecond();
      await checkoutPage.fillBillingAddress();
      await checkoutPage.choosePaymentMethod();
      await checkoutPage.fillPaymentDetails();
    });
  });
});
