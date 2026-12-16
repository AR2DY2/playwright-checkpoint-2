import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

const getCartRow = (page, name) => page
  .locator('div, li, tr')
  .filter({ hasText: name })
  .filter({ has: page.getByRole('button', { name: 'Delete' }) })
  .last();

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: /Cart/ }).click();

  const productRow = getCartRow(page, 'Red Lipstick');
  await expect(productRow).toBeVisible();
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible();
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.goto('/');
  await model.addProduct('Apple');

  await model.open();
  const lipstickRow = getCartRow(page, 'Red Lipstick');
  const appleRow = getCartRow(page, 'Apple');
  await expect(lipstickRow).toBeVisible();
  await expect(appleRow).toBeVisible();

  await model.removeProduct('Red Lipstick');
  await expect(lipstickRow).toBeHidden();
  await expect(appleRow).toBeVisible();
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.goto('/');
  await model.addProduct('Apple');

  await model.open();
  const lipstickRow = getCartRow(page, 'Red Lipstick');
  const appleRow = getCartRow(page, 'Apple');
  await expect(lipstickRow).toBeVisible();
  await expect(appleRow).toBeVisible();

  await model.clear();
  await expect(lipstickRow).toBeHidden();
  await expect(appleRow).toBeHidden();
  // END
});


