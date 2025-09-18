// Propósito: Testar o fluxo de cadastro de novos usuários utilizando dados em massa
// de um arquivo JSON (usuarios.json) para verificar a validação e o sucesso do cadastro.

// Importa os dados dos usuários do arquivo fixtures/usuarios.json
import { usuarios } from '../fixtures/usuarios.json';

describe('Funcionalidade de Cadastro de Usuários', () => {

  // Antes de cada teste individual (it), visita a página de cadastro
  // e clica no botão para iniciar o fluxo de registro, se necessário.
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    
    // Clica no botão de registro. Assuma que este botão leva à página de cadastro.
    cy.get('[data-test="register-button"]').click();
  });

  // Itera sobre cada objeto de usuário no arquivo usuarios.json
  usuarios.forEach((usuario) => {
    it('Deve preencher o formulário corretamente e cadastrar o usuário', () => {
      // Limpa e digita o nome do usuário
      cy.get('[data-test="input-name"]').clear().type(usuario.name);
      // Limpa e digita o email do usuário
      cy.get('[data-test="input-email"]').clear().type(usuario.email);
      // Limpa e digita a senha do usuário
      cy.get('[data-test="input-password"]').clear().type(usuario.password);
      // Limpa e digita a confirmação da senha do usuário
      cy.get('[data-test="input-confirm-password"]').clear().type(usuario.password);

      // Clica no botão de submissão do formulário de cadastro
      cy.get('[data-test="submit-button"]').click();
    });
  });
});
