//Id do CLiente Selecionado
let id_Cliente = -1;
//Lista de Ofertas e Restaurantes
let clientesL = [];
let ofertasL = [];
let restaurantesL = [];
//Qual lista foi selecionada
let listaSelect = "";


// Selecionar um cliente
function selectClienteShow(pageAction, currentPage) {

    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/cliente/list", function (dados) {
        clientesL = dados.cliente_set;
        console.log(dados);
        currentPage = dados.page;
        let form = document.createElement('form');
        form.setAttribute('id', 'selectRes');
        let field = '';

        // Opções de Seleção de um cliente
        let btnSubmit = "<button onclick='selectClienteAction()'>Selecionar Cliente</button>";
        Object.keys(dados.cliente_set).forEach(key => {
            field = field + "<input type='radio' name='op' value=\'" + dados.cliente_set[key].cliente_id + "\' > " + "Nome do Cliente: " + dados.cliente_set[key].nome + " Username: " + dados.cliente_set[key].username + "<br>";
        })

        // Introduzir as opções ao forms
        form.innerHTML = field + btnSubmit;
        //Introduzir botões de Páginas
        let opPag = '<p>Página ' + currentPage + ' de '+ dados.last_page +'</p>';
        if(currentPage !== 0){
            opPag = opPag + '<button onClick="selectClienteShow(-1,'+ currentPage+')"> <- Go Back</button>';
        }
        if(currentPage !== dados.last_page){
            opPag = opPag + '<button onClick="selectClienteShow(1,'+ currentPage+')"> Next Page -></button>';
        }

        document.getElementById("show").innerHTML = form.outerHTML + opPag;
    }, "POST", "page=" + currentPage);
}

// Ação de Seleção de um Cliente
function selectClienteAction() {

    // Atualizar o Id do Cliente Escolhido
    let form = document.getElementById('selectRes');
    id_Cliente = form.elements["op"].value;

    // Mostrar qual o cliente Escolhido (No Header por Exemplo)
    document.getElementById("show").innerHTML = "Cliente escolhido é " + clientesL[id_Cliente - 9001].nome + " (ID)" + id_Cliente;
    document.getElementById("ClienteAtual").innerHTML = "Cliente Selecionado ID " + id_Cliente;

}

// Listar Restaurantes (Dentro permitir filtros)
function listarRestaurantes(pageAction, currentPage) {
    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/restaurante/list", function (dados) {
        
                listaSelect = "restaurantes";
                restaurantesL = dados.restaurante_set;
                //Mostrar os Restaurantes Disponíveis
                addFiltro();
                showRestaurantes(restaurantesL);
                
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
                document.getElementById("show").appendChild(div);
            
            
    }, "POST", "page=" + currentPage);
}

//Listar Ofertas (Permitir Filtros e Reserva de ofertas!)
function listarOfertas(pageAction, currentPage) {
    currentPage = pageAction+currentPage;
    fetchDados("https://magno.di.uevora.pt/tweb/t1/oferta/list", function (dados) {
    
                listaSelect = "ofertas";
                ofertasL = dados.oferta_set;
                //Mostrar as ofertas disponíveis
                addFiltro();
                showOfertas(ofertasL);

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
        document.getElementById("show").appendChild(div);
                
    }, "POST", "page=" + currentPage);
            
}

function addFiltro() {
    const info = document.createElement("p");
    const filtro = document.createElement("input");
    filtro.setAttribute("id", "filter-input");
    if (listaSelect === "restaurantes") {
        info.innerHTML = "Pesquisar Restaurantes: ";
        filtro.setAttribute("placeholder", "Por Nome ou Morada...");
    } else {
        info.innerHTML = "Pesquisar Ofertas: ";
        filtro.setAttribute("placeholder", "Por Nome ou ID do Restaurante...");
    }
    info.appendChild(filtro);

    //Adicionar o Filtro à Lista de Resultados
    document.getElementById("show").innerHTML = "";
    document.getElementById("show").appendChild(info);
    //Trigger quando o filtro é usado
    document.getElementById("filter-input").addEventListener('input', () => filtrosListas());

}

//Mostrar Restaurantes
function showRestaurantes(restaurantes) {
    let lista;
    if (document.getElementById("lista") === null) {
        lista = document.createElement("div");
        lista.setAttribute("id", "lista");
        document.getElementById("show").appendChild(lista);
    } else {
        lista = document.getElementById("lista");
        lista.innerHTML = "";
    }

    restaurantes.forEach(restaurante => {
        const item = document.createElement("div");
        item.className = "item-restaurant";
        item.innerHTML = `<h3>${restaurante.nome}</h3> <p>ID: ${restaurante.restaurante_id}</p> <p>Morada: ${restaurante.localizacao.morada}</p>`;
        lista.appendChild(item);
    });
}

//Mostrar Ofertas (E permitir a reverva de uma)
function showOfertas(ofertas) {
    let lista;
    if (document.getElementById("lista") === null) {
        lista = document.createElement("div");
        lista.setAttribute("id", "lista");
        document.getElementById("show").appendChild(lista);
    } 
    else {
        lista = document.getElementById("lista");
        lista.innerHTML = "";
    }

    //Para cada oferta
    ofertas.forEach(oferta => {
        const item = document.createElement("div");
        item.className = "item-oferta";
        lista.appendChild(item);

        //Escolha de quantas unidades quer reservar
        const slider = document.createElement("input");
        slider.setAttribute("type", "range");
        slider.setAttribute("min", "1");
        slider.setAttribute("max", oferta.unidades);
        slider.setAttribute("id", "slider");
        //Informação de quantos itens estão selecionados
        const div = document.createElement("div");
        div.setAttribute("id", "sliderContent");
        div.innerHTML = "Quantidade de Unidades para Reservar: " + slider.value;
        //Adicionar a reserva
        const button = document.createElement("button");
        let ofertaN = "\'" + oferta.nome + "\'";
        button.setAttribute("onclick", "reservarOferta(" + oferta.oferta_id + "," + slider.value + "," + ofertaN + ")");
        button.innerHTML = "Reservar";
        //Quando é atualizado o valor do slider
        slider.oninput = function () {
            div.innerHTML = "Quantidade de Unidades para Reservar: " + slider.value
            button.setAttribute("onclick", "reservarOferta(" + oferta.oferta_id + "," + slider.value + "," + ofertaN + ")");
        };

        const aux = () => {
            
            item.innerHTML = `<h3>${oferta.nome}</h3> <img class="PratoFoto" src="`+ oferta.foto + `" alt="Foto do Prato"> <p>ID Oferta: ${oferta.oferta_id}</p> <p>${oferta.nomeRestaurante}</p> <p>ID Restaurante: ${oferta.restaurante_id}</p> <p>Unidades: ${oferta.unidades}</p>`;

            item.appendChild(div);
            item.appendChild(slider);
            item.appendChild(button);
            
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

//Reservar Oferta
function reservarOferta(oferta_id, unidades, nome) {
    if (id_Cliente !== -1) {
        fetchDados("https://magno.di.uevora.pt/tweb/t1/oferta/reserve", function (dados) {
                
                if (dados.status === "ok") {
                    document.getElementById("show").innerHTML = "A oferta para " + unidades + " do prato " + nome + "  foi reservada com sucesso!";
                } else {
                    alert("Ocorreu um erro! (" + dados.status + ")");
                }
            
    }, "POST", "oferta_id=" + oferta_id + "&unidades=" + unidades + "&cliente_id=" + id_Cliente);
    } else {
        alert("Selecione um Cliente antes de Reservar.")
    }

}

//Aplicação de filtros nas Listas, dependendo da Lista Observada
function filtrosListas() {
    // Standardize o input do utilizador
    const inputCliente = document.getElementById("filter-input");
    const texto = inputCliente.value.toLowerCase();

    if (listaSelect === "restaurantes") {
        const listaFiltrada = restaurantesL.filter(r => {
            // Duvido que apareça algum restaurante sem algo, mas para garantir
            const nome = (r.nome || "").toLowerCase();
            const morada = (r.localizacao.morada || "").toLowerCase();
            return nome.includes(texto) || morada.includes(texto);
        });
        showRestaurantes(listaFiltrada);
    } else if (listaSelect === "ofertas") {
        const listaFiltrada = ofertasL.filter(o => {
            const nomeO = (o.nome || "").toLowerCase();
            const idRest = String(o.restaurante_id || "");
            const nomeRest = (o.nomeRestaurante || "").toLowerCase();
            return nomeO.includes(texto) || idRest.includes(texto) || nomeRest.includes(texto);
        });
        showOfertas(listaFiltrada);
    }
}
