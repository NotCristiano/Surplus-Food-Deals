$(document).on("submit", "form", function (event){
    event.preventDefault(); // Prevent the form from submitting via the browser
    var form = $(this);
    $.ajax({
        type: "POST", url: form.attr('action'), data: form.serialize(), success: function (data) {
            console.log('POST was successful.');

            if (data.status === "ok") {
                alert("Foi submetida a oferta com sucesso!");
            } else {
                alert("A oferta não foi submetida (" + data.status + ")");
            }

        }, error: function (data) {
            console.log('An error occurred.');
            console.log(data);
        },
    });
});

window.onload = function () {
    const url = new URL(window.location.href);
    const id = url.searchParams.get("id");
    const nome = url.searchParams.get("nome");
    if (nome === null || nome === "" || id === null || id === "") {
        
        alert("Faça Login na Página Inicial Primeiro")
        window.location = 'landingPage.html';
        
    }
    else{
        document.getElementsByClassName("res_Selecionado")[0].innerHTML = "Restaurante " + nome + " ID - " + id;
        document.getElementById("res_id").value = id;
    }
}