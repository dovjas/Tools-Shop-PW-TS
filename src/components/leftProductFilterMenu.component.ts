import { Locator, Page } from '@playwright/test';

export class LeftProductFilterMenu {
  // Price range slider
  readonly priceRangeSliderMin: Locator;
  readonly priceRangeSliderMax: Locator;
  readonly sortSelect: Locator;

  constructor(readonly page: Page) {
    this.priceRangeSliderMin = this.page.getByRole('slider', {
      name: 'ngx-slider',
    });
    this.priceRangeSliderMax = this.page.getByRole('slider', {
      name: 'ngx-slider-max',
    });
    this.sortSelect = this.page.getByRole('combobox', { name: 'sort' });
  }

  async setMaxPrice(target: number) {
    const handle = this.priceRangeSliderMax;
    await handle.focus();

    for (let presses = 0; presses < 200; presses++) {
      const raw = await handle.getAttribute('aria-valuenow');
      if (raw === null) {
        throw new Error('Slider handle has no aria-valuenow');
      }

      const current = Number(raw);

      if (current === target) {
        return;
      }

      await handle.press(current < target ? 'ArrowRight' : 'ArrowLeft');
    }
    throw new Error(`Slider did not reach ${target} after 200 key presses`); // 7
  }

  async sortBy(option: string) {
    await this.sortSelect.selectOption({ label: option });
  }
}
