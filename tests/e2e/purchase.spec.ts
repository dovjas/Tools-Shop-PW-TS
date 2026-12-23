import { test, expect } from '../../src/fixtures/index';
import { env } from '../../src/config/env';
import { createUser } from '../../src/data/user.factory';
import { creditCardData } from '../../src/data/payment.factory';

const PRODUCT = 'Combination Pliers';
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
      await homePage.searchProduct(PRODUCT);
      await homePage.openProduct(PRODUCT);
      await productPage.addToCart();
      await expect(productPage.productAddedToCartMsg).toBeVisible();
    });

    await test.step('checkout', async () => {
      await productPage.goToCart();
      await checkoutPage.proceedToCheckout();
      await checkoutPage.proceedToCheckout();
      await checkoutPage.fillBillingAddress(createUser());
      await checkoutPage.choosePaymentMethod();
      await checkoutPage.fillPaymentDetails(creditCardData);
      await expect(checkoutPage.orderConfirmationMsg).toContainText('Thanks for your order!');
    });
  });
});
