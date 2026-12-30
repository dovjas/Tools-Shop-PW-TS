import { Locator } from '@playwright/test';

export class ProductCard {
  readonly productName: Locator;
  readonly productPrice: Locator;

  constructor(readonly root: Locator) {
    this.productName = root.getByTestId('product-name');
    this.productPrice = root.getByTestId('product-price');
  }
}
