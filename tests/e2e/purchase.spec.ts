import { test, expect } from '../../src/fixtures/index';
import { env } from '../../src/config/env';
import { createUser } from '../../src/data/user.factory';
import { creditCardData } from '../../src/data/payment.factory';

const PRODUCT = 'Bolt Cutters';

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
      await checkoutPage.proceedFromCart();
      await expect(checkoutPage.alreadyLoggedInMsg).toBeVisible();
      await checkoutPage.proceedFromSignIn();
      await expect(checkoutPage.billingHeading).toBeVisible();
      await checkoutPage.fillBillingAddress(createUser());
      await checkoutPage.proceedFromAddress();
      await expect(checkoutPage.paymentHeading).toBeVisible();
      await checkoutPage.choosePaymentMethod();
      await checkoutPage.fillPaymentDetails(creditCardData);
      await checkoutPage.checkPayment();
      await expect(checkoutPage.paymentSuccessMsg).toBeVisible();
      await checkoutPage.confirmOrder();
      await expect(checkoutPage.orderConfirmationMsg).toContainText(
        'Thanks for your order!',
      );
    });
  });
});
