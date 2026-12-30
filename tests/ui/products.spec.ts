import { test, expect } from '../../src/fixtures/index';
import { ProductCard } from '../../src/components/productCard.component';

const MAX_PRICE = 19;

test('price filter shows only products up to the max price', async ({
  homePage,
  page,
}) => {
  await homePage.goTo();
  await expect(homePage.productCards.first()).toBeVisible();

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
