import { test, expect } from '../../src/fixtures/index';
import { env } from '../../src/config/env';

test('login using valid credentials', async ({
  homePage,
  loginPage,
  accountPage,
}) => {
  await homePage.goTo();
  await homePage.header.openSignIn();
  await loginPage.login(env.customerEmail, env.customerPassword);
  await expect(accountPage.myAccountHeading).toBeVisible();
});
