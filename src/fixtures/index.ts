import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';

type Fixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from '@playwright/test';
