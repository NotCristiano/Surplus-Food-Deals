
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
        document.getElementById("show").innerHTML = form.outerHTML;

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
    document.getElementById("show").innerHTML = "";

    const xhttp = new XMLHttpRequest();
    xhttp.onload = function() {
        let res = JSON.parse(this.responseText);
        if(res.status === "ok"){
            document.getElementById("show").innerHTML = "Restaurante escolhido é " + res.restaurante_set[id_Restaurante-1].nome  +" (ID)" + id_Restaurante;
        }
    }
    xhttp.open("POST", "https://magno.di.uevora.pt/tweb/t1/restaurante/list");
    xhttp.send();

}

function addOferta() {
    //Para adicionar uma oferta, têm que existir um restaurante selecionado
    if (id_Restaurante !== -1) {
        //Adicionar uma oferta
        //Enviar Para - https://magno.di.uevora.pt/tweb/t1/oferta/insert (POST)
        let form = document.createElement('form');
        form.setAttribute('action', 'https://magno.di.uevora.pt/tweb/t1/oferta/insert');
        form.setAttribute('method', 'POST');
        form.setAttribute('id', 'ofertaForm');

        //Necessário Id_Restaurante, Nome, Foto, Descrição e Unidades
        let id = "<input type='hidden' name='restaurante_id' value=\"" + id_Restaurante + "\" />";

        let nome = "<label for='nome'>Nome da Oferta:</label> <input type='text' name='nome'/> <br><br>";

        let urlImg = "<label for='foto'>Url da Imagem da Oferta:</label> <input type='url' name='foto'/> <br><br>";

        let descricao = "<label for='descricao'>Descrição da Oferta:</label> <input type='text' name='descricao'/> <br><br>";

        let unidades = "<label for='unidades'>Unidades da Oferta:</label> <input type='number' name='unidades'/> <br><br>";

        let submit = "<input type='submit' value='Submit'/>";

        //Inserir no html
        form.innerHTML = id + nome + urlImg + descricao + unidades + submit;
        document.getElementById("show").innerHTML = form.outerHTML;

        $("form").submit(function(event) {
            event.preventDefault(); // Prevent the form from submitting via the browser
            var form = $(this);
            $.ajax({
                type: "POST",
                url: form.attr('action'),
                data: form.serialize(),
                success: function(data){
                    console.log('POST was successful.');

                    if (data.status === "ok") {
                        document.getElementById("show").innerHTML = "Foi submetida a oferta com sucesso!";
                    }
                    else{
                        document.getElementById("show").innerHTML = "A oferta não foi submetida (" + data.status +")";
                    }

                },
                error: function(data){
                    console.log('An error occurred.');
                    console.log(data);
                },
            });
        });

    } else{
        document.getElementById("show").innerHTML = "Nenhum restaurante selecionado";
    }

}