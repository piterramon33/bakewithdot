/* Dot's catalogue. One entry per product; the shop, the product page and the home page all read this.

   status: 'free'  -> "Download" button pointing at `file`.
           'ready' -> the product is finished. With a buy link for the visitor's language it
                      shows a Buy button; without one it shows the launch-list form instead.
           'soon'  -> not made yet. Shows the "tell me when it's ready" form.
   price:  US dollars. Spanish visitors see pesos: price x DOT_SHOP.arsPerUsd.
   buy:    { en: checkout link in USD (PayPal), es: checkout link in ARS (Mercado Pago) }.
           To put a product on sale: set status to 'ready' and paste the links.
   Spanish texts live in products.es.js, keyed by slug.
   Never put a paid file in this repository: it is public. Deliver it from the checkout platform. */
window.DOT_SHOP = { arsPerUsd: 1650 };

window.DOT_CATS = [
  { id: 'spreadsheets', label: 'Spreadsheets', kind: 'Spreadsheet', cover: 'sheet', es: { label: 'Planillas', kind: 'Planilla' } },
  { id: 'recipes', label: 'Recipe books', kind: 'Recipe book', cover: 'book', es: { label: 'Recetarios', kind: 'Recetario' } },
  { id: 'printables', label: 'Printables', kind: 'Printable', cover: 'print', es: { label: 'Imprimibles', kind: 'Imprimible' } },
  { id: 'bundles', label: 'Bundles', kind: 'Bundle', cover: 'bundle', es: { label: 'Packs', kind: 'Pack' } }
];

window.DOT_PRODUCTS = [
  /* ---------- Spreadsheets ---------- */
  {
    slug: 'the-bake-price-fix', name: 'The Bake Price Fix', cat: 'spreadsheets', status: 'ready', price: 27, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-bake-price-fix&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-bake-price-fix&dot_cur=ars' }, color: 'cherry', featured: true,
    tag: 'Price every bake on your menu in one evening.',
    blurb: 'The whole kit. Load your pantry once and every recipe prices itself: ingredients, the box, your hour, your lights and a profit on top. Then pick the day the new prices start, and use the words at the back to say it.',
    inside: [
      'The pricing workbook: My Pantry, My Hour, My Lights and ten bake pages that do their own math',
      'The Mirror: what you charge today next to what the bake really costs you',
      'My Price List, The Raise and The After Score, to set the date and check back in a month',
      'A 16-page guide with Dot’s Six Rules and a 15-minute quickstart',
      'The Raise Scripts: the messages that tell customers prices are going up, with no sorry in them',
      'The “No, Honey” File: twelve answers for deposits, rush orders, discounts and 10 p.m. messages',
      'The Kitchen Binder pages: label check, allergen chart, fridge log and batch record'
    ],
    format: 'Excel workbook (opens in Google Sheets too) + PDF guide. Instant download.',
    dot: 'It is very hard to keep charging forty-five dollars for something you have just watched cost you ninety.'
  },
  {
    slug: 'price-this-bake', name: 'Price This Bake', cat: 'spreadsheets', status: 'free', price: 0, file: '/free/price-this-bake-sample.xlsx', color: 'sage', featured: true,
    tag: 'One bake, priced start to finish. Free.',
    blurb: 'The free sample of the workbook. Price one order properly and see what it pays you per hour. It comes with Dot’s example, a birthday cake priced from the flour to the box.',
    inside: ['One bake page with all five parts of a fair price', 'Dot’s example, filled in, to keep open beside yours', 'No sign-up and no email needed'],
    format: 'Excel workbook. Opens in Google Sheets and Numbers.',
    dot: 'A guess beats a blank. Start with the thing you sell most.'
  },
  {
    slug: 'ponle-precio', name: 'Ponle Precio', cat: 'spreadsheets', status: 'free', price: 0, file: '/free/ponle-precio-muestra.xlsx', color: 'sage',
    tag: 'La muestra gratis, en español.',
    blurb: 'La misma planilla de muestra, en español: ponle precio a un pedido y mira cuánto te paga por hora. Incluye el ejemplo de Dot.',
    inside: ['Una hoja para ponerle precio a un pedido', 'El ejemplo de Dot, ya completo', 'Sin registro'],
    format: 'Libro de Excel. También abre en Google Sheets.',
    dot: 'La harina es barata. Tú no.'
  },
  {
    slug: 'the-order-book', name: 'The Order Book', cat: 'spreadsheets', status: 'ready', price: 12, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-order-book&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-order-book&dot_cur=ars' }, color: 'sky', featured: true,
    tag: 'Every order, deposit and pickup in one place.',
    blurb: 'Stop running your bakery out of text messages. One line per order: who, what, when, what they paid down and what they still owe. The week view tells you what to bake and when to say you’re full.',
    inside: ['Order log with deposit, balance and pickup time', 'A week-at-a-glance bake list', 'A “booked solid” warning when a day goes past the hours you set', 'Unpaid balances, all on one page'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'A calendar full of maybes is an empty calendar.'
  },
  {
    slug: 'the-market-day-planner', name: 'The Market Day Planner', cat: 'spreadsheets', status: 'ready', price: 12, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-market-day-planner&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-market-day-planner&dot_cur=ars' }, color: 'sage',
    tag: 'How much to bake for the table, and what the table really made.',
    blurb: 'For farmers market and craft fair bakers. Plan the batch counts, count what came home, and see what each market pays you after the table fee, the gas and the hours you stood there.',
    inside: ['Bake plan by item, from last market’s sales', 'Sold, unsold and given away, counted in two minutes', 'Profit per market after fee, gas and your standing hours', 'A best-sellers page that builds itself'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'If a fifth of it comes home unsold, your price has to carry that fifth.'
  },
  {
    slug: 'the-pantry-ledger', name: 'The Pantry Ledger', cat: 'spreadsheets', status: 'ready', price: 9, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-pantry-ledger&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-pantry-ledger&dot_cur=ars' }, color: 'cocoa',
    tag: 'What you have, what you need, what it cost.',
    blurb: 'An inventory for a home pantry, not a warehouse. Tick what an order used, and the shopping list writes itself before you run out of butter on a Friday night.',
    inside: ['Stock on hand with a “buy more” line for each ingredient', 'A shopping list sorted by store', 'Price history, so you can see butter climbing', 'Works on its own or beside The Bake Price Fix'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'Pinches are where the money leaks.'
  },
  {
    slug: 'the-holiday-rush-planner', name: 'The Holiday Rush Planner', cat: 'spreadsheets', status: 'ready', price: 12, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-holiday-rush-planner&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-holiday-rush-planner&dot_cur=ars' }, color: 'cherry',
    tag: 'Work backwards from pickup day. Stop at your limit.',
    blurb: 'Thanksgiving pies, Christmas cookie boxes, Valentine’s, Mother’s Day. Put in the orders and the pickup dates and it lays out what to shop, mix, bake and box on each day, and tells you when to close the order list.',
    inside: ['A day-by-day schedule built back from pickup', 'Oven hours per day against the hours you really have', 'An order cutoff date to post', 'One shopping list for the whole rush'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'Their poor planning is not your free overtime. Neither is yours.'
  },
  {
    slug: 'the-custom-cake-quoter', name: 'The Custom Cake Quoter', cat: 'spreadsheets', status: 'ready', price: 17, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-custom-cake-quoter&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-custom-cake-quoter&dot_cur=ars' }, color: 'berry',
    tag: 'Tiers, servings, delivery. A quote in five minutes.',
    blurb: 'For wedding and celebration cakes, where the time is the money. Pick the tiers, the fillings and the decoration hours, add delivery and setup, and send a quote you won’t regret in June.',
    inside: ['Servings and batter amounts by tier size', 'Decoration priced by the hour, not by hope', 'Delivery, setup and stand rental lines', 'A clean quote page to save as PDF', 'A deposit and due-date schedule'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'Offer less cake for less money. Never the same cake for less money.'
  },
  {
    slug: 'the-recipe-scaler', name: 'The Recipe Scaler', cat: 'spreadsheets', status: 'ready', price: 7, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-recipe-scaler&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-recipe-scaler&dot_cur=ars' }, color: 'sky',
    tag: 'Double it, halve it, change the pan.',
    blurb: 'Type the recipe once. Ask for 30 cookies instead of 12, or a 10-inch round instead of an 8, and get the new amounts in cups and in grams.',
    inside: ['Scale by batch, by count or by pan size', 'Cups to grams for the ingredients bakers use most', 'A print view for the counter'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'Bake by weight and the second batch tastes like the first.'
  },
  {
    slug: 'the-money-jar', name: 'The Money Jar', cat: 'spreadsheets', status: 'ready', price: 14, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-money-jar&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-money-jar&dot_cur=ars' }, color: 'sage',
    tag: 'What came in, what went out, what’s yours.',
    blurb: 'A plain income and expense book for a home bakery. Sales in, receipts out, miles driven. At the end of the month you see what the business kept, and at the end of the year you hand over one tidy page.',
    inside: ['Sales and expenses in one running list', 'Monthly totals by category', 'A mileage log', 'A year-end summary page. It is a record, not tax advice'],
    format: 'Excel workbook (.xlsx). English and Spanish versions included. Instant download.',
    dot: 'Your hourly rate pays the baker. Profit pays the bakery.'
  },
  {
    slug: 'ponle-precio-kit', name: 'Ponle Precio: el kit', cat: 'spreadsheets', status: 'ready', price: 27, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=ponle-precio-kit&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=ponle-precio-kit&dot_cur=ars' }, color: 'cherry',
    tag: 'The Bake Price Fix, completo y en español.',
    blurb: 'Todo el kit en español: la planilla de precios, la guía, los mensajes para avisar el aumento y las doce respuestas para clientes difíciles.',
    inside: ['La planilla completa con diez hojas de recetas', 'La guía con las seis reglas de Dot', 'Los mensajes para subir los precios', 'Las doce respuestas para clientes difíciles'],
    format: 'Excel + PDF. También abre en Google Sheets.',
    dot: 'La harina es barata. Tú no.'
  },

  /* ---------- Recipe books ---------- */
  {
    slug: 'dots-dozen', name: 'Dot’s Dozen', cat: 'recipes', status: 'ready', price: 15, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=dots-dozen&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=dots-dozen&dot_cur=ars' }, color: 'cherry', featured: true,
    tag: 'Twelve bakes that sell, each with its cost page.',
    blurb: 'Twelve recipes chosen because they sell, hold and box well. Every one comes with the page most cookbooks skip: what a batch costs, how long it takes with the dishes, and a price to start from.',
    inside: ['Twelve recipes in cups and grams', 'A cost-and-time page for every recipe', 'Shelf life, boxing and labeling notes', 'How many your oven can turn out in an afternoon'],
    format: 'PDF to print at home, in English (Letter) and Spanish (A4). Dot is an AI character with no oven: the recipes follow classic bakery ratios checked by arithmetic, and nobody has test-baked them. Bake a test batch before you sell.',
    dot: 'A recipe that sells is one you can make forty times without hating it.'
  },
  {
    slug: 'the-market-table-cookbook', name: 'The Market Table Cookbook', cat: 'recipes', status: 'ready', price: 15, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-market-table-cookbook&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-market-table-cookbook&dot_cur=ars' }, color: 'sage',
    tag: 'Bakes that travel, sit out and sell by the piece.',
    blurb: 'Hand pies, bars, loaves, muffins and cookies that survive a car ride and four hours on a table. With batch sizes for a market morning and a price-per-piece guide.',
    inside: ['Recipes sized for a market table', 'What holds in heat and what doesn’t', 'Packaging by the piece and by the half dozen', 'A sample table layout and price card'],
    format: 'PDF to print at home, in English (Letter) and Spanish (A4). Dot is an AI character with no oven: the recipes follow classic bakery ratios checked by arithmetic, and nobody has test-baked them. Bake a test batch before you sell.',
    dot: 'Bake what still looks good at noon.'
  },
  {
    slug: 'the-cookie-tin', name: 'The Cookie Tin', cat: 'recipes', status: 'ready', price: 12, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-cookie-tin&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-cookie-tin&dot_cur=ars' }, color: 'berry',
    tag: 'Holiday cookie boxes, with the box math done.',
    blurb: 'A set of cookies built to share a box: different shapes, one oven temperature, doughs that freeze. Plus the arithmetic for a dozen-box, a two-dozen box and a party tray.',
    inside: ['Cookie recipes that bake at the same temperature', 'A make-ahead and freezing schedule', 'Box layouts for three sizes', 'What each box costs and what to charge'],
    format: 'PDF to print at home, in English (Letter) and Spanish (A4). Dot is an AI character with no oven: the recipes follow classic bakery ratios checked by arithmetic, and nobody has test-baked them. Bake a test batch before you sell.',
    dot: 'Decorating time is where cookie money goes to die. Count it.'
  },
  {
    slug: 'sunday-loaves', name: 'Sunday Loaves', cat: 'recipes', status: 'ready', price: 12, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=sunday-loaves&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=sunday-loaves&dot_cur=ars' }, color: 'cocoa',
    tag: 'Breads and rolls for a weekly bread list.',
    blurb: 'Sandwich loaves, dinner rolls, cinnamon rolls and a no-fuss country loaf, written for a home oven and a standing weekly order.',
    inside: ['Yeast breads and rolls, in grams and cups', 'A bake-day timeline that starts the night before', 'How to run a weekly bread list with pickup', 'Cost and price per loaf'],
    format: 'PDF to print at home, in English (Letter) and Spanish (A4). Dot is an AI character with no oven: the recipes follow classic bakery ratios checked by arithmetic, and nobody has test-baked them. Bake a test batch before you sell.',
    dot: 'A standing bread order is the closest thing a baker gets to a salary.'
  },
  {
    slug: 'the-frosting-notebook', name: 'The Frosting Notebook', cat: 'recipes', status: 'ready', price: 9, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-frosting-notebook&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-frosting-notebook&dot_cur=ars' }, color: 'sky',
    tag: 'How much frosting, for which cake, at what cost.',
    blurb: 'Buttercreams, cream cheese frosting, ganache and glaze, with the chart every cake baker ends up drawing by hand: how much you need for each size, filled and covered.',
    inside: ['Frostings and fillings by weight', 'An amounts chart for rounds, sheets and cupcakes', 'What holds on a warm porch', 'Cost per cup, so it goes on the sheet'],
    format: 'PDF to print at home, in English (Letter) and Spanish (A4). Dot is an AI character with no oven: the recipes follow classic bakery ratios checked by arithmetic, and nobody has test-baked them. Bake a test batch before you sell.',
    dot: 'The frosting went on the cake. So the frosting goes on the bill.'
  },
  {
    slug: 'small-and-sweet', name: 'Small & Sweet', cat: 'recipes', status: 'ready', price: 12, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=small-and-sweet&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=small-and-sweet&dot_cur=ars' }, color: 'plum',
    tag: 'Cupcakes, muffins and minis, by the dozen.',
    blurb: 'A short book of small bakes for bakers who sell by the dozen: base batters, flavor swaps and toppings, with batch yields and a price per dozen to start from.',
    inside: ['Base batters with flavor variations', 'Yields for standard and mini pans', 'Toppings that survive a box lid', 'Cost and price per dozen'],
    format: 'PDF to print at home, in English (Letter) and Spanish (A4). Dot is an AI character with no oven: the recipes follow classic bakery ratios checked by arithmetic, and nobody has test-baked them. Bake a test batch before you sell.',
    dot: 'Put the batch size on the sheet and it gives you the price for one.'
  },

  /* ---------- Printables ---------- */
  {
    slug: 'the-kitchen-binder', name: 'The Kitchen Binder', cat: 'printables', status: 'ready', price: 7, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-kitchen-binder&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-kitchen-binder&dot_cur=ars' }, color: 'sky', featured: true,
    tag: 'The paperwork side of a home kitchen, kept simple.',
    blurb: 'The boring pages, done: a label check, an allergen chart for your whole menu, a fridge and cleaning log and a batch record. Print what you need and put it in a binder.',
    inside: ['Label checklist to hold against your state’s rules', 'Allergen chart for the nine major allergens', 'Fridge and cleaning log', 'Batch record: what went to whom', 'Good habits, not legal advice. Your state’s rules come first'],
    format: 'PDF, US Letter.',
    dot: 'If a customer ever calls with a problem, the batch page tells you who else got some.'
  },
  {
    slug: 'the-order-form-pack', name: 'The Order Form Pack', cat: 'printables', status: 'ready', price: 7, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-order-form-pack&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-order-form-pack&dot_cur=ars' }, color: 'cherry',
    tag: 'Order form, policies and pickup cards.',
    blurb: 'The pages that end the back-and-forth. An order form that asks everything once, a one-page policy sheet for deposits, changes and cancellations, and a card to tuck in the box.',
    inside: ['Custom order form', 'A fill-in policy page: deposit, changes, cancellation, pickup', 'Care and storage cards', 'A “how to order” sign for your table or page'],
    format: 'PDF, US Letter. Editable text version included.',
    dot: '“As agreed” only works if you said it at the start.'
  },
  {
    slug: 'labels-and-tags', name: 'Labels & Tags', cat: 'printables', status: 'ready', price: 9, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=labels-and-tags&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=labels-and-tags&dot_cur=ars' }, color: 'sage',
    tag: 'Ingredient labels and price tags that fit the box.',
    blurb: 'Label and tag layouts for common sticker sheets, with room for ingredients, allergens, weight and your state’s home kitchen statement if it asks for one.',
    inside: ['Ingredient label layouts in three sizes', 'Price tags and table tents', 'Thank-you and reorder tags', 'Check your state’s label rules before you print'],
    format: 'PDF + editable template.',
    dot: 'The customer takes the box home. So you sold a box. Dress it.'
  },
  {
    slug: 'dots-six-rules', name: 'Dot’s Six Rules', cat: 'printables', status: 'free', file: '/free/dots-six-rules.pdf', fileEs: '/free/las-seis-reglas-de-dot.pdf', price: 0, color: 'cocoa',
    tag: 'One page to tape inside a cupboard door. Free.',
    blurb: 'The Pinch Rule, the Box Rule, the Clock Rule, the Lights Rule, the Bakery Rule and the Mirror Rule, on one page.',
    inside: ['One page, US Letter', 'Six rules, one line each'],
    format: 'PDF, US Letter.',
    dot: 'Print it. Tape it where you pack orders.'
  },
  {
    slug: 'the-menu-maker', name: 'The Menu Maker', cat: 'printables', status: 'ready', price: 9, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-menu-maker&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-menu-maker&dot_cur=ars' }, color: 'berry',
    tag: 'A price list you’re not shy about posting.',
    blurb: 'Menu and price list layouts for a page, a phone screen and a market sign. Type your bakes and your new prices once.',
    inside: ['One-page menu for printing', 'A tall version for stories and messages', 'A market table sign', 'A “prices from this date” line for raise day'],
    format: 'Editable template + PDF.',
    dot: 'Say the number. Then stop talking.'
  },

  /* ---------- Bundles ---------- */
  {
    slug: 'the-whole-kitchen', name: 'The Whole Kitchen', cat: 'bundles', status: 'ready', price: 69, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-whole-kitchen&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-whole-kitchen&dot_cur=ars' }, color: 'cherry',
    tag: 'Every spreadsheet, book and printable.',
    blurb: 'Everything in the shop in one download, and each new thing as it comes out of the oven.',
    inside: ['All the spreadsheets', 'All the recipe books', 'All the printables', 'New releases added to your download'],
    format: 'One zip in English and one in Spanish: Excel workbooks, PDFs and editable Word and PowerPoint templates. Instant download.',
    dot: 'Use what you need. Nobody is checking.'
  },
  {
    slug: 'the-market-starter', name: 'The Market Starter', cat: 'bundles', status: 'ready', price: 39, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-market-starter&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-market-starter&dot_cur=ars' }, color: 'sage',
    tag: 'For your first season behind a table.',
    blurb: 'What a new market baker needs: fair prices, a plan for how much to bake, recipes that hold up outdoors and labels for the lot.',
    inside: ['The Bake Price Fix', 'The Market Day Planner', 'The Market Table Cookbook', 'Labels & Tags'],
    format: 'One zip in English and one in Spanish: Excel workbooks, PDFs and editable Word and PowerPoint templates. Instant download.',
    dot: 'Count dollars, not customers.'
  },
  {
    slug: 'the-custom-order-set', name: 'The Custom Order Set', cat: 'bundles', status: 'ready', price: 35, buy: { en: 'https://tienda.bakewithdot.com/?dot_buy=the-custom-order-set&dot_cur=usd', es: 'https://tienda.bakewithdot.com/?dot_buy=the-custom-order-set&dot_cur=ars' }, color: 'berry',
    tag: 'For bakers who live on custom cakes.',
    blurb: 'Quote it, book it, and keep the changes from eating your evening.',
    inside: ['The Custom Cake Quoter', 'The Order Book', 'The Order Form Pack', 'The Frosting Notebook'],
    format: 'One zip in English and one in Spanish: Excel workbooks, PDFs and editable Word and PowerPoint templates. Instant download.',
    dot: 'Every change has a price and a deadline. Watch how fast the ideas stop.'
  }
];
