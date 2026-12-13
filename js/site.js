/* Bake with Dot: shop rendering and the notify form.
   Reads the catalogue from products.js, Spanish texts from products.es.js and the language from i18n.js. */
(function () {
  'use strict';
  var PRODUCTS = window.DOT_PRODUCTS || [];
  var CATS = window.DOT_CATS || [];
  var ES = window.DOT_PRODUCTS_ES || {};
  var SHOP = window.DOT_SHOP || { arsPerUsd: 1650 };
  var LANG = window.DOT_LANG === 'es' ? 'es' : 'en';
  var T = window.DOT_T || function (key, en) { return en; };
  var COLORS = { cherry: '#b5382e', cocoa: '#4a3728', sage: '#6f8560', berry: '#8a3d55', sky: '#5b7c8d', plum: '#6b4a6e' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* A product or category field in the visitor's language, falling back to English. */
  function L(o, field) {
    var es = LANG === 'es' ? (o.slug ? ES[o.slug] : o.es) : null;
    return es && es[field] != null ? es[field] : o[field];
  }
  function cat(p) { return CATS.find(function (c) { return c.id === p.cat; }) || { label: '', kind: '', cover: 'book' }; }
  function isFree(p) { return !p.price; }
  function buyUrl(p) { return (p.buy && p.buy[LANG]) || ''; }
  /* A free download can have its own file for Spanish visitors. */
  function freeFile(p) { return (LANG === 'es' && p.fileEs) || p.file; }
  function canBuy(p) { return p.status === 'ready' && !!buyUrl(p); }
  /* English: US dollars. Spanish: Argentine pesos at the shop's reference rate. */
  function priceLabel(p) {
    if (isFree(p)) return T('p.free', 'Free');
    if (LANG === 'es') return '<small>ARS</small>' + Math.round(p.price * SHOP.arsPerUsd).toLocaleString('es-AR');
    return '<small>USD</small>' + p.price;
  }
  function url(p) { return '/product.html?p=' + encodeURIComponent(p.slug); }

  function badge(p) {
    if (p.status === 'free') return '<span class="badge free">' + T('b.free', 'Free download') + '</span>';
    if (canBuy(p)) return '<span class="badge ready">' + T('b.available', 'Available') + '</span>';
    if (p.status === 'ready') return '<span class="badge">' + T('b.opening', 'Opening soon') + '</span>';
    return '<span class="badge">' + T('b.oven', 'In the oven') + '</span>';
  }
  function cover(p) {
    var c = cat(p);
    return '<div class="cover ' + c.cover + '" style="--c:' + (COLORS[p.color] || COLORS.cocoa) + '" aria-hidden="true">' +
      '<div class="c-kind">' + esc(L(c, 'kind')) + '</div>' +
      '<div class="c-title">' + esc(L(p, 'name')) + '</div>' +
      '<div class="c-foot"><i></i>Bake with Dot</div></div>';
  }
  function card(p) {
    return '<a class="card" href="' + url(p) + '">' + cover(p) +
      '<h3>' + esc(L(p, 'name')) + '</h3><p>' + esc(L(p, 'tag')) + '</p>' +
      '<div class="meta"><span class="price">' + priceLabel(p) + '</span>' + badge(p) + '</div></a>';
  }
  function joinForm(p) {
    var n = esc(T('form.name', 'Your first name')), e = esc(T('form.email', 'Your email'));
    return '<form class="join" novalidate>' +
      '<input type="text" name="name" placeholder="' + n + '" maxlength="60" autocomplete="given-name" aria-label="' + n + '">' +
      '<input type="email" name="email" placeholder="' + e + '" required maxlength="120" autocomplete="email" aria-label="' + e + '">' +
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<input type="hidden" name="interest" value="' + esc(p.slug) + '">' +
      '<button class="btn" type="submit">' + T('form.btn', 'Tell me when it’s ready') + '</button></form>' +
      '<p class="status" role="status"></p>';
  }

  /* Notify / waitlist forms (any form.join on the page). */
  document.addEventListener('submit', async function (e) {
    var f = e.target;
    if (!f.matches || !f.matches('form.join')) return;
    e.preventDefault();
    var st = f.nextElementSibling && f.nextElementSibling.classList.contains('status') ? f.nextElementSibling : null;
    var b = f.querySelector('button[type=submit]');
    var say = function (cls, msg) { if (st) { st.className = 'status ' + cls; st.textContent = msg; } };
    say('', '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { say('bad', T('form.bademail', 'That email doesn’t look right.')); return; }
    b.disabled = true;
    try {
      var data = new FormData(f);
      data.set('lang', LANG);
      var r = await fetch('/subscribe.php', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      var d = await r.json().catch(function () { return {}; });
      if (r.ok && d.ok) { f.reset(); say('ok', T('form.ok', 'You’re on the list. Dot will write when it’s ready.')); }
      else say('bad', LANG === 'es' ? T('form.error', '') : (d.error || 'Something went wrong. Please try again.'));
    } catch (err) { say('bad', T('form.error', 'Something went wrong. Please try again.')); }
    b.disabled = false;
  });

  /* Home: a few featured products. */
  var featured = document.getElementById('featured');
  if (featured) {
    var picks = PRODUCTS.filter(function (p) { return p.featured; });
    /* In Spanish the free sample to show is the Spanish one. */
    if (LANG === 'es') picks = picks.map(function (p) {
      var swap = { 'price-this-bake': 'ponle-precio', 'the-bake-price-fix': 'ponle-precio-kit' }[p.slug];
      return (swap && PRODUCTS.find(function (x) { return x.slug === swap; })) || p;
    });
    featured.innerHTML = picks.slice(0, 4).map(card).join('');
  }

  /* Home: once the kit can be bought, its section sells it instead of taking emails. */
  var kitAction = document.getElementById('kit-action');
  /* Spanish visitors are offered the Spanish kit. */
  var kit = PRODUCTS.find(function (x) { return x.slug === (LANG === 'es' ? 'ponle-precio-kit' : 'the-bake-price-fix'); });
  if (kitAction && kit && canBuy(kit)) {
    var kicker = document.getElementById('kit-kicker');
    if (kicker) kicker.textContent = T('b.available', 'Available');
    kitAction.innerHTML = '<div class="buy"><span class="price">' + priceLabel(kit) + '</span><a class="btn" href="' + esc(buyUrl(kit)) + '" rel="noopener">' + T('p.buy', 'Buy now') + '</a></div>' +
      '<p class="note">' + T('p.buy.note', 'Instant download. You pay in US dollars with PayPal. <a href="/terms.html">Terms and refunds</a>.') + ' · <a href="' + url(kit) + '">' + T('kit.all', 'Everything in the kit') + '</a></p>';
  }

  /* Shop: grid with category filters. The filter lives in the URL hash so it can be linked. */
  var grid = document.getElementById('shop-grid');
  if (grid) {
    var chips = document.getElementById('shop-chips');
    var filters = [{ id: 'all', label: T('shop.all', 'Everything'), test: function () { return true; } }]
      .concat(CATS.map(function (c) { return { id: c.id, label: L(c, 'label'), test: function (p) { return p.cat === c.id; } }; }))
      .concat([{ id: 'free', label: T('shop.free', 'Free'), test: function (p) { return p.status === 'free'; } }]);
    var draw = function () {
      var id = location.hash.slice(1);
      var f = filters.find(function (x) { return x.id === id; }) || filters[0];
      chips.innerHTML = filters.map(function (x) {
        return '<button class="chip" type="button" data-f="' + x.id + '" aria-pressed="' + (x === f) + '">' + esc(x.label) +
          '<span>' + PRODUCTS.filter(x.test).length + '</span></button>';
      }).join('');
      grid.innerHTML = PRODUCTS.filter(f.test).map(card).join('');
    };
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname + location.search : '#' + b.dataset.f);
      draw();
      var again = chips.querySelector('[data-f="' + b.dataset.f + '"]');
      if (again) again.focus();
    });
    window.addEventListener('hashchange', draw);
    draw();
  }

  /* Product page: /product.html?p=slug */
  var box = document.getElementById('product');
  if (box) {
    var slug = new URLSearchParams(location.search).get('p');
    var p = PRODUCTS.find(function (x) { return x.slug === slug; });
    if (!p) {
      box.innerHTML = '<div class="wrap prose">' + T('p.notfound', '<h1>That one isn’t on the shelf.</h1><p>It may have been renamed. <a href="/shop.html">See everything in the shop</a>.</p>') + '</div>';
      return;
    }
    var c = cat(p);
    document.title = L(p, 'name') + ' · Bake with Dot';
    var md = document.querySelector('meta[name=description]');
    if (md) md.setAttribute('content', L(p, 'tag') + ' ' + L(p, 'blurb'));
    var canon = document.createElement('link');
    canon.rel = 'canonical';
    canon.href = 'https://bakewithdot.com' + url(p);
    document.head.appendChild(canon);

    var action;
    if (p.status === 'free') {
      action = '<div class="buy"><span class="price">' + T('p.free', 'Free') + '</span><a class="btn" href="' + esc(freeFile(p)) + '" download>' + T('p.download', 'Download') + '</a></div>' +
        '<p class="note">' + (/\.pdf$/.test(freeFile(p)) ? T('p.free.pdf', 'No sign-up. One page, ready to print.') : T('p.free.note', 'No sign-up. The file opens in Excel and Google Sheets.')) + '</p>';
    } else if (canBuy(p)) {
      action = '<div class="buy"><span class="price">' + priceLabel(p) + '</span><a class="btn" href="' + esc(buyUrl(p)) + '" rel="noopener">' + T('p.buy', 'Buy now') + '</a></div>' +
        '<p class="note">' + T('p.buy.note', 'Instant download. You pay in US dollars with PayPal. <a href="/terms.html">Terms and refunds</a>.') + '</p>';
    } else {
      var ready = p.status === 'ready';
      action = '<div class="buy"><span class="price">' + priceLabel(p) + '</span>' + badge(p) + '</div>' +
        '<div class="buybox"><h2>' + (ready ? T('p.ready.h', 'Finished and about to open.') : T('p.soon.h', 'Still in the oven.')) + '</h2>' +
        '<p>' + (ready ? T('p.ready.p', 'Leave your email and you’ll get one message the day it goes on sale, with a launch discount.')
                       : T('p.soon.p', 'Leave your email and you’ll get one message when this is ready. The price shown is the planned one.')) + '</p>' +
        joinForm(p) + '</div>' +
        '<p class="note">' + T('p.spam', 'No spam, unsubscribe anytime. <a href="/privacy.html">Privacy</a>.') + '</p>';
    }
    var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.slug !== p.slug; }).slice(0, 4);
    box.innerHTML =
      '<div class="wrap"><p class="crumbs"><a href="/shop.html">' + T('nav.shop', 'Shop') + '</a> › <a href="/shop.html#' + c.id + '">' + esc(L(c, 'label')) + '</a></p>' +
      '<div class="product">' + cover(p) + '<div>' +
        '<div class="kicker">' + esc(L(c, 'kind')) + '</div><h1>' + esc(L(p, 'name')) + '</h1>' +
        '<p class="lede">' + esc(L(p, 'blurb')) + '</p>' + action +
        '<div class="inside"><h2>' + T('p.inside', 'What’s inside') + '</h2><ul>' + L(p, 'inside').map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>' +
        '<p class="specs"><b>' + T('p.format', 'Format:') + '</b> ' + esc(L(p, 'format')) + '</p>' +
        (p.dot ? '<blockquote class="dotsays">“' + esc(L(p, 'dot')) + '”<cite>' + T('p.cite', 'Dot · AI character') + '</cite></blockquote>' : '') +
      '</div></div></div>' +
      (related.length ? '<section class="band"><div class="wrap"><h2>' + esc(T('p.more', 'More {cat}', { cat: L(c, 'label').toLowerCase() })) + '</h2><p class="sub">' + T('p.more.sub', 'From the same shelf.') + '</p><div class="grid">' + related.map(card).join('') + '</div></div></section>' : '');
  }
})();
