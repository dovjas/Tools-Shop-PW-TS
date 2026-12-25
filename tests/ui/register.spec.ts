import { test, expect } from '../../src/fixtures/index';
import { createUser } from '../../src/data/user.factory';

test('registers a new customer and redirects to login', async ({
  homePage,
  loginPage,
  registerPage,
}) => {
  const user = createUser();

  await homePage.goTo();
  await homePage.header.openSignIn();
  await loginPage.openRegisterYourAcc();

  await expect(registerPage.page).toHaveTitle(
    'Register - Practice Software Testing - Toolshop - v5.0',
  );

  await registerPage.register(user);
  await expect(registerPage.page).toHaveURL(/auth\/login/);
});
