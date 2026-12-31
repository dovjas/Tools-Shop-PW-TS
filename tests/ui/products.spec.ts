import { test, expect } from '../../src/fixtures/index';
import { ProductCard } from '../../src/components/productCard.component';


const MAX_PRICE = 19;

test.describe('product list', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goTo();
    await expect(homePage.productCards.first()).toBeVisible();
  });

  test('price filter - shows only products up to the max price', async ({
    homePage,
    page,
  }) => {
    const filtered = page.waitForResponse(
      (r) => r.url().includes('/products') && r.ok(),
    );
    await homePage.filters.setMaxPrice(MAX_PRICE);
    await filtered;

    const cards = await homePage.productCards.all();
    expect(cards.length).toBeGreaterThan(0);

    for (const card of cards) {
      const priceText = await new ProductCard(card).productPrice.textContent();
      const price = Number(priceText?.replace('$', ''));
      expect(price).toBeLessThanOrEqual(MAX_PRICE);
    }
  });

  test('sorting by price - low to high orders products ascending', async ({
    homePage,
    page,
  }) => {
    const sorted = page.waitForResponse(
      (r) => r.url().includes('/products') && r.ok(),
    );
    await homePage.filters.sortBy('Price (Low - High)');
    await sorted;
    await expect(async () => {
      const prices = await homePage.getPrices();
      expect(prices.length).toBeGreaterThan(0);
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
      console.log('Prices: ', prices);
    }).toPass({ timeout: 5_000 });
  });

  test('sorting by name - (A - Z)', async ({ homePage, page }) => {
    const sorted = page.waitForResponse(
      (r) => r.url().includes('/products') && r.ok(),
    );

    await homePage.filters.sortBy('Name (A - Z)');
    await sorted;
    console.log('Sorted names ', sorted);

    await expect(async () => {
      const names = await homePage.getNames();
      expect(names.length).toBeGreaterThan(0);
      console.log('Names are: ', names);

      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    }).toPass({ timeout: 5_000 });
  });
});
