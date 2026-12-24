import { Page, Locator } from '@playwright/test';
import { HeaderMenuComponent } from '../components/headerMenu.component';

export class HomePage {
  readonly header: HeaderMenuComponent;
  readonly searchInput: Locator;
  readonly searchBtn: Locator;

  constructor(readonly page: Page) {
    this.header = new HeaderMenuComponent(page);
    this.searchInput = this.page.getByRole('textbox', { name: 'Search' });
    this.searchBtn = this.page.getByRole('button', { name: 'Search' });
  }

  async goTo() {
    await this.page.goto('/');
  }

  async searchProduct(productName: string) {
    await this.header.homeBtn.click();
    await this.searchInput.fill(productName);
    await this.searchBtn.click();
  }

  async openProduct(productName: string) {
    const searchedProductCard = this.page.getByRole('heading', {
      name: `${productName}`,
      exact: true,
    });
    await searchedProductCard.click();
  }
}
