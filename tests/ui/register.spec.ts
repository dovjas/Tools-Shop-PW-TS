import {test, expect} from '../../src/fixtures/index';
import {newUser} from '../../src/data/user.factory';

test('registers a new customer and redirects to login', async ({
  homePage,
  loginPage,
  registerPage
}) => {
  await homePage.goTo();
  await homePage.header.openSignIn();
  await loginPage.openRegisterYourAcc();
 
  await expect(registerPage.page).toHaveTitle(
    'Register - Practice Software Testing - Toolshop - v5.0',
  );

  await registerPage.register(newUser);
  console.log('New user data:', newUser)
  await expect(registerPage.page).toHaveURL(/auth\/login/);
});