class HeaderComponent {
  constructor(page) {
    this.page = page;

    this.botaoBuscar = page.getByRole("button", { name: "search" });
    this.inputBusca = page.getByRole("textbox", { name: "Do que você precisa?"});
    this.listaItens = page.getByRole("listitem").first();
    this.sugestoesBusca = page.locator(".ui-menu-item");
    this.mensagemNenhumResultado = page
      .getByLabel("Cabeçalho do site")
      .locator(".item-no-result", {
        hasText: "Nenhum resultado foi encontrado na busca",
      });
  }

  async buscarProduto(nomeProduto) {
    await this.botaoBuscar.click();
    await this.inputBusca.pressSequentially(nomeProduto, { delay: 100 });
    await this.page.waitForTimeout(1000);
    await this.inputBusca.pressSequentially(' ', { delay: 100 });
    await this.page.waitForTimeout(2000);
  }
}

module.exports = { HeaderComponent };
