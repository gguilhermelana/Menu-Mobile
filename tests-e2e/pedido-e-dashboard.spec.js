// Teste de aceitação: cobre a jornada completa do cliente (navegar pelo
// cardápio, adicionar um produto à sacola e finalizar o pedido) e a jornada
// do administrador (login e visualização do pedido recebido no dashboard).
// Roda contra o sistema real (servidor Express + frontend estático), sem
// mocks de rede, conforme exigido para a etapa de "Teste de Aceitação" do
// pipeline.
const { test, expect } = require('@playwright/test');

test.describe('Jornada do cliente e do administrador', () => {
  test('cliente finaliza um pedido e o administrador o vê no dashboard', async ({ page }) => {
    // 1) Cliente abre o cardápio e escolhe o primeiro produto
    await page.goto('/home.html');
    await page.locator('.product-principal').first().click();
    await expect(page).toHaveURL(/detail\.html\?id=/);

    // 2) Cliente adiciona o produto à sacola
    await page.evaluate(() => {
      // o site abre uma nova guia do WhatsApp mais adiante; nos testes,
      // isso é neutralizado para não deixar o fluxo bloqueado.
      window.open = () => null;
    });
    await page.locator('#add-to-cart').click();
    await expect(page).toHaveURL(/home\.html/);

    // 3) Cliente vai até a sacola e finaliza o pedido
    await page.goto('/cart.html');
    await expect(page.locator('#cart-items')).not.toContainText('vazia');
    await page.getByRole('button', { name: 'Finalizar Pedido' }).click();
    await expect(page).toHaveURL(/finalizar\.html/);

    // 4) Cliente preenche os dados de entrega e confirma o pedido
    const nomeCliente = `Cliente Teste ${Date.now()}`;
    await page.fill('#nome', nomeCliente);
    await page.fill('#phone', '(31) 99999-9999');
    await page.fill('#rua', 'Rua dos Testes');
    await page.fill('#numero', '123');
    await page.fill('#bairro', 'Centro');
    await page.fill('#complemento', 'Apto 1');

    await page.evaluate(() => {
      window.open = () => null;
    });
    await page.getByRole('button', { name: 'Confirmar pagamento' }).click();

    // 5) O pedido deve ter sido salvo pelo backend
    await expect(async () => {
      const res = await page.request.get('/api/pedidos');
      const pedidos = await res.json();
      expect(pedidos.some((p) => p.nome === nomeCliente)).toBe(true);
    }).toPass({ timeout: 5000 });

    // 6) Administrador faz login
    await page.goto('/admin.html');
    await page.fill('#login', 'adminjurassic');
    await page.fill('#senha', '1');
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#btn-login').click();
    await expect(page).toHaveURL(/dashboardJurassic\.html/);

    // 7) O pedido do cliente aparece no dashboard do administrador
    await expect(page.locator('#pedidos-container')).toContainText(nomeCliente);
  });

  test('administrador não entra com credenciais inválidas', async ({ page }) => {
    await page.goto('/admin.html');
    await page.fill('#login', 'adminjurassic');
    await page.fill('#senha', 'senha-errada');
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('#btn-login').click();
    await expect(page).toHaveURL(/admin\.html/);
  });
});
