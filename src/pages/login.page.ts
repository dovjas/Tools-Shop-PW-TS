import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly registerYourAccBtn: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;

  constructor(readonly page: Page) {
    this.registerYourAccBtn = this.page.getByRole('link', {
      name: 'Register your account',
    });
    this.emailInput = this.page.getByRole('textbox', { name: 'Email address' });
    this.passwordInput = this.page.getByPlaceholder('Your password');
    this.loginBtn = this.page.getByRole('button', { name: 'Login' });
  }

  //Actions
  async openRegisterYourAcc() {
    await this.registerYourAccBtn.click();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
}
