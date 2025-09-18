// Propósito: Realizar testes na API de mensagens do AdoPet para verificar a
// integridade e o formato dos dados retornados.

describe('Testes da API de Mensagens do AdoPet', () => {

    // Atenção: Para realizar requisições autenticadas (como para a API de mensagens),
    // um token de autenticação (JWT, Bearer Token, etc.) é frequentemente necessário.
    // Este token geralmente é obtido através de um fluxo de login e deve ser
    // armazenado (por exemplo, no Local Storage do navegador) antes de fazer a requisição API.
    // Certifique-se de que o token esteja disponível e seja válido para o teste.
    // O token pode ser definido via Cypress.env() ou localStorage antes do teste.  

     it('Deve fazer uma requisição GET para a API de mensagens e validar a resposta', () => {

        // Realiza uma requisição HTTP GET para o endpoint de mensagens
            cy.request({
             method: 'GET' ,
             url: 'https://adopet-api-i8qu.onrender.com/mensagem/e8fed165-6685-45ed-bcc9-0e27fcc27c48',
             headers: Cypress.env()  
                }).then((res) => {
                    // Asserções para validar a resposta da API:

                    // 1. Verifica se o status da resposta é 200 (OK)
                    expect(res.status).to.be.equal(200)

                    // 2. Verifica se o corpo da resposta não está vazio
                    expect(res.body).is.not.empty

                    // 3. Verifica se o corpo da resposta possui a propriedade 'msg'
                    // Este assume que a resposta JSON tem uma chave 'msg'.
                    expect(res.body).to.have.property('msg')         
                })
    })
})

//realizar o login na página e identificar o token de resposta API para entender o fluxo do código.

//acessar a página de mensagens para entender o retorno da API com as mensagens registradas pela pessoa usuária.

