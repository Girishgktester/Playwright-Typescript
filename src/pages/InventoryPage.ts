import { Locator, Page } from '@playwright/test';
import BasePage from '../utils/BasePage';

export default class InventoryPage extends BasePage {
  readonly productsHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.productsHeading = page.getByText('Products', { exact: true });
  }
}
