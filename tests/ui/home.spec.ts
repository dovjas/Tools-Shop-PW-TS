import { test, expect } from '../../src/fixtures/index';

test('home page has the correct title', async ({ homePage }) => {
  await homePage.goTo();
  await expect(homePage.page).toHaveTitle(
    'Practice Software Testing - Toolshop - v5.0',
  );
});
