import { Page, Locator } from '@playwright/test';
import type { User } from '../types/user';

export class RegisterPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dobInput: Locator;
  readonly countrySelect: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNoInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerBtn: Locator;

  constructor(readonly page: Page) {
    this.firstNameInput = this.page.getByRole('textbox', {
      name: 'First name',
    });
    this.lastNameInput = this.page.getByRole('textbox', {
      name: 'Last name',
    });
    this.dobInput = this.page.getByRole('textbox', {
      name: 'Date of Birth *',
    });
    this.countrySelect = this.page.getByRole('combobox', {
      name: 'Country',
    });
    this.postalCodeInput = this.page.getByRole('textbox', {
      name: 'Postal code',
    });
    this.houseNoInput = this.page.getByRole('textbox', {
      name: 'House number',
    });
    this.streetInput = this.page.getByRole('textbox', {
      name: 'Street',
    });
    this.cityInput = this.page.getByRole('textbox', {
      name: 'City',
    });
    this.stateInput = this.page.getByRole('textbox', {
      name: 'State',
    });
    this.phoneInput = this.page.getByRole('textbox', {
      name: 'Phone',
    });
    this.emailInput = this.page.getByRole('textbox', {
      name: 'Email address',
    });
    this.passwordInput = this.page.getByRole('textbox', {
      name: 'Password',
    });
    this.registerBtn = this.page.getByRole('button', {
      name: 'Register',
    });
  }

  //Actions
  async register(user: User) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.dobInput.fill(user.dateOfBirth);
    await this.countrySelect.selectOption(user.country);
    await this.postalCodeInput.fill(user.postalCode);
    await this.houseNoInput.fill(user.houseNumber);
    await this.streetInput.fill(user.street);
    await this.cityInput.fill(user.city);
    await this.stateInput.fill(user.state);
    await this.phoneInput.fill(user.phone);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.registerBtn.click();
  }
}
