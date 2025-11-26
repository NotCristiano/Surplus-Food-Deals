let restaurantesAdmin = [];
let clientesAdmin = [];
let ofertasAdmin = [];

// Desta forma generalizamos a function aplicarFiltro
let option = "";

document.addEventListener("DOMContentLoaded", function () {

    const btnLoadRestaurants = document.getElementById("btn-load-restaurants")
    const btnLoadClients = document.getElementById("btn-load-clients")
    const btnLoadOfertas = document.getElementById("btn-load-offers")
    const filterInput = document.getElementById("filter-input");

    // Quando clica num dos 3 buttons
    if (btnLoadRestaurants) btnLoadRestaurants.addEventListener("click", listarRestaurantes);
    if (btnLoadClients) btnLoadClients.addEventListener("click", listarClientes);
    if (btnLoadOfertas) btnLoadOfertas.addEventListener("click", listarOffers);

    // Quando altera o valor do filtro
    if (filterInput) {
        filterInput.addEventListener("keyup", aplicarFiltro);
    }
});

function listarRestaurantes() {
    option = "restaurante";

    fetch("https://magno.di.uevora.pt/tweb/t1/restaurante/list")
        .then(response => {
            if (!response.ok) {
                throw new Error("ERRO: " + response.statusText);
            }
            return response.json(); // Transformar em JSON
        })
        .then(dados => {
            restaurantesAdmin = dados.restaurante_set;
            ativarFiltro()
            mostrarRestaurantes(restaurantesAdmin);
        })
        .catch(erro => {
            console.error("ERRO CARREGAR REST. LISTA ADMIN: " + erro);
        });
}

function listarClientes() {
    option = "cliente";

    fetch("https://magno.di.uevora.pt/tweb/t1/cliente/list")
        .then(response => {
            if (!response.ok) {
                throw new Error("ERRO: " + response.statusText);
            }
            return response.json(); // Transformar em JSON
        })
        .then(dados => {
            clientesAdmin = dados.cliente_set;
            ativarFiltro()
            mostrarClientes(clientesAdmin);
        })
        .catch(erro => {
            console.error("ERRO CARREGAR CLIENTE LISTA ADMIN: " + erro);
        });
}

function listarOffers() {
    option = "oferta";

    fetch("https://magno.di.uevora.pt/tweb/t1/oferta/list")
        .then(response => {
            if (!response.ok) {
                throw new Error("ERRO: " + response.statusText);
            }
            return response.json(); // Transformar em JSON
        })
        .then(dados => {
            ofertasAdmin = dados.oferta_set;
            ativarFiltro()
            mostrarOfertas(ofertasAdmin);
        })
        .catch(erro => {
            console.error("ERRO CARREGAR OFERTAS LISTA ADMIN: " + erro);
        });
}

function mostrarRestaurantes(lista) {
    const container = document.getElementById("list-container");
    container.innerHTML = "";

    lista.forEach(restaurante => {
        const item = document.createElement("div");
        item.className = "item-restaurant";
        item.innerHTML = `<h3>${restaurante.nome}</h3> <p>ID: ${restaurante.restaurante_id}</p> <p>Morada: ${restaurante.localizacao.morada}</p>`;
        container.appendChild(item);
    });
}

function mostrarClientes(lista) {
    const container = document.getElementById("list-container");
    container.innerHTML = "";

    lista.forEach(cliente => {
        const item = document.createElement("div");
        item.className = "item-cliente";

        item.innerHTML = `<h3>${cliente.nome}</h3> <p>ID: ${cliente.cliente_id}</p> <p>Username: ${cliente.username}</p>`;
        container.appendChild(item);
    });
}

function mostrarOfertas(lista) {
    const container = document.getElementById("list-container");
    container.innerHTML = "";

    lista.forEach(oferta => {
        const item = document.createElement("div");
        item.className = "item-oferta";

        item.innerHTML = `<h3>${oferta.nome}</h3> <p>ID Oferta: ${oferta.oferta_id}</p> <p>ID Restaurante: ${oferta.restaurante_id}</p> <p>Unidades: ${oferta.unidades}</p>`;
        container.appendChild(item);
    });
}

function aplicarFiltro(filtroInput) {
    // Standardize o input do utilizador
    const texto = filtroInput.target.value.toLowerCase();

    if (option === "restaurante") {
        const listaFiltrada = restaurantesAdmin.filter(r => {
            // Duvido que apareça algum restaurante sem algo, mas para garantir
            const nome = (r.nome || "").toLowerCase();
            const morada = (r.localizacao.morada || "").toLowerCase();
            return nome.includes(texto) || morada.includes(texto);
        });
        mostrarRestaurantes(listaFiltrada);
    } else if (option === "cliente") {
        const listaFiltrada = clientesAdmin.filter(c => {
            const nome = (c.nome || "").toLowerCase();
            const username = (c.username || "").toLowerCase();
            const id = String(c.cliente_id || "");
            return nome.includes(texto) || username.includes(texto) || id.includes(texto);
        });
        mostrarClientes(listaFiltrada);
    } else if (option === "oferta") {
        const listaFiltrada = ofertasAdmin.filter(o => {
            const nome = (o.nome || "").toLowerCase();
            const idOferta = String(o.oferta_id || "");
            const idRest = String(o.restaurante_id || "");
            return nome.includes(texto) || idOferta.includes(texto) || idRest.includes(texto);
        });
        mostrarOfertas(listaFiltrada);
    }
}

function ativarFiltro() {
    document.getElementById("filter-input").disabled = false;
    document.getElementById("filter-input").focus();
}