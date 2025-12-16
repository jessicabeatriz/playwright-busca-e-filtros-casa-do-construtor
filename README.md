# 🧪 Automação E2E – Casa do Construtor  
**Playwright + JavaScript | Page Object Model (POM)**

Este projeto de automação valida o **motor de busca** do site da Casa do Construtor, garantindo que as regras de negócio de exibição de resultados e tratamento de erros estejam funcionando conforme esperado, utilizando **Playwright com JavaScript**, aplicando boas práticas de **Page Object Model (POM)**.

🔗 Site testado: https://casadoconstrutor.com.br/pt-br

## 🚀 Tecnologias Utilizadas

* **[Playwright](https://playwright.dev/):** Framework de automação de testes.
* **JavaScript:** Linguagem de programação.
* **Node.js:** Ambiente de execução.

> ⚠️ **Nota de Compatibilidade:**
> Atualmente, a execução dos testes está validada e estável para os motores **Chromium** (Google Chrome, Edge) e **Firefox**.
> A compatibilidade com **WebKit** (Safari) ainda não foi implementada.
---

## 📌 Escopo do Desafio
: Você deve criar um projeto de automação que utilize o nosso site
(https://casadoconstrutor.com.br/pt-br) para validar o funcionamento do motor de busca.
Cenário a ser automatizado:
1. Pré-condição: Acessar o site e definir uma localização válida (Estado/Cidade) para
habilitar a visualização de produtos.
2. Cenário Positivo: Realizar uma busca por um termo válido (exemplo: "Limpeza") e
validar se o sistema retornou resultados visíveis na tela.
3. Cenário Negativo: Limpar a busca e pesquisar por um termo inexistente ou
aleatório (exemplo: "produtoteste12345").
4. Validação Final: Garantir que o sistema exibe a mensagem correta de "Nenhum
produto encontrado" (ou comportamento equivalente) para a busca negativa.

---

## 🧱 Arquitetura

O projeto segue o padrão **Page Object Model (POM)**:

- **Pages** → Representam páginas completas  
- **Components** → Componentes reutilizáveis (ex: Header)  
- **Specs** → Casos de teste  

---

## ▶️ Como Executar o Projeto
 
1️⃣ **Clone o repositório:**
```
git clone https://github.com/jessicabeatriz/playwright-busca-e-filtros-casa-do-construtor.git
cd playwright-busca-e-filtros-casa-do-construtor
```
2️⃣ **Instale as dependências:**
```
npm install
```

3️⃣ **Instale os navegadores do Playwright:**
```
npx playwright install
```

4️⃣ **Execute os testes:**

  Executar todos os testes:
  ```npx playwright test```

  Executar com interface gráfica:
  ```npx playwright test --ui```

  Executar em um navegador específico:
  ```npx playwright test --project=chromium```
  ou
  ```npx playwright test --project=firefox```

📸 Evidências


Os testes geram screenshots automáticos ao final do fluxo, armazenados na pasta:

/screenshots

👩‍💻 Autora

Jéssica Beatriz da Silva
QA | Desenvolvedora Web
