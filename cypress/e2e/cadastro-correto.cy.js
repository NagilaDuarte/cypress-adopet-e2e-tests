describe('Página de cadastro', () => {
    beforeEach(() =>{
        cy.visit('https://adopet-frontend-iota.vercel.app/');
        cy.get('[data-test="register-button"]').click();
    })

        it('Deve preencher os campos do formulário corretamente para cadastrar um novo usuário', () => {
          cy.cadastrar('Nagila Duarte', 'nagila@gmail.com', 'Senha123')
    
    })
})