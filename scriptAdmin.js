let restaurantesAdmin = [];

document.addEventListener("DOMContentLoaded", function () {

    const btnLoadRestaurants = document.getElementById("btn-load-restaurants")
    const filterInput = document.getElementById("filter-input");

    // Quando clica no botão
    if (btnLoadRestaurants) {
        btnLoadRestaurants.addEventListener("click", listarRestaurantes);
    }

    // Quando altera o valor do filtro
    if (filterInput) {
        filterInput.addEventListener("keyup", aplicarFiltro);
    }
});

function listarRestaurantes() {

    const container = document.getElementById("list-container");
    const filterInput = document.getElementById("filter-input");

    container.innerHTML = ""; // Limpar lista antiga se existir

    const url = "https://magno.di.uevora.pt/tweb/t1/restaurante/list";

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("ERRO: " + response.statusText);
            }
            return response.json(); // Transformar em JSON
        })
        .then(dados => {
            restaurantesAdmin = dados.restaurante_set;

            // Ativamos o filtro
            filterInput.disabled = false;
            mostrarLista(restaurantesAdmin);
        })
        .catch(erro => {
            console.error("ERRO CARREGAR REST. LISTA ADMIN: " + erro);
        });
}

function mostrarLista(lista) {
    const container = document.getElementById("list-container");
    container.innerHTML = "";

    lista.forEach(restaurante => {
        const item = document.createElement("div");
        item.className = "item-restaurant";

        item.innerHTML = `<h3>${restaurante.nome}</h3> <p>ID: ${restaurante.restaurante_id}</p> <p>Morada: ${restaurante.localizacao.morada}</p>`;
        container.appendChild(item);
    });
}

function aplicarFiltro(filtroInput) {
    // Standardize o input do utilizador
    const texto = filtroInput.target.value.toLowerCase();

    const listaFiltrada = restaurantesAdmin.filter(restaurante => {
        // Standardize o nome e morada do restaurante
        const nome = restaurante.nome.toLowerCase();
        const morada = restaurante.localizacao.morada.toLowerCase();

        return nome.includes(texto) || morada.includes(texto);
    });

    mostrarLista(listaFiltrada);
}