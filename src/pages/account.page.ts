import {Page, Locator} from '@playwright/test';


export class AccountPage {
  readonly myAccountHeading: Locator;

  constructor(readonly page: Page) {
        this.myAccountHeading = this.page.getByRole('heading', {
          name: 'My account',
        });
  }
}