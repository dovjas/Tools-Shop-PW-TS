import { Locator, Page } from '@playwright/test';
import { User } from '../types/user';
import { CreditCard } from '../types/creditCard';

export class CheckoutPage {
  readonly cartProceedBtn: Locator;
  readonly signInProceedBtn: Locator;
  readonly alreadyLoggedInMsg: Locator;
  readonly addressProceedBtn: Locator;
  readonly countrySelect: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNoInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly billingHeading: Locator;
  readonly paymentHeading: Locator;
  readonly paymentSelect: Locator;
  readonly cCardNoInput: Locator;
  readonly cCardExpireDateInput: Locator;
  readonly cCardCvvInput: Locator;
  readonly cCardHolderNameInput: Locator;
  readonly paymentSuccessMsg: Locator;
  readonly finishBtn: Locator;
  readonly orderConfirmationMsg: Locator;

  constructor(readonly page: Page) {
    this.cartProceedBtn = this.page.getByTestId('proceed-1');
    this.signInProceedBtn = this.page.getByTestId('proceed-2');
    this.alreadyLoggedInMsg = page.getByText(/you are already logged in/);
    this.addressProceedBtn = this.page.getByTestId('proceed-3');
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
    this.billingHeading = page.getByRole('heading', {
      name: 'Billing Address',
    });
    this.paymentHeading = page.getByRole('heading', { name: 'Payment' });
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

    this.paymentSuccessMsg = this.page.getByText('Payment was successful');
    this.finishBtn = this.page.getByTestId('finish');
    this.orderConfirmationMsg = this.page.getByText(/Thanks for your order/);
  }

  async proceedFromCart() {
    await this.cartProceedBtn.click();
  }

  async proceedFromSignIn() {
    await this.signInProceedBtn.click();
  }

  async proceedFromAddress() {
    await this.addressProceedBtn.click();
  }
  async checkPayment() {
    await this.finishBtn.click();
  }
  async confirmOrder() {
    await this.finishBtn.click();
  }
  async fillBillingAddress(user: User) {
    await this.countrySelect.selectOption(user.country);
    await this.postalCodeInput.fill(user.postalCode);
    await this.houseNoInput.fill(user.houseNumber);
    await this.streetInput.fill(user.street);
    await this.cityInput.fill(user.city);
    await this.stateInput.fill(user.state);
    // await this.addressProceedBtn.click();
  }

  async choosePaymentMethod() {
    await this.paymentSelect.selectOption('credit-card');
  }

  async fillPaymentDetails(card: CreditCard) {
    await this.cCardNoInput.fill(card.number);
    await this.cCardExpireDateInput.fill(card.expireDate);
    await this.cCardCvvInput.fill(card.cvv);
    await this.cCardHolderNameInput.fill(card.holderName);

    // Thanks for your order! Your invoice number is INV-2026000080.
    //Payment was successful
  }
}
