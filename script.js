// Define o endereço da minha API 
const API_URL = '/api/produtos'

// Pegando todos os elementos colocados no nosso HTML
const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProdutos = document.getElementById('listaProdutos');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnAtualizar = document.getElementById('btnAtualizar');

// Exibe uma mensagem na página e aplica uma classe visual
function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto; //Insere um textp sem interpretação do HTML 
    mensagem.className = tipo; //Define a Classe sucesso ou erro
}

//Limpar o formulário e volta ao modo de cadastro
function limparFormulario() {
    formProduto.reset(); // Limpar os campos
    produtoId.value = ''; // Remove o ID
    tituloFormulario.textContent = 'Novo Produto'; // Muda o título 
    btnSalvar.textContent = 'Cadastrar Produto'; // Atualiza o texto do botão
    btnCancelar.hidden = true; // Esconde o botão de cancelar.
}

// Converter texto para o formato monetario do Brasil
function formatarPreco(valor){
    return Number(valor).toLocaleString('pt-BR', { 
        style: 'currency',
        currency: 'BRL'
    })
}

// GET: consulta todos os produtos da API
async function listarProdutos() {
    try {
        const resposta = await fetch(API_URL); // Ela ta fazendo uma requisição GET
        if (!resposta.ok)  throw new Error('Erro ao listar produtos');

        const produtos = await resposta.json(); // Converte a resposta para JSON.
        listaProdutos.innerHTML = ''; // Limpando a tabela antes de preencher 

        if(produtoId.legth === 0 ){
            const linha  = document.createElement('tr');
            const coluna = doument.createElement('td');
            coluna.colSpan = 5;//Criando células na tabela
            coluna.textContent = 'Nenhum produto cadastrado';
            linha.appendChild(coluna);
            listaProdutos.appendChild(linha);
            return;
        }

        // Percorrer os produtos e criar uma linha para cada produto.
        produtos.forEach((produto) => {
            const linha = document.createElement('tr'); // Criando uma linha na tabela

            // Criar as células com os dados do produto 
            [produto.id, produto.nome, produto.descricao || formatarPreco(produto.preco)]
               .forEach((valor) => {
                const coluna = document.createElement('td');
                coluna.textContent = valor //usa o textContent para enviar dados

                linha.appendChild(coluna) 
               })

               //cria a célula que recebera os boto~es de ação 
               const colunaAcoes = docuemnt.createElement('td');
               const grupoBotoes = document.createElement('div');
               grupoBotoes.className = 'acoes';

               //cria um botão que carrega o produto no formulário para adição 
               const botaoEditar = document.createElement('button');
               botaoEditar.textContent = 'Editar';
               botaoEditar.type = 'button';
               botaoEditar.addEventListener('click', () => prepararEdicao(produto));

               const botaoExcluir = document.createElement('button');
               botaoExcluir.textContent = 'Excluir';
               botaoExcluir.type = 'button';
               botaoExcluir.className = 'excluir';
               botaoExcluir.addEventListener('click', () => excluirProduto(produto.id));
        });
    } catch {
       
    }
}