# bakewithdot

Site for [bakewithdot.com](https://bakewithdot.com): Dot (AI character), the free pricing calculator and Dot's shop of spreadsheets, recipe books and printables for home bakers. Static HTML plus `subscribe.php` for the notify list (stored in `../private/waitlist.csv`, columns `date_utc, email, name, interest`).

## The shop

- `js/products.js` is the whole catalogue. Each product has a `status`: `free` (download from `free/`), `ready` (finished) or `soon` (not made yet).
- To sell a product: set `status: 'ready'` and paste the checkout link in `buyUrl`. Without a `buyUrl` the page shows the "tell me when it's ready" form.
- `shop.html` lists everything; `product.html?p=<slug>` is the page for one product. Covers are drawn in CSS (`css/site.css`).
- This repository is public. Never commit a paid file here: only the free samples go in `free/`.

Put Dot's portrait at `img/dot.jpg`.

## Languages and prices

- The site is in English and Spanish. The switch is at the top right; the choice is remembered in the browser, and `?lang=es` or `?lang=en` in any link forces one.
- English text is in the HTML and in `js/products.js`. Spanish text is in `js/i18n.js` (pages) and `js/products.es.js` (products).
- Prices are written once, in US dollars. Spanish shows pesos: price x `DOT_SHOP.arsPerUsd` in `js/products.js` (now 1650).
- Each product has two checkout links: `buy.en` (US dollars, PayPal) and `buy.es` (pesos, Mercado Pago). Without a link the page shows the notify form.
