let restaurantesAdmin = [];
let clientesAdmin = [];
let ofertasAdmin = [];

// Desta forma generalizamos a function aplicarFiltro
let option = "";

document.addEventListener("DOMContentLoaded", function () {
    const filterInput = document.getElementById("filter-input");
    // Quando altera o valor do filtro
    if (filterInput) {
        filterInput.addEventListener("keyup", aplicarFiltro);
    }
});

function listarRestaurantes(pageAction, currentPage) {
    option = "restaurante";

    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/restaurante/list", function (dados) {
        restaurantesAdmin = dados.restaurante_set;
        ativarFiltro()
        mostrarRestaurantes(restaurantesAdmin);

        //Introduzir botões de Páginas
        let opPag = '<p>Página ' + currentPage + ' de '+ dados.last_page +'</p>';
        if(currentPage !== 0){
            opPag = opPag + '<button onClick="listarRestaurantes(-1,'+ currentPage+')"> <- Go Back</button>';
        }
        if(currentPage !== dados.last_page){
            opPag = opPag + '<button onClick="listarRestaurantes(1,'+ currentPage+')"> Next Page -></button>';
        }
        let div = document.createElement('div');
        div.innerHTML = opPag;
        document.getElementById("list-container").appendChild(div);

    }, "POST", "page=" + currentPage);
}

function listarClientes(pageAction, currentPage) {
    option = "cliente";

    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/cliente/list", function (dados) {
        clientesAdmin = dados.cliente_set;
        ativarFiltro()
        mostrarClientes(clientesAdmin);

        //Introduzir botões de Páginas
        let opPag = '<p>Página ' + currentPage + ' de '+ dados.last_page +'</p>';
        if(currentPage !== 0){
            opPag = opPag + '<button onClick="listarClientes(-1,'+ currentPage+')"> <- Go Back</button>';
        }
        if(currentPage !== dados.last_page){
            opPag = opPag + '<button onClick="listarClientes(1,'+ currentPage+')"> Next Page -></button>';
        }
        let div = document.createElement('div');
        div.innerHTML = opPag;
        document.getElementById("list-container").appendChild(div);

    }, "POST", "page=" + currentPage);
}

function listarOfertas(pageAction, currentPage) {
    option = "oferta";

    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/oferta/list", function (dados) {
        ofertasAdmin = dados.oferta_set;
        ativarFiltro()
        mostrarOfertas(ofertasAdmin);

        //Introduzir botões de Páginas
        let opPag = '<p>Página ' + currentPage + ' de '+ dados.last_page +'</p>';
        if(currentPage !== 0){
            opPag = opPag + '<button onClick="listarOfertas(-1,'+ currentPage+')"> <- Go Back</button>';
        }
        if(currentPage !== dados.last_page){
            opPag = opPag + '<button onClick="listarOfertas(1,'+ currentPage+')"> Next Page -></button>';
        }
        let div = document.createElement('div');
        div.innerHTML = opPag;
        document.getElementById("list-container").appendChild(div);

    }, "POST", "page=" + currentPage);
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

// Para não repetir código vou criar uma função auxiliar numa constante, se não fizer assim o código fica a esperar por ele mesmo
// Não funciona se tirar o código do aux para fora T-T
// OMG TINHA O AUX EM BAIXO E ISTO N FUNCIONAVA
function mostrarOfertas(lista) {
    const container = document.getElementById("list-container");
    container.innerHTML = "";

    lista.forEach(oferta => {

        const aux = () => {
            const item = document.createElement("div");
            item.className = "item-oferta";

            item.innerHTML = `<h3>${oferta.nome}</h3> <p>ID Oferta: ${oferta.oferta_id}</p> <p>${oferta.nomeRestaurante}</p> <p>ID Restaurante: ${oferta.restaurante_id}</p> <p>Unidades: ${oferta.unidades}</p>`;
            container.appendChild(item);
        }

        if (!oferta.nomeRestaurante) {
            fetchDados("https://magno.di.uevora.pt/tweb/t1/restaurante/get/" + oferta.restaurante_id, function (dados) {
                oferta.nomeRestaurante = (dados.result.nome || "");
                aux();
            }, "GET")
        } else {
            aux();
        }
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
            const nomeRest = (o.nomeRestaurante || "").toLowerCase();
            return nome.includes(texto) || idOferta.includes(texto) || idRest.includes(texto) || nomeRest.includes(texto);
        });
        mostrarOfertas(listaFiltrada);
    }
}

function ativarFiltro() {
    document.getElementById("filter-input").disabled = false;
    document.getElementById("filter-input").focus();
}