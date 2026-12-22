import { Locator, Page } from '@playwright/test';
import { User } from '../types/user';
import { CreditCard } from '../types/creditCard';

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
  readonly orderConfirmationMsg: Locator;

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
    this.confirmBtn = this.page.getByText('Confirm');
    this.orderConfirmationMsg = this.page.getByText(/Thanks for your order/);
  }

  async proceedToCheckoutFirst() {
    await this.proceedToCheckoutBtn.click();
  }
  async proceedToCheckoutSecond() {
    await this.proceedToCheckoutBtn.click();
  }

  async fillBillingAddress(user: User) {
    await this.countrySelect.selectOption(user.country);
    await this.postalCodeInput.fill(user.postalCode);
    await this.houseNoInput.fill(user.houseNumber);
    await this.streetInput.fill(user.street);
    await this.cityInput.fill(user.city);
    await this.stateInput.fill(user.state);
    await this.proceedToCheckoutBtn.click();
  }

  async choosePaymentMethod() {
    await this.paymentSelect.selectOption('credit-card');
  }

  async fillPaymentDetails(card:CreditCard) {
    await this.cCardNoInput.fill(card.number);
    await this.cCardExpireDateInput.fill(card.expireDate);
    await this.cCardCvvInput.fill(card.cvv);
    await this.cCardHolderNameInput.fill(card.holderName);
    await this.checkPaymentBtn.click();
    await this.confirmBtn.click();

    // Thanks for your order! Your invoice number is INV-2026000080.
  }
}
