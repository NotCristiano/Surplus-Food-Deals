//Id do CLiente Selecionado
let id_Cliente = -1;
//Lista de Ofertas e Restaurantes
let clientesL = [];
let ofertasL= [];
let restaurantesL= [];
//Qual lista foi selecionada
let listaSelect = "";


//Slecionar um cliente
function selectClienteShow() {

    // Mostrar os clientes existentes
    const xhttp = new XMLHttpRequest();
    xhttp.onload = function () {
        let data = JSON.parse(xhttp.responseText);
        clientesL = data.cliente_set;
        let form = document.createElement('form');
        form.setAttribute('id', 'selectRes');
        let field = '';

        // Opções de Seleção de um cliente
        let btnSubmit = "<button onclick='selectClienteAction()'>Selecionar Cliente</button>";
        Object.keys(data.cliente_set).forEach(key => {
            field = field + "<input type='radio' name='op' value=\'" + data.cliente_set[key].cliente_id + "\' > "+ "Nome do Cliente: "+ data.cliente_set[key].nome +" Username: " +data.cliente_set[key].username +"<br>";
        })

        // Introduzir as opções ao forms
        form.innerHTML = field + btnSubmit;
        document.getElementById("show").innerHTML = form.outerHTML;

    }
    xhttp.open("POST", "https://magno.di.uevora.pt/tweb/t1/cliente/list");
    xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhttp.send("page=1.9");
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

//Listar Restaurantes (Dentro permitir filtros)
function listarRestaurantes() {
    var xhttp = new XMLHttpRequest();
    xhttp.onload = function() {
        if (this.readyState === 4 && this.status === 200) {
            let res = JSON.parse(this.responseText);
            if (res.status === "ok") {
                listaSelect = "restaurantes";
                restaurantesL = res.restaurante_set;
                //Mostrar os Restaurantes Disponíveis
                addFiltro();
                showRestaurantes(restaurantesL);
            }//Como as listas do prof estão a viajar
                //Usar o bypass por agora
            else{
                listaSelect = "restaurantes";
                restaurantesL = res.restaurante_set;
                //Mostrar os Restaurantes Disponíveis
                addFiltro();
                showRestaurantes(restaurantesL);
            }
        }
    };
    xhttp.open("POST", "https://magno.di.uevora.pt/tweb/t1/restaurante/list", true);
    xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhttp.send("page=1.9");
}

//Listar Ofertas (Permitir Filtros e Reserva de ofertas!)
function listarOfertas() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState === 4 && this.status === 200) {
            let res = JSON.parse(this.responseText);
            console.log(res);
            if (res.status === "ok") {
                listaSelect = "ofertas";
                ofertasL = res.oferta_set;
                //Mostrar as ofertas disponíveis
                addFiltro();
                showOfertas(ofertasL);
            }
            //Como as listas do prof estão a viajar
                //Usar o bypass
            else{
                listaSelect = "ofertas";
                ofertasL = res.oferta_set;
                //Mostrar as ofertas disponíveis
                addFiltro();
                showOfertas(ofertasL);
            }
        }
    };
    xhttp.open("POST", "https://magno.di.uevora.pt/tweb/t1/oferta/list", true);
    xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhttp.send("page=1.9");
}

function addFiltro() {
    const info = document.createElement("p");
    const filtro = document.createElement("input");
    filtro.setAttribute("id", "filter-input");
    if (listaSelect === "restaurantes") {
        info.innerHTML = "Pesquisar Restaurantes: ";
        filtro.setAttribute("placeholder", "Por Nome ou Morada...");
    }else{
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
    }else{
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
    }else{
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
        slider.setAttribute("max", oferta.unidades-1);
        slider.setAttribute("id", "slider");
        const div = document.createElement("div");
        div.setAttribute("id", "sliderContent");
        div.innerHTML = "Quantidade de Unidades para Reservar: "+ slider.value;
        //Adicionar a reserva
        const button = document.createElement("button");
        let ofertaN = "\'"+ oferta.nome +"\'";
        button.setAttribute("onclick", "reservarOferta("+oferta.oferta_id+","+slider.value+","+ofertaN+")");
        button.innerHTML = "Reservar";
        //Quando é atualizado o valor do slider
        slider.oninput = function () {
            div.innerHTML = "Quantidade de Unidades para Reservar: "+ slider.value
            button.setAttribute("onclick", "reservarOferta("+oferta.oferta_id+","+slider.value+","+ofertaN+")");};


        item.innerHTML = `<h3>${oferta.nome}</h3> <img class="PratoFoto" src="`+oferta.foto +`" alt="Foto do Prato"> <p>ID Oferta: ${oferta.oferta_id}</p> <p>ID Restaurante: ${oferta.restaurante_id}</p> <p>Unidades: ${oferta.unidades}</p>`;
        item.appendChild(div);
        item.appendChild(slider);


        item.appendChild(button);

    });
}

//Reservar Oferta
function reservarOferta(oferta_id, unidades, nome) {
    if(id_Cliente !== -1){
        var xhttp = new XMLHttpRequest();
        xhttp.onreadystatechange = function() {
            if (this.readyState === 4 && this.status === 200) {
                let res = JSON.parse(this.responseText);
                console.log("reservarOferta("+oferta_id+","+unidades+","+nome+")");
                if (res.status === "ok") {
                    document.getElementById("show").innerHTML = "A oferta para "+unidades+" do prato "+nome+"  foi reservada com sucesso!";
                }
                else{
                    alert("Ocorreu um erro! (" +res.status +")");
                }
            }
        };
        xhttp.open("POST", "https://magno.di.uevora.pt/tweb/t1/oferta/reserve", true);
        xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhttp.send("oferta_id="+oferta_id+"&unidades="+unidades+"&cliente_id="+id_Cliente);
    }
    else {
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
            return nomeO.includes(texto) || idRest.includes(texto);
        });
        showOfertas(listaFiltrada);
    }
}
