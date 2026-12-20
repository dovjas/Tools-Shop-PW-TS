import {test, expect} from '../../src/fixtures/index';

test('navigates from home to the register page via sign in', async ({
  homePage,
  loginPage,
}) => {
  await homePage.goTo();
  await homePage.header.openSignIn();
  await loginPage.openRegisterYourAcc();

  await expect(loginPage.page).toHaveTitle(
    'Register - Practice Software Testing - Toolshop - v5.0',
  );
});