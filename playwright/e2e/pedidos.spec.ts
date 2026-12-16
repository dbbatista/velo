import { test, expect } from '@playwright/test';

test('should check that a new order is approved', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // Check that the hero section is visible
  await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint');

  // Click on the "Consultar Pedido" link
  await page.getByRole('link', { name: 'Consultar Pedido' }).click();

  // Check that the heading is visible
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido');

  // Fill the search order id input
  await page.getByTestId('search-order-id').fill('VLO-4ON9WD');

  // Click on the search order button
  await page.getByTestId('search-order-button').click();

  // Check that the order result id is visible
  await expect(page.getByTestId('order-result-id')).toBeVisible();
  // Check that the order result id contains the text "VLO-4ON9WD"
  await expect(page.getByTestId('order-result-id')).toContainText('VLO-4ON9WD');

  // Check that the status is visible
  await expect(page.getByTestId('order-result-status')).toBeVisible();
  // Check that the status contains the text "APROVADO"
  await expect(page.getByTestId('order-result-status')).toContainText('APROVADO');
});