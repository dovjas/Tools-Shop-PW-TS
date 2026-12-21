import { test as base, expect } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import {RegisterPage} from '../pages/register.page';

type Fixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage:RegisterPage;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registerPage:async({page},use)=>{
    await use(new RegisterPage(page))
  }
});

export { expect } from '@playwright/test';
