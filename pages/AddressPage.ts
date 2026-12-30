import { Page, Locator } from '@playwright/test';
import { StartupPage } from './StartupPage';

export interface AddressDetails {
  fullName: string;
  country: string;
  mobileNum: string;
  zipCode: string;
  streetAddress: string;
  city: string;
  state: string;
}

export class AddressPage extends StartupPage {
  readonly fullNameInput: Locator;
  readonly countryInput: Locator;
  readonly mobileInput: Locator;
  readonly zipCodeInput: Locator;
  readonly streetAddressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.fullNameInput = page.getByLabel('Name');
    this.countryInput = page.getByLabel('Country');
    this.mobileInput = page.getByLabel('Mobile Number');
    this.zipCodeInput = page.getByLabel('Zip Code');
    this.streetAddressInput = page.locator('#address');
    this.cityInput = page.getByLabel('City');
    this.stateInput = page.getByLabel('State');
    this.submitButton = page.locator('#submitButton');
  }

  async navigateCreate(): Promise<void> {
    await this.goto('/#/address/create');
  }

  async fillAddress(address: AddressDetails): Promise<void> {
    await this.fullNameInput.fill(address.fullName);
    await this.countryInput.fill(address.country);
    await this.mobileInput.fill(address.mobileNum);
    await this.zipCodeInput.fill(address.zipCode);
    await this.streetAddressInput.fill(address.streetAddress);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
  }

  async navigateSelect(): Promise<void> {
    await this.goto('/#/address/select');
  }

  async selectFirstSavedAddress(): Promise<void> {
    await this.page.locator('.address-table mat-row').first()
      .getByRole('radio').click();
  }

  async continue(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }
}
