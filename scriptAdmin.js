//Load Inicial
$(document).ready(function () {
    //Hamburger é para o menu esquerdo
    $(".hamburger").click(function () {
        $(".left_sidebar").css({
            transform: "translateX(0)"
        });
    });

    //Student Para o menu direito
    $(".info").click(function () {
        $(".right_sidebar").css({
            transform: "translateX(0)"
        });
    });

    //Fecho do menu direito
    $(".close_btn").click(function () {
        $(".right_sidebar").css({
            transform: "translateX(150%)"
        });
    });

    //Fecho do menu Esquerdo
    $(".close_hamburger_btn").click(function () {
        $(".left_sidebar").css({
            transform: "translateX(-150%)"
        });
    });

    //Mostrar Search Bar
    $(".filter_btn").click(function () {
        $(".search_box").css({
            width: "25vw",

        });
        $(".filter_btn").css({
            display: "none"
        });
        $(".close_filter_btn").css({
            display: "flex"
        });
    });

    //Close
    $(".close_filter_btn").click(function () {
        $(".search_box").css({
            width: "10px",
        });
        $(".filter_btn").css({
            display: "flex"
        });
        $(".close_filter_btn").css({
            display: "none"
        });
    });
});



//DarkMode
function darkMode() {
    $("body").toggleClass("dark-mode");
    $(".table tr:nth-child(even)").css({
        color: "#000"
    });
    $(".table tr:nth-child(4)").css({
        "background-color": "#5bb9c0",
        color: "#fff"
    });

    $(".main_content .main_navbar .dark_mode_icon .bx-sun").click(function () {
        $(this).css("display", "none");
        $(".main_content .main_navbar .dark_mode_icon .bx-moon").css(
            "display",
            "block"
        );
    });

    $(".main_content .main_navbar .dark_mode_icon .bx-moon").click(function () {
        $(this).css("display", "none");
        $(".main_content .main_navbar .dark_mode_icon .bx-sun").css(
            "display",
            "block"
        );
    });
}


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
    fetchDados("https://magno.di.uevora.pt/tweb/t1/admin/restaurante/list", function (dados) {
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
        document.getElementById("controls").innerHTML = opPag;

    }, "POST", "page=" + currentPage);
}

function listarClientes(pageAction, currentPage) {
    option = "cliente";

    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/admin/cliente/list", function (dados) {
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
        document.getElementById("controls").innerHTML = opPag;

    }, "POST", "page=" + currentPage);
}

function listarOfertas(pageAction, currentPage) {
    option = "oferta";

    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/admin/oferta/list", function (dados) {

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
        document.getElementById("controls").innerHTML = opPag;

    }, "POST", "page=" + currentPage);
}

function mostrarRestaurantes(lista) {

    const filterInput = document.getElementById("filter-input");
    filterInput.placeholder = "Nome ou Morada...";

    const table = document.getElementById("table");
    table.innerHTML = "";

    const element = document.createElement("tr");
    element.className = "item-B";
    element.innerHTML = `<td>ID</td> <td>Nome</td> <td>Proprietário</td>`;

    table.appendChild(element);

    lista.forEach(restaurante => {
        const item = document.createElement("tr");
        item.className = "item";

        item.innerHTML = `<td>${restaurante.restaurante_id}</td> <td>${restaurante.nome}</td> <td>${restaurante.proprietario}</td>`;
        item.addEventListener("click", () =>{showInfoR(restaurante.restaurante_id);})
        table.appendChild(item);
    });
}

function mostrarClientes(lista) {
    const filterInput = document.getElementById("filter-input");
    filterInput.placeholder = "Nome ou ID...";

    const table = document.getElementById("table");
    table.innerHTML = "";

    const element = document.createElement("tr");
    element.className = "item-B";
    element.innerHTML = `<td>ID</td> <td>Nome</td> <td>UserName</td>`;

    table.appendChild(element);

    lista.forEach(cliente => {
        const item = document.createElement("tr");
        item.className = "item";

        item.innerHTML = `<td>${cliente.cliente_id}</td> <td>${cliente.nome}</td> <td>${cliente.username}</td>`;
        item.addEventListener("click", () =>{showInfoC(cliente.cliente_id);})
        table.appendChild(item);
    });
}

// Para não repetir código vou criar uma função auxiliar numa constante, se não fizer assim o código fica a esperar por ele mesmo
// Não funciona se tirar o código do aux para fora T-T
// OMG TINHA O AUX EM BAIXO E ISTO N FUNCIONAVA
function mostrarOfertas(lista) {
    const table = document.getElementById("table");
    table.innerHTML = "";

    const filterInput = document.getElementById("filter-input");
    filterInput.placeholder = "Nomes ou IDs...";

    const element = document.createElement("tr");
    element.className = "item-B";
    element.innerHTML = `<td>ID</td> <td>Nome</td> <td>Unidades</td>`;
    table.appendChild(element);

    lista.forEach(oferta => {

        const aux = () => {
            const item = document.createElement("tr");
            item.className = "item";

            item.innerHTML = `<td>${oferta.oferta_id}</td> <td>${oferta.nome}</td> <td>${oferta.unidades}</td>`;
            item.addEventListener("click", () =>{showInfoO(oferta.oferta_id);})
            table.appendChild(item);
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

function showInfoR(id){
        const restaurante = restaurantesAdmin.find((element) => element.restaurante_id === id);
        const info = document.getElementsByClassName("profile");
        info[0].innerHTML = "";

        const nome_id = document.createElement("div");
        nome_id.className = "name_and_class";
        nome_id.innerHTML = "<p>"+restaurante.nome+"</p> <span> ID "+ restaurante.restaurante_id +"</span>";
        info[0].appendChild(nome_id);

        const about = document.createElement("div");
        about.className = "about";
        about.innerHTML="<h4>Proprietário</h4> <p>"+restaurante.proprietario+"</p> <h4>Data de Registro</h4> <p>"+restaurante.data_de_registo+"</p>";
        info[0].appendChild(about);

        const localizacao = document.createElement("div");
        localizacao.className = "other_info";
        info[0].appendChild(localizacao);

        const morada = document.createElement("div");
        morada.innerHTML = "<h4>Morada</h4><p>"+restaurante.localizacao.morada+"</p>";
        const codPostal = document.createElement("div");
        codPostal.innerHTML = "<h4>Código Postal</h4><p>"+restaurante.localizacao.cod_postal+"</p>";
        const lat = document.createElement("div");
        lat.innerHTML = "<h4>Latitude</h4><p>"+restaurante.localizacao.lat+"º</p>";
        const long = document.createElement("div");
        long.innerHTML = "<h4>Longitude</h4><p>"+restaurante.localizacao.long+"º</p>";
        localizacao.appendChild(morada);
        localizacao.appendChild(codPostal);
        localizacao.appendChild(lat);
        localizacao.appendChild(long);
}

function showInfoC(id){
    const cliente = clientesAdmin.find((element) => element.cliente_id === id);
    const info = document.getElementsByClassName("profile");
    info[0].innerHTML = "";

    const nome_id = document.createElement("div");
    nome_id.className = "name_and_class";
    nome_id.innerHTML = "<p>"+cliente.nome+"</p> <span> ID "+ cliente.cliente_id +"</span>";
    info[0].appendChild(nome_id);

    const about = document.createElement("div");
    about.className = "about";
    about.innerHTML="<h4>Username</h4> <p>"+cliente.username+"</p> <h4>Data de Registro</h4> <p>"+cliente.data_de_registo+"</p>";
    info[0].appendChild(about);

}

function showInfoO(id){
    const oferta = ofertasAdmin.find((element) => element.oferta_id === id);
    const info = document.getElementsByClassName("profile");
    info[0].innerHTML = "";

    const img = document.createElement("div");
    img.className = "img";
    img.innerHTML="<img src=\'"+oferta.foto +"\' alt='Imagem do Prato' />"

    info[0].appendChild(img);

    const nome_id = document.createElement("div");
    nome_id.className = "name_and_class";
    nome_id.innerHTML = "<p>"+oferta.nome+"</p> <span> ID "+ oferta.oferta_id +"</span>";
    info[0].appendChild(nome_id);

    const about = document.createElement("div");
    about.className = "about";
    about.innerHTML="<h4>Descrição</h4> <p>"+oferta.descricao+"</p>";
    info[0].appendChild(about);

    const localizacao = document.createElement("div");
    localizacao.className = "other_info";
    info[0].appendChild(localizacao);

    const id_Restaurante = document.createElement("div");
    id_Restaurante.innerHTML = "<h4>ID do Restaurante</h4><p>"+oferta.restaurante_id+"</p>";
    const nome_Restaurante = document.createElement("div");
    nome_Restaurante.innerHTML = "<h4>Nome do Restaurante</h4><p>"+oferta.nomeRestaurante+"</p>";
    const unidades = document.createElement("div");
    unidades.innerHTML = "<h4>Unidades</h4><p>"+oferta.unidades+"º</p>";
    localizacao.appendChild(id_Restaurante);
    localizacao.appendChild(nome_Restaurante);
    localizacao.appendChild(unidades);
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
}