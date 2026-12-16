export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async addProduct(name) {
    // BEGIN
    await this.page.getByRole('link', { name }).getByText(name, { exact: true }).first().click();
    await this.page.waitForURL(/\/products\//);
    await this.page.getByRole('button', { name: 'Add to cart' }).first().click();
    // END
  }

  async open() {
    // BEGIN
    await this.page.getByRole('link', { name: /Cart/ }).click();
    // END
  }

  async removeProduct(name) {
    // BEGIN
    const row = this.page.getByRole('row', { name: new RegExp(name) });
    await row.getByRole('button', { name: 'Delete' }).click();
    // END
  }

  async clear() {
    // BEGIN
    await this.page.getByRole('button', { name: 'Clear cart' }).click();
    // END
  }
}

