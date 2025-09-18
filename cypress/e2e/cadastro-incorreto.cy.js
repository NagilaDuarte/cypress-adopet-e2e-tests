describe('Página de cadastro', () => {
  it('Preencher os campos do formulário incorretamente e exibir mensagens ao usuário', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="register-button"]').click();
    cy.get('[data-test="submit-button"]').click();
    // Verificar se as mensagens de erro estão visíveis na tela, utilizando o .should com o parâmetro 'be.visible' que significa deve (estar visível)
    cy.contains('É necessário informar um endereço de email').should('be.visible');//
    cy.contains('Crie uma senha').should('be.visible');
    cy.contains('Repita a senha criada acima').should('be.visible'); 
    
  })
})