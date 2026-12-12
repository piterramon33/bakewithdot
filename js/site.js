/* Bake with Dot: shop rendering and the notify form. Reads the catalogue from products.js. */
(function () {
  'use strict';
  var PRODUCTS = window.DOT_PRODUCTS || [];
  var CATS = window.DOT_CATS || [];
  var COLORS = { cherry: '#b5382e', cocoa: '#4a3728', sage: '#6f8560', berry: '#8a3d55', sky: '#5b7c8d', plum: '#6b4a6e' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function cat(p) { return CATS.find(function (c) { return c.id === p.cat; }) || { label: '', kind: '', cover: 'book' }; }
  function isFree(p) { return !p.price; }
  function canBuy(p) { return p.status === 'ready' && !!p.buyUrl; }
  function priceLabel(p) { return isFree(p) ? 'Free' : '$' + p.price; }
  function url(p) { return '/product.html?p=' + encodeURIComponent(p.slug); }

  function badge(p) {
    if (p.status === 'free') return '<span class="badge free">Free download</span>';
    if (canBuy(p)) return '<span class="badge ready">Available</span>';
    if (p.status === 'ready') return '<span class="badge">Opening soon</span>';
    return '<span class="badge">In the oven</span>';
  }
  function cover(p) {
    var c = cat(p);
    return '<div class="cover ' + c.cover + '" style="--c:' + (COLORS[p.color] || COLORS.cocoa) + '" aria-hidden="true">' +
      '<div class="c-kind">' + esc(c.kind) + '</div>' +
      '<div class="c-title">' + esc(p.name) + '</div>' +
      '<div class="c-foot"><i></i>Bake with Dot</div></div>';
  }
  function card(p) {
    return '<a class="card" href="' + url(p) + '">' + cover(p) +
      '<h3>' + esc(p.name) + '</h3><p>' + esc(p.tag) + '</p>' +
      '<div class="meta"><span class="price">' + priceLabel(p) + '</span>' + badge(p) + '</div></a>';
  }
  function joinForm(p) {
    return '<form class="join" novalidate>' +
      '<input type="text" name="name" placeholder="Your first name" maxlength="60" autocomplete="given-name" aria-label="Your first name">' +
      '<input type="email" name="email" placeholder="Your email" required maxlength="120" autocomplete="email" aria-label="Your email">' +
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<input type="hidden" name="interest" value="' + esc(p.slug) + '">' +
      '<button class="btn" type="submit">Tell me when it’s ready</button></form>' +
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
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { say('bad', 'That email doesn’t look right.'); return; }
    b.disabled = true;
    try {
      var r = await fetch('/subscribe.php', { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      var d = await r.json().catch(function () { return {}; });
      if (r.ok && d.ok) { f.reset(); say('ok', 'You’re on the list. Dot will write when it’s ready.'); }
      else say('bad', d.error || 'Something went wrong. Please try again.');
    } catch (err) { say('bad', 'Something went wrong. Please try again.'); }
    b.disabled = false;
  });

  /* Home: a few featured products. */
  var featured = document.getElementById('featured');
  if (featured) featured.innerHTML = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 4).map(card).join('');

  /* Shop: grid with category filters. The filter lives in the URL hash so it can be linked. */
  var grid = document.getElementById('shop-grid');
  if (grid) {
    var chips = document.getElementById('shop-chips');
    var filters = [{ id: 'all', label: 'Everything', test: function () { return true; } }]
      .concat(CATS.map(function (c) { return { id: c.id, label: c.label, test: function (p) { return p.cat === c.id; } }; }))
      .concat([{ id: 'free', label: 'Free', test: function (p) { return p.status === 'free'; } }]);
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
      history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname : '#' + b.dataset.f);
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
      box.innerHTML = '<div class="wrap prose"><h1>That one isn’t on the shelf.</h1><p>It may have been renamed. <a href="/shop.html">See everything in the shop</a>.</p></div>';
      return;
    }
    var c = cat(p);
    document.title = p.name + ' · Bake with Dot';
    var md = document.querySelector('meta[name=description]');
    if (md) md.setAttribute('content', p.tag + ' ' + p.blurb);
    var canon = document.createElement('link');
    canon.rel = 'canonical';
    canon.href = 'https://bakewithdot.com' + url(p);
    document.head.appendChild(canon);

    var action;
    if (p.status === 'free') {
      action = '<div class="buy"><span class="price">Free</span><a class="btn" href="' + esc(p.file) + '" download>Download</a></div>' +
        '<p class="note">No sign-up. The file opens in Excel and Google Sheets.</p>';
    } else if (canBuy(p)) {
      action = '<div class="buy"><span class="price">' + priceLabel(p) + '</span><a class="btn" href="' + esc(p.buyUrl) + '" rel="noopener">Buy now</a></div>' +
        '<p class="note">Instant download. Checkout is handled by our payment partner. <a href="/terms.html">Terms and refunds</a>.</p>';
    } else {
      var ready = p.status === 'ready';
      action = '<div class="buy"><span class="price">' + priceLabel(p) + '</span>' + badge(p) + '</div>' +
        '<div class="buybox"><h2>' + (ready ? 'Finished and about to open.' : 'Still in the oven.') + '</h2>' +
        '<p>' + (ready ? 'Leave your email and you’ll get one message the day it goes on sale, with a launch discount.'
                       : 'Leave your email and you’ll get one message when this is ready. The price shown is the planned one.') + '</p>' +
        joinForm(p) + '</div>' +
        '<p class="note">No spam, unsubscribe anytime. <a href="/privacy.html">Privacy</a>.</p>';
    }
    var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.slug !== p.slug; }).slice(0, 4);
    box.innerHTML =
      '<div class="wrap"><p class="crumbs"><a href="/shop.html">Shop</a> › <a href="/shop.html#' + c.id + '">' + esc(c.label) + '</a></p>' +
      '<div class="product">' + cover(p) + '<div>' +
        '<div class="kicker">' + esc(c.kind) + '</div><h1>' + esc(p.name) + '</h1>' +
        '<p class="lede">' + esc(p.blurb) + '</p>' + action +
        '<div class="inside"><h2>What’s inside</h2><ul>' + p.inside.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div>' +
        '<p class="specs"><b>Format:</b> ' + esc(p.format) + '</p>' +
        (p.dot ? '<blockquote class="dotsays">“' + esc(p.dot) + '”<cite>Dot · AI character</cite></blockquote>' : '') +
      '</div></div></div>' +
      (related.length ? '<section class="band"><div class="wrap"><h2>More ' + esc(c.label.toLowerCase()) + '</h2><p class="sub">From the same shelf.</p><div class="grid">' + related.map(card).join('') + '</div></div></section>' : '');
  }
})();
