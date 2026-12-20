import { Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';

export class HomePage {
  readonly header: HeaderComponent;

  constructor(readonly page: Page) {
    this.header = new HeaderComponent(page);
  }

  async goTo() {
    await this.page.goto('/');
  }

}
