//describe: Descrever o conjunto de testes
describe('Página de login', () => {
    //beforeEach: Executar ações comuns antes de cada teste, melhorando a organização e a clareza do código.
    beforeEach(() => {
      cy.visit('https://adopet-frontend-cypress.vercel.app/');
      cy.get('[data-test="login-button"]').click();
    })
        //it: Descrever o caso específico de teste
    it('Deve preencher os campos do login corretamente e autenticar o usuário na página', () => {
        cy.login('nagila@gmail.com', 'Senha123');

    })
})