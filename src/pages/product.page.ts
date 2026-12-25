import { Page, Locator } from '@playwright/test';
import { HeaderMenuComponent } from '../components/headerMenu.component';

export class ProductPage {
  readonly header: HeaderMenuComponent;
  readonly addToCartBtn: Locator;
  readonly productAddedToCartMsg: Locator;

  constructor(readonly page: Page) {
    this.header = new HeaderMenuComponent(page);
    this.addToCartBtn = this.page.getByRole('button', { name: 'Add to cart' });
    this.productAddedToCartMsg = this.page.getByText(
      /Product added to shopping cart/,
    );
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async goToCart() {
    await this.header.cartBtn.click();
  }
}
