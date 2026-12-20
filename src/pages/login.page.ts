import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly registerYourAccBtn: Locator;

  constructor(readonly page: Page) {
    this.registerYourAccBtn = this.page.getByRole('link', {
      name: 'Register your account',
    });
  }

  //Actions
  async openRegisterYourAcc() {
    await this.registerYourAccBtn.click();
  }
}
