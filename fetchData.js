// tive de aprender JS para isto
// https://www.w3schools.com/js/js_callback.asp#:~:text=JavaScript%20Callbacks,-A
// Desta forma fazemos o fetch do JSON modular e global com JQuery

function fetchData(url, callback, method = "POST") {
    $.ajax({
        url: url,
        type: method,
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