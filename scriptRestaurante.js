
let id_Restaurante = -1;

function selectRestauranteShow() {

    //Mostrar os restaurantes existentes
    const xhttp = new XMLHttpRequest();
    xhttp.onload = function() {
        let obJSON = JSON.parse(xhttp.responseText);

        let form = document.createElement('form');
        form.setAttribute('id', 'selectRes');
        let field = '';

        //Opções de Seleção de um restaurante
        let btnSubmit = "<button onclick='selectRestauranteAction()'>Selecionar Restaurante</button>";
        Object.keys(obJSON.restaurante_set).forEach(key => {
            field = field + "<input type='radio' name='op' value=\'"+obJSON.restaurante_set[key].restaurante_id +"\' > " + obJSON.restaurante_set[key].nome + "<br>";
        })

        //Introduzir as opções ao forms
        form.innerHTML = field + btnSubmit;
        document.getElementById("show").append(form);

    }
    xhttp.open("POST", "https://magno.di.uevora.pt/tweb/t1/restaurante/list");
    xhttp.send();

}

//Ação de Seleção de um Restaurante
function selectRestauranteAction() {

    //Atualizar o Id do Restaurante Escolhido
    let form = document.getElementById('selectRes');
    id_Restaurante = form.elements["op"].value;

    //Mostrar qual o restaurante Escolhido (No Header por Exemplo)
    document.getElementById("show").innerHTML = "Obtendo Resposta...";

    const xhttp = new XMLHttpRequest();
    xhttp.onload = function() {
        let obJSON = JSON.parse(this.responseText);
        if(obJSON.status === "ok"){
            document.getElementById("show").innerHTML = "Restaurante escolhido é " + obJSON.result.nome;
        }
    }
    xhttp.open("GET", "https://magno.di.uevora.pt/tweb/t1/restaurante/get/"+id_Restaurante);
    xhttp.send();

}

function addOferta() {
    //Adicionar uma oferta
    //Necessário Nome, Foto, Descrição e Unidades

    //Enviar Para - https://magno.di.uevora.pt/tweb/t1/oferta/insert (POST)

}