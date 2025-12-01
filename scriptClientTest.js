let paginaAtual = 1;
let ultimaPagina = 1;
let ofertasL = [];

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

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', aplicarFiltro);
    }

    carregarOfertas(1, userID);

    document.getElementById("currentUser").innerHTML = userName;
    document.getElementById("currentID").innerHTML = userUsername;

    const btnLoadMore = document.getElementById('load-more-btn');
    btnLoadMore.addEventListener('click', function () {
        if (paginaAtual < ultimaPagina) {
            carregarOfertas(paginaAtual + 1);
        }
    });
});

function carregarOfertas(pagina, clienteID) {
    // Enviamos "page=X" para iterar
    const listContainer = document.querySelector('.container');
    const btnLoadMore = document.getElementById('load-more-btn');

    fetchDados("https://magno.di.uevora.pt/tweb/t1/oferta/list", function (dados) {

        // Para garantir
        if (pagina === 1) {
            listContainer.innerHTML = "";
        }

        paginaAtual = dados.page;
        ultimaPagina = dados.last_page;
        const ofertaL = dados.oferta_set;

        ofertaL.forEach(oferta => {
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
                        btnReservar.innerText = "CANCELAR";
                        btnReservar.style.color = "var(--gray)";
                    } else {
                        reservationUI.style.display = "none";
                        btnReservar.innerText = "RESERVAR";
                        btnReservar.style.color = "";
                    }
                });

                slider.addEventListener('input', () => {
                    qtdValor.innerText = slider.value;
                });

                btnConfirmar.addEventListener('click', () => {
                    fazerReserva(oferta.oferta_id, slider.value, clienteID, oferta.nome);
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

        // Se já estamos na última página, escondemos o botão
        if (paginaAtual >= ultimaPagina) {
            btnLoadMore.style.display = 'none';
        }

    }, "POST", "page=" + pagina);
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