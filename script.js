let cardContainer = document.querySelector(".card-container");
let searchInput = document.querySelector("#search-input");
let dados = [];
 
// Função para carregar os dados em segundo plano quando a página abre
async function carregarDados() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function iniciarBusca() {

    // Obtém o termo de busca atual do campo de input
    const termoBuscado = searchInput.value.trim().toLocaleLowerCase('pt-BR');

    // Se o campo de busca estiver vazio, mostra todos os dados.
    // Caso contrário, filtra pelo nome exato.
    // Filtra os dados com base no termo de busca
    const dadosFiltrados = termoBuscado === ''
        ? [] // Retorna um array vazio se a busca for vazia
        : dados.filter(dado => {
            // Compara se o nome da linguagem é exatamente igual ao termo buscado
            return dado.nome.toLocaleLowerCase('pt-BR') === termoBuscado;
        });

    // Renderiza os cards filtrados
    renderizarCards(dadosFiltrados);
}

function renderizarCards(cardsParaRenderizar) { // Parâmetro renomeado para maior clareza
    cardContainer.innerHTML = "";
    for (let dado of cardsParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados assim que o script é executado, mas não exibe nada na tela.
carregarDados();