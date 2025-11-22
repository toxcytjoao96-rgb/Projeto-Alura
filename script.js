const cardContainer = document.querySelector("main");
const botaoBusca = document.getElementById("botao-busca");
const inputBusca = document.querySelector("div input");
let dados = [];

async function buscarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao buscar os dados:", error);
    }
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    if (dados.length === 0) {
        cardContainer.innerHTML = '<p class="no-results">Nenhum resultado encontrado.</p>';
        return;
    }
    dados.forEach((dado, index) => {
        const article = document.createElement("article");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p><strong>Ano de criação:</strong> ${dado.ano}</p>
            <p>${dado.descrição}</p>
            <a href="${dado.link}" target="_blank">Saiba Mais</a>
        `;
        // Adiciona um atraso escalonado para a animação de cada card
        article.style.animationDelay = `${index * 0.1}s`;
        cardContainer.appendChild(article);
    });
}

function realizarBusca() {
    const termoBusca = inputBusca.value.toLowerCase();
    const resultados = dados.filter(item => 
        item.nome.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

botaoBusca.addEventListener("click", realizarBusca);

// Inicia a busca dos dados quando a página carrega
buscarDados();


   