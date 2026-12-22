import { Page, Locator } from '@playwright/test';
import { HeaderMenuComponent } from '../components/headerMenu.component';

export class ProductPage {
  readonly header : HeaderMenuComponent;
  readonly productHeading: Locator;
  readonly productPrice: Locator;
  readonly addToCartBtn: Locator;
  constructor(readonly page: Page) {
    this.header = new HeaderMenuComponent(page);
    this.productHeading = this.page.getByRole('heading', { name: 'XXX' });
    this.productPrice = this.page.getByRole('generic', { name: 'unit-price' });
    this.addToCartBtn = this.page.getByRole('button', { name: 'Add to cart' });
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async goToCart(){
    await this.header.cartBtn.click();
  }
}
