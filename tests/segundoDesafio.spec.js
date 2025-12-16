const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { HeaderComponent } = require('../pages/components/HeaderComponent');

test.describe('Validação da Busca de Produtos', () => {

  test('Busca positiva retorna resultados', async ({ page }) => {
    const home = new HomePage(page);
    const header = new HeaderComponent(page);

    await home.acessar();
    await home.selecionarLojaPorCidade('Adamantina');

    await header.buscarProduto('Limpeza');
    await expect(header.sugestoesBusca.first()).toBeVisible();

    await page.screenshot({ path: 'screenshots/busca-positiva.png' });
  });

  test('Busca negativa exibe mensagem de erro', async ({ page }) => {
    const home = new HomePage(page);
    const header = new HeaderComponent(page);

    await home.acessar();
    await home.selecionarLojaPorCidade('Adamantina');

    await header.buscarProduto('produtoteste12345 ');
    await expect(header.mensagemNenhumResultado).toBeVisible();

    await page.screenshot({ path: 'screenshots/busca-negativa.png' });
  });

});