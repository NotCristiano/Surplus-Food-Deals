let paginaAtual = 1;
let ultimaPagina = 1;
let ofertasPagina = [];
let restaurantesPagina = [];
let currentUserID = null; // Fazemos globalmente

let selectedList = "Oferta";

let paginaAtualR = 1;
let ultimaPaginaR = 1;

document.addEventListener("DOMContentLoaded", () => {
    // Carregar os dados do utilizador atual
    const url = new URL(window.location.href);
    const userUsername = url.searchParams.get("username");
    const userName = url.searchParams.get("nome");
    const userID = url.searchParams.get("id");

    if (!userUsername || !userName || !userID) {
        alert("Acesso Inválido: Redirecionando para a página inicial.");
        window.location.href = "landingPage.html";
        return;
    }

    currentUserID = userID;
    document.getElementById("currentUser").innerHTML = userName;
    document.getElementById("currentID").innerHTML = userUsername;

    carregarOfertas(1);

    // Barra de Filtro
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', aplicarFiltro);
    }

    carregarOfertas(1);

    // botões de paginação
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    btnPrev.addEventListener('click', () => {
        if (paginaAtual > 1) {
            carregarOfertas(paginaAtual - 1);
        }
    });

    btnNext.addEventListener('click', () => {
        if (paginaAtual < ultimaPagina) {
            carregarOfertas(paginaAtual + 1);
        }
    });

    // 4. Configurar Botões de Navegação do Restaurante (Spans)
    const btnPrev2 = document.getElementById('btn-prev2');
    const btnNext2 = document.getElementById('btn-next2');

    btnPrev2.addEventListener('click', () => {
        if (paginaAtualR > 1) {
            carregarRestaurantes(paginaAtualR - 1);
        }
    });

    btnNext2.addEventListener('click', () => {
        if (paginaAtualR < ultimaPaginaR) {
            carregarRestaurantes(paginaAtualR + 1);
        }
    });
});


function carregarRestaurantes(pagina) {

    selectedList = "Restaurantes";

    fetchDados("https://magno.di.uevora.pt/tweb/t1/restaurante/list", function (dados) {
        paginaAtualR = dados.page;
        ultimaPaginaR = dados.last_page;
        restaurantesPagina = dados.restaurante_set;

        atualizarBotoesNavegacaoR();

        mostrarRestaurantes(restaurantesPagina);
    }, "POST", "page=" + pagina);
}

function mostrarRestaurantes(lista) {
        const listContainer = document.querySelector('.container');
        listContainer.innerHTML = "";

            lista.forEach(restaurante => {
                const card = document.createElement('div');
                card.className = 'res-card';
                card.innerHTML = `
                <div class="card-details">
                    <div class="card-header">
                        <h3>${restaurante.nome}</h3>
                    </div>
                    <p class="card-desc" style="font-weight: bold; color: var(--black)">ID do Restaurante ${restaurante.restaurante_id}</p>
                    <div class="card-location">
                        <h4>Localização</h4>
                        <div class="card-location-group">
                        <h5>Morada <p>${restaurante.localizacao.morada}</p></h5>
                        <h5>Código Postal <p>${restaurante.localizacao.cod_postal}</p></h5>
                        <h5>Latitude<p>${restaurante.localizacao.lat}º</p></h5>
                        <h5>Altitude<p>${restaurante.localizacao.long}º</p></h5>
                    </div>
                    </div>
                </div>`;

                listContainer.appendChild(card);
            });
}

function carregarOfertas(pagina) {

    selectedList = "Oferta";

    fetchDados("https://magno.di.uevora.pt/tweb/t1/oferta/list", function (dados) {
        paginaAtual = dados.page;
        ultimaPagina = dados.last_page;
        ofertasPagina = dados.oferta_set;

        atualizarBotoesNavegacao();

        mostrarOfertas(ofertasPagina);
    }, "POST", "page=" + pagina);
}

function mostrarOfertas(lista) {
    const listContainer = document.querySelector('.container');
    listContainer.innerHTML = "";

    lista.forEach(oferta => {
        const card = document.createElement('div');
        card.className = 'oferta-card';

        const auxCard = (nomeRestaurante) => {
            const textLimit = 250;
            const textoCompleto = oferta.descricao;
            let textoParcial = textoCompleto;

            if (textoCompleto.length > textLimit) {
                textoParcial = textoCompleto.substring(0, textLimit) + "...";
            }

            card.innerHTML = `
                <div class="card-image">
                    <img alt="Foto do Prato" src="${oferta.foto}">
                </div>
                <div class="card-details">
                    <div class="card-header">
                        <h3>${oferta.nome}</h3>
                        <span class="avaliable">• ${oferta.unidades} unid.</span>
                    </div>
                    <p class="card-desc" style="font-weight: bold; color: var(--black)">Restaurante ${nomeRestaurante}</p>
                    <p class="card-desc desc-text">${textoParcial}</p>
    
                    <div class="card-footer">
                        <span class="reservar-btn">Reservar</span>
                        <span class="see-more">Ver Mais +</span>
                    </div>
                    <div class="reservation-ui" style="display: none;">
                    <div style="margin-bottom: 10px;">
                        <label>Quantidade: <span class="qtd-valor">1</span></label>
                        <input type="range" class="qtd-slider" min="1" max="${oferta.unidades}" value="1" style="width: 100%;">
                        </div>
                        <button class="confirmar-btn">Confirmar</button>
                    </div>
                </div>`;

            // Logica para ver mais
            const descCard = card.querySelector('.desc-text');
            const seeMoreBtn = card.querySelector('.see-more');

            if (textoCompleto.length > textLimit) {
                seeMoreBtn.addEventListener('click', function () {
                    if (seeMoreBtn.textContent === 'Ver Mais +') {
                        descCard.innerText = textoCompleto;
                        seeMoreBtn.innerText = 'Ver Menos -';
                    } else {
                        descCard.innerText = textoParcial;
                        seeMoreBtn.innerText = 'Ver Mais +';
                    }
                });
            } else {
                seeMoreBtn.style.display = 'none';
            }

            // Logica para reservar
            const btnReservar = card.querySelector('.reservar-btn');
            const reservationUI = card.querySelector('.reservation-ui');
            const slider = card.querySelector('.qtd-slider');
            const qtdValor = card.querySelector('.qtd-valor');
            const btnConfirmar = card.querySelector('.confirmar-btn');

            // Mostrar/Esconder Slider
            btnReservar.addEventListener('click', () => {
                if (reservationUI.style.display === "none") {
                    reservationUI.style.display = "block";
                    btnReservar.innerText = "cancelar";
                    btnReservar.style.color = "var(--gray)";
                } else {
                    reservationUI.style.display = "none";
                    btnReservar.innerText = "reservar";
                    btnReservar.style.color = "";
                }
            });

            slider.addEventListener('input', () => {
                qtdValor.innerText = slider.value;
            });

            btnConfirmar.addEventListener('click', () => {
                fazerReserva(oferta.oferta_id, slider.value, currentUserID, oferta.nome);
            });
        };

            listContainer.appendChild(card);

        if (!oferta.nomeRestaurante) {
            fetchDados("https://magno.di.uevora.pt/tweb/t1/restaurante/get/" + oferta.restaurante_id, function (dados) {
                oferta.nomeRestaurante = (dados.result.nome || "");
                auxCard(oferta.nomeRestaurante);
            }, "GET")
        } else {
            auxCard(oferta.nomeRestaurante);
        }
    });
}

function aplicarFiltro() {
    const texto = document.getElementById("search-input").value.toLowerCase();

    let listaFiltrada = [];
    if (selectedList === "Oferta") {
        listaFiltrada = ofertasPagina.filter(oferta => {
            const nomePrato = (oferta.nome || "").toLowerCase();
            const nomeRest = (oferta.nomeRestaurante || "").toLowerCase();

            // Pesquisa por Nome do Prato OU Nome do Restaurante
            return nomePrato.includes(texto) || nomeRest.includes(texto);
        });
        mostrarOfertas(listaFiltrada);
    }
    if(selectedList === "Restaurantes") {
        listaFiltrada = restaurantesPagina.filter(restaurante => {
            const nomeRest = (restaurante.nome || "").toLowerCase();
            const morada = (restaurante.localizacao.morada || "").toLowerCase();

            // Pesquisa por Nome do Prato OU Nome do Restaurante
            return nomeRest.includes(texto) || morada.includes(texto);
        });
        mostrarRestaurantes(listaFiltrada);
    }
}

// Para controlar o estado dos botões (desativado, ativo)
function atualizarBotoesNavegacao() {
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const pageInfo = document.getElementById('page-info');

    const divbtn = document.getElementsByClassName('ofertas')[0];

    if (divbtn.attributes.hidden === "hidden") {
        divbtn.removeAttribute('hidden');
        const divbtnEsconder = document.getElementsByClassName('restaurantes')[0];
        divbtnEsconder.setAttribute('hidden', 'hidden');
    }

    // Texto do meio
    pageInfo.innerText = `Página ${paginaAtual} de ${ultimaPagina}`;

    // Lógica ANTERIOR
    if (paginaAtual <= 1) {
        btnPrev.classList.add('disabled');
    } else {
        btnPrev.classList.remove('disabled');
    }

    // Lógica PRÓXIMA
    if (paginaAtual >= ultimaPagina) {
        btnNext.classList.add('disabled'); // Fica desativado
    } else {
        btnNext.classList.remove('disabled'); // Fica ativo
    }
}

function atualizarBotoesNavegacaoR() {
    const btnPrev = document.getElementById('btn-prev2');
    const btnNext = document.getElementById('btn-next2');
    const pageInfo = document.getElementById('page-info2');

    const divbtn = document.getElementsByClassName('restaurantes')[0];

    if (divbtn.hasAttributes("hidden")) {
        divbtn.removeAttribute('hidden');
        const divbtnEsconder = document.getElementsByClassName('ofertas')[0];
        divbtnEsconder.setAttribute('hidden', 'hidden');
    }

    // Texto do meio
    pageInfo.innerText = `Página ${paginaAtualR} de ${ultimaPaginaR}`;

    // Lógica ANTERIOR
    if (paginaAtualR <= 1) {
        btnPrev.classList.add('disabled');
    } else {
        btnPrev.classList.remove('disabled');
    }

    // Lógica PRÓXIMA
    if (paginaAtualR >= ultimaPaginaR) {
        btnNext.classList.add('disabled'); // Fica desativado
    } else {
        btnNext.classList.remove('disabled'); // Fica ativo
    }
}

function fazerReserva(ofertaId, qtd, clienteId, nomePrato) {
    if (confirm(`Tem a certeza que quer reservar ${qtd} unidade(s) de "${nomePrato}"?`)) {
        const params = `oferta_id=${ofertaId}&unidades=${qtd}&cliente_id=${clienteId}`;

        fetchDados("https://magno.di.uevora.pt/tweb/t1/oferta/reserve", function (dados) {
            if (dados.status === "ok") {
                alert("Reserva efetuada com sucesso!");
            } else {
                alert("Erro ao reservar: " + (dados.status));
            }
        }, "POST", params);
    }
}