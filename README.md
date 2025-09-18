# 🚀 Projeto de Automação de Testes com Cypress - AdoPet

## 📋 Descrição do Projeto

Este repositório contém um conjunto de testes de automação de ponta a ponta (E2E) para a aplicação web **AdoPet**. O projeto foi desenvolvido utilizando **Cypress**, **Mocha** e **JavaScript**, com o objetivo de demonstrar a implementação de cenários de teste reais, validações de API e boas práticas de codificação.

## 🚀 Tecnologias Utilizadas

* **Cypress:** Ferramenta de automação de testes E2E.
* **Mocha:** Estrutura de teste (test runner) que organiza a execução dos testes.
* **Mochawesome:** Gerador de relatórios HTML personalizáveis para uma visualização clara dos resultados dos testes.
* **JavaScript:** Linguagem de programação utilizada para a escrita dos testes.
* **Node.js:** Ambiente de execução.
* **npm:** Gerenciador de pacotes.

## ⚙️ Funcionalidades Testadas

Os testes cobrem os seguintes cenários:

* **Login e Logout:** Cenários de sucesso e caminhos "tristes" (login com credenciais inválidas).
* **Cadastro de Usuários:** Validação de formulário e cadastro em massa.
* **Navegação:** Verificação da navegação entre as páginas principais (`/home`, `/mensagens`).
* **Requisições de API:** Testes de requisições GET para o endpoint de mensagens para validar a estrutura e o status da resposta.

## ▶️ Como usar

Siga estes passos para clonar o projeto e rodar os testes:

1.  **Clone o repositório:**
    ```bash
    git clone [cypress-adopet-e2e-tests](https://github.com/NagilaDuarte/cypress-adopet-e2e-tests.git)
    ```

2.  **Instale as dependências:**
    Navegue até a pasta do projeto e execute o comando para instalar as bibliotecas necessárias.
    ```bash
    cd [nome-da-pasta-do-seu-projeto]
    npm install
    ```

3.  **Abra o Cypress Test Runner:**
    Execute o seguinte comando para abrir a interface do Cypress e visualizar os testes.
    ```bash
    npx cypress open
    ```
    Na interface, você pode clicar em cada arquivo de teste (`.cy.js`) para executá-lo.

4.  **Executar os testes em modo Headless (linha de comando):**
    Para gerar o relatório Mochawesome, execute os testes diretamente pela linha de comando.
    ```bash
    npx cypress run
    ```
    O relatório será gerado no diretório `cypress/reports`.

## 🤝 Contato

Se tiver dúvidas, sugestões ou quiser entrar em contato, sinta-se à vontade para me procurar.

* **LinkedIn:** [Nágila Duarte](https://www.linkedin.com/in/nagiladuarte/)
* **GitHub:** [Nágila Duarte](https://github.com/NagilaDuarte)

## 🔗 Links Úteis

* **Documentação Oficial do Cypress:** [https://docs.cypress.io/](https://docs.cypress.io/)
* **Aplicação AdoPet:** [https://adopet-frontend-cypress.vercel.app/](https://adopet-frontend-cypress.vercel.app/)

---

<p align="center">
  Desenvolvido por [Nágila Duarte]
</p>