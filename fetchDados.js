// tive de aprender JS para isto
// https://www.w3schools.com/js/js_callback.asp#:~:text=JavaScript%20Callbacks,-A
// Desta forma fazemos o fetch do JSON modular e global com JQuery

function fetchDados(url, callback, method = "POST", data = null) {
    $.ajax({
        url: url,
        type: method,
        data: data,
        dataType: "json",
        success: function (dados) {
            callback(dados);
        },
        error: function (xhr, status, error) {
            // Se houver erros
            console.error("ERRO AJAX FETCH_DATA: " + error);
        }
    });
}