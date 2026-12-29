import { test, expect } from '@playwright/test';

test('deve consultar um pedido aprovado', async ({ page }) => {

// Test Data
const order = 'VLO-GR5LA4'

//arrange
await page.goto('http://localhost:5173/');
 await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint');
  //(contudo esses dois cenarios abaixo tambem podem estar dentro da etapa de act)
await page.getByRole('link', { name: 'Consultar Pedido' }).click();
await expect(page.getByRole('heading')).toContainText('Consultar Pedido');
//act
await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order);
await page.getByRole('button', { name: 'Buscar Pedido' }).click();
  
//assert

const containerPedido = page.getByRole('paragraph')
  .filter({ hasText: /^Pedido$/ })
  .locator('..');

await expect(containerPedido).toContainText(order);
await expect(page.getByText('APROVADO')).toBeVisible();
});

