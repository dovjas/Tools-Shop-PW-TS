import { Page, Locator } from '@playwright/test';
import { HeaderMenuComponent } from '../components/headerMenu.component';
import { LeftProductFilterMenu } from '../components/leftProductFilterMenu.component';

export class HomePage {
  readonly header: HeaderMenuComponent;
  readonly searchInput: Locator;
  readonly searchBtn: Locator;
  readonly productCards: Locator;
  readonly filters: LeftProductFilterMenu;

  constructor(readonly page: Page) {
    this.header = new HeaderMenuComponent(page);
    this.searchInput = this.page.getByRole('textbox', { name: 'Search' });
    this.searchBtn = this.page.getByRole('button', { name: 'Search' });
    this.productCards = page
      .getByRole('link')
      .filter({ has: page.getByTestId('product-name') });
    this.filters = new LeftProductFilterMenu(page);
  }

  async goTo() {
    await this.page.goto('/');
  }

  async searchProduct(productName: string) {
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

  async getPrices(): Promise<number[]> {
    const pricesRaw = await this.productCards
      .getByTestId('product-price')
      .allTextContents();
    const prices = pricesRaw.map((price) => Number(price.replace('$', '')));
    return prices;
  }

  async getNames(): Promise<string[]> {
    const namesRaw = await this.productCards
      .getByTestId('product-name')
      .allTextContents();
    const names = namesRaw.map((name) => name.trim());
    console.log('Names ', names);
    return names;
  }
}
