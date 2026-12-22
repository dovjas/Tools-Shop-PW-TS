import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly proceedToCheckoutBtn: Locator;
  readonly countrySelect: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNoInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly paymentSelect: Locator;
  readonly cCardNoInput: Locator;
  readonly cCardExpireDateInput: Locator;
  readonly cCardCvvInput: Locator;
  readonly cCardHolderNameInput: Locator;
  readonly checkPaymentBtn: Locator;
  readonly paymentSuccessMsg: Locator;
  readonly confirmBtn: Locator;
  readonly orderConfirmationMsg:Locator;

  constructor(readonly page: Page) {
    this.proceedToCheckoutBtn = this.page.getByRole('button', {
      name: 'Proceed to checkout',
    });
    this.countrySelect = this.page.getByRole('combobox', { name: 'Country' });
    this.postalCodeInput = this.page.getByRole('textbox', {
      name: 'Postal code',
    });
    this.houseNoInput = this.page.getByRole('textbox', {
      name: 'House number',
    });
    this.streetInput = this.page.getByRole('textbox', { name: 'Street' });
    this.cityInput = this.page.getByRole('textbox', { name: 'City' });
    this.stateInput = this.page.getByRole('textbox', { name: 'State' });
    this.paymentSelect = this.page.getByRole('combobox', {
      name: 'Payment Method',
    });
    this.cCardNoInput = this.page.getByRole('textbox', {
      name: 'Credit Card Number',
    });
    this.cCardExpireDateInput = this.page.getByRole('textbox', {
      name: 'Expiration Date',
    });
    this.cCardCvvInput = this.page.getByRole('textbox', {
      name: 'CVV',
    });
    this.cCardHolderNameInput = this.page.getByRole('textbox', {
      name: 'Card Holder Name',
    });

    this.checkPaymentBtn = this.page.getByText('Check payment');
    this.paymentSuccessMsg = this.page.getByText('Payment was successful');
    this.confirmBtn =this.page.getByText('Confirm');
    this.orderConfirmationMsg = this.page.getByTestId('order-confirmation');
  }

  async proceedToCheckoutFirst() {
    await this.proceedToCheckoutBtn.click();
  }
  async proceedToCheckoutSecond() {
    await this.proceedToCheckoutBtn.click();
  }

  async fillBillingAddress() {
    await this.countrySelect.selectOption('LT');
    await this.postalCodeInput.fill('00110');
    await this.houseNoInput.fill('12');
    await this.streetInput.fill('Streeting');
    await this.cityInput.fill('Citying');
    await this.stateInput.fill('Stateing');
    await this.proceedToCheckoutBtn.click();
  }

  async choosePaymentMethod() {
    await this.paymentSelect.selectOption('credit-card');
  }

  async fillPaymentDetails() {
    await this.cCardNoInput.fill('0000-0000-0000-0000');
    await this.cCardExpireDateInput.fill('12/2030');
    await this.cCardCvvInput.fill('001');
    await this.cCardHolderNameInput.fill('Rimas Grimas');
    await this.checkPaymentBtn.click();
    await this.confirmBtn.click();
    await this.page.waitForTimeout(8000);

    // Thanks for your order! Your invoice number is INV-2026000080.
  }
}
