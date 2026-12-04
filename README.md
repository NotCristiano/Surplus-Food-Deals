# Surplus Food Deals

Salvar Comida is a Portuguese-language web frontend for a University of Évora project. It helps restaurants in Évora list last-minute discounts on surplus meals and lets customers find and reserve available portions.

## What you can do

| View | Features |
| --- | --- |
| Customer | Browse restaurants and offers, filter results, and choose a quantity to reserve. |
| Restaurant | Select a restaurant and submit a new offer. |
| Admin | Browse the restaurants, customers, and offers returned by the course API. |

The frontend uses HTML, CSS, and JavaScript. jQuery handles requests to the university's course API.

## Run locally

You need a browser and Python 3 for the local web server. From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/landingPage.html](http://127.0.0.1:8000/landingPage.html) and choose a view. The customer and restaurant views receive the selected record from the landing page.

The HTML and CSS are served locally. Live data, offer submission, and reservations depend on the course API at `magno.di.uevora.pt/tweb/t1/` accepting requests from your browser. The pages also load jQuery from Google's CDN. If the interface loads but the lists are empty, use the browser's Network tab to check whether the API or jQuery request failed.

## Project layout

| File | Purpose |
| --- | --- |
| [landingPage.html](landingPage.html) | Entry point and account selection |
| [client.html](client.html) and [scriptClient.js](scriptClient.js) | Offer browsing, filtering, and reservations |
| [restaurante.html](restaurante.html) and [scriptRestaurante.js](scriptRestaurante.js) | Restaurant offer form |
| [admin.html](admin.html) and [scriptAdmin.js](scriptAdmin.js) | Admin listings |
| [fetchDados.js](fetchDados.js) | Shared AJAX request helper |
