import { Page, Locator } from '@playwright/test';

export class HeaderMenuComponent {
  readonly homeBtn: Locator;
  readonly signInBtn: Locator;
  readonly cartBtn: Locator;

  constructor(readonly page: Page) {
    this.signInBtn = this.page.getByRole('link', { name: 'Sign in' });
    this.homeBtn = this.page.getByRole('link', { name: 'Home' });
    this.cartBtn = this.page.getByRole('link', { name: 'cart' });
  }

  async openSignIn() {
    await this.signInBtn.click();
  }
}
