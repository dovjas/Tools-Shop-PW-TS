import { test as setup, expect } from '../../src/fixtures/index';
import { env } from '../../src/config/env';

export const CUSTOMER_STATE = 'playwright/.auth/customer.json';

setup(
  'log in as customer',
  async ({ page, homePage, loginPage, accountPage }) => {
    await homePage.goTo();
    await homePage.header.openSignIn();
    await loginPage.login(env.customerEmail, env.customerPassword);
    await expect(accountPage.myAccountHeading).toBeVisible();

    await page.context().storageState({ path: CUSTOMER_STATE });
  },
);
