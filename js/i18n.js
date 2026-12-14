/* Bake with Dot: language switch (English / Spanish).
   English is the text written in the HTML. Spanish lives here, keyed by the data-i18n
   attribute of each element. Load this file before products and site.js.

   The language comes from ?lang=es|en, then the visitor's last choice, then the browser. */
(function () {
  'use strict';
  var ES = {
    /* Shared */
    'nav.shop': 'Tienda', 'nav.calc': 'Calculadora gratis', 'nav.kit': 'El kit', 'nav.about': 'Sobre Dot',
    'foot.links': '© 2026 Bake with Dot · <a href="/shop.html">Tienda</a> · <a href="/terms.html">Términos y reembolsos</a> · <a href="/privacy.html">Privacidad</a>',
    'foot.note': 'Dot es un personaje de IA. Las cuentas son reales. Son herramientas para poner precios y organizarte, no asesoramiento impositivo ni legal: las reglas de venta de comida casera de tu zona te toca revisarlas a ti.',
    'form.name': 'Tu nombre', 'form.email': 'Tu email', 'form.btn': 'Avísame cuando esté listo',
    'form.ok': 'Ya estás en la lista. Dot te escribe cuando esté listo.',
    'form.bademail': 'Ese email no parece estar bien.',
    'form.error': 'Algo salió mal. Prueba de nuevo.',

    /* Home */
    'home.title': 'Bake with Dot · Ponle precio a lo que horneas y deja de hornear gratis',
    'home.desc': 'Una calculadora gratis para quienes hornean en casa: descubre cuánto ganas de verdad por hora y cuánto deberían costar tus tortas, galletas y panes. De Dot y The Bake Price Fix.',
    'hero.kicker': 'Para quienes hornean en casa',
    'hero.h1': 'No te cansa hornear. Te cansa <em>hornear gratis</em>.',
    'hero.lede': 'La mantequilla subió. Tus precios no. Descubre en dos minutos cuánto te paga de verdad cada pedido por hora, y cuánto debería costar.',
    'hero.btn1': 'Ponle precio a mi pedido, gratis', 'hero.btn2': 'Ver la tienda de Dot',
    'hero.note': 'Sin registro. Funciona en el celular.',
    'hero.quote': '“Horneé cuarenta años antes de hacer la cuenta. Resulta que les estaba pagando a mis clientas para que se comieran mis tortas.”',
    'hero.cite': 'Dot, 71 años · personaje de IA',
    'hero.alt': 'Dot, un personaje de IA, sonriendo en su cocina',
    'calc.h2': 'Ponle precio a este pedido',
    'calc.sub': 'Elige un pedido que hagas seguido. Sé honesta con los minutos: mezclar, hornear, decorar, empacar y lavar los platos.',
    'calc.ing': 'Ingredientes de este pedido', 'calc.ing.s': 'Harina, mantequilla, huevos, azúcar, cobertura… lo que usa este pedido.',
    'calc.pack': 'Empaque', 'calc.pack.s': 'Caja, base, etiquetas, velas, bolsas.',
    'calc.min': 'Tus minutos', 'calc.wage': 'Tu valor por hora',
    'calc.util': 'Horno, luz, agua', 'calc.profit': 'Ganancia encima', 'calc.profit.s': 'Para la batidora que se rompe.',
    'calc.now': 'Lo que cobras hoy (opcional)',
    'calc.r.lbl': 'Precio justo de este pedido', 'calc.r.mat': 'Ingredientes + empaque', 'calc.r.util': 'Horno, luz, agua',
    'calc.r.time': 'Tu tiempo', 'calc.r.profit': 'Ganancia',
    'calc.sample': '¿Lo prefieres en planilla? <a href="/product.html?p=ponle-precio">Descarga la muestra gratis</a> (Excel o Google Sheets) · <a href="/product.html?p=price-this-bake">in English</a>.',
    'calc.note': 'Dot es un personaje de IA. Las cuentas son reales. Esto es una herramienta de precios, no asesoramiento impositivo ni legal: las reglas de venta de comida casera de tu zona te toca revisarlas a ti.',
    'calc.m.loss': 'A <b>{now}</b>, este pedido ni siquiera cubre tus ingredientes. Estás <b>pagando</b> por hornearlo.',
    'calc.m.low': 'A <b>{now}</b>, te estás pagando <b>{hour} por hora</b>. Dejas <b>{gap}</b> sin cobrar cada vez que lo haces.',
    'calc.m.ok': 'A <b>{now}</b> ganas <b>{hour} por hora</b>. Tu precio te cubre. Revisa que los minutos sean honestos y déjalo así.',
    'shop.kicker': 'La tienda de Dot',
    'home.shop.h2': 'Planillas, recetarios y el papeleo aburrido',
    'home.shop.sub': 'Herramientas para quienes venden lo que hornean. Tres son gratis. Todo lo demás es descarga inmediata.',
    'home.shop.all': 'Ver toda la tienda',
    'kit.kicker': 'Terminado · abre pronto',
    'kit.sub': 'La calculadora te muestra un pedido. El kit arregla todos los precios de tu lista y te da las palabras para subirlos sin perder a tus clientas de siempre. Todo en español.',
    'kit.h2': 'Ponle Precio: el kit',
    'kit.1.h': 'La planilla de precios', 'kit.1.p': 'Excel o Google Sheets. Cargas tu despensa una vez y cada receta se pone precio sola: tu hora, tu luz, tu ganancia.',
    'kit.2.h': 'Los mensajes del aumento', 'kit.2.p': 'Cinco mensajes para avisar que los precios suben, con amabilidad y sin pedir perdón.',
    'kit.3.h': 'El archivo “No, cariño”', 'kit.3.p': 'Doce respuestas para señas, pedidos urgentes, “¿me lo dejas más barato?”, descuentos de familia y mensajes a las diez de la noche.',
    'kit.4.h': 'La carpeta de la cocina', 'kit.4.p': 'Control de etiquetas, tabla de alérgenos, registro de heladera y limpieza, registro de tandas. Lo aburrido, ya hecho.',
    'kit.note': 'Un solo email cuando abra el kit, con descuento de lanzamiento. Sin spam; te das de baja cuando quieras. <a href="/privacy.html">Privacidad</a>. · <a href="/product.html?p=the-bake-price-fix">Todo lo que trae el kit</a>',
    'letter.alt': 'Dot, un personaje de IA, en su sillón mostrando una ficha de su caja de recetas',
    'letter.h2': 'Una nota de Dot',
    'letter.p1': 'Cariño, conozco la sensación. Hornear te encanta. Lo que odias son las noches de domingo: la mesada cubierta de harina, el pedido que aceptaste porque es clienta de siempre, la plata que no alcanzó ni para la mantequilla.',
    'letter.p2': 'No eres lenta y no eres mala para los negocios. Nadie te enseñó a poner tu propia hora en el precio. Así que hagámoslo juntas, de a un pedido.',
    'letter.note': 'Dot es un personaje de IA creado para compartir cuentas reales de precios con quienes hornean en casa. El kit lo armó un desarrollador de planillas que fue responsable de calidad en una planta de alimentos.',

    /* Shop */
    'shop.title': 'La tienda de Dot · Planillas, recetarios e imprimibles para quienes hornean en casa',
    'shop.desc': 'Planillas de precios, recetarios con la página de costos incluida e imprimibles para quienes venden lo que hornean. De Dot, un personaje de IA con cuentas reales.',
    'shop.h1': 'Herramientas para <em>cobrar</em> lo que horneas.',
    'shop.lede': 'Planillas que hacen las cuentas, recetarios que traen la página de costos y el papeleo que nadie quiere armar. Empieza por las gratis.',
    'shop.alt': 'Dot, un personaje de IA, detrás de su puesto de feria con cajas blancas de pastelería',
    'shop.note': 'Todo lo que hay aquí es un archivo digital que descargas apenas pagas. Precios en pesos argentinos, calculados a 1 USD = 1650 ARS. Dot es un personaje de IA y no tiene horno: los recetarios siguen proporciones clásicas de pastelería, así que haz una tanda de prueba antes de vender.',
    'shop.all': 'Todo', 'shop.free': 'Gratis', 'shop.filter': 'Filtrar productos',

    /* Product page */
    'p.notfound': '<h1>Ese no está en la estantería.</h1><p>Puede que haya cambiado de nombre. <a href="/shop.html">Mira todo lo que hay en la tienda</a>.</p>',
    'p.free': 'Gratis', 'p.download': 'Descargar', 'p.free.note': 'Sin registro. El archivo abre en Excel y en Google Sheets.', 'p.free.pdf': 'Sin registro. Una página, lista para imprimir.',
    'p.buy': 'Comprar', 'kit.all': 'Todo lo que trae el kit', 'p.buy.note': 'Descarga inmediata. Pagas en pesos con Mercado Pago. El pago se hace en nuestra tienda, que está en inglés. <a href="/terms.html">Términos y reembolsos</a>.',
    'p.ready.h': 'Terminado y a punto de abrir.', 'p.ready.p': 'Deja tu email y recibes un solo mensaje el día que salga a la venta, con descuento de lanzamiento.',
    'p.soon.h': 'Todavía en el horno.', 'p.soon.p': 'Deja tu email y recibes un solo mensaje cuando esté listo. El precio que ves es el previsto.',
    'p.spam': 'Sin spam; te das de baja cuando quieras. <a href="/privacy.html">Privacidad</a>.',
    'p.inside': 'Qué trae', 'p.format': 'Formato:', 'p.cite': 'Dot · personaje de IA',
    'p.more': 'Más {cat}', 'p.more.sub': 'De la misma estantería.',
    'b.free': 'Descarga gratis', 'b.available': 'Disponible', 'b.opening': 'Abre pronto', 'b.oven': 'En el horno',

    /* Terms */
    'terms.title': 'Términos y reembolsos · Bake with Dot',
    'terms.body': '<h1>Términos y reembolsos</h1>' +
      '<p>En palabras simples, como le gustaría a Dot.</p>' +
      '<h2>Qué estás comprando</h2><p>Todo lo que hay en la tienda es un archivo digital: una planilla, un PDF o una plantilla. No se envía nada por correo. Después de pagar recibes el enlace de descarga por email.</p>' +
      '<h2>Quién puede usarlo</h2><p>Una compra es para una persona o un emprendimiento. Úsalo en tu negocio todo lo que quieras e imprime lo que necesites. Por favor no lo revendas, no compartas el archivo ni lo publiques en internet.</p>' +
      '<h2>Reembolsos</h2><p>Si un archivo no abre o no es lo que decía la página, escríbenos dentro de los 14 días de la compra y lo arreglamos o te devolvemos el dinero.</p>' +
      '<h2>Precios y pagos</h2><p>En español los precios están en pesos argentinos y se pagan con Mercado Pago. En inglés están en dólares estadounidenses y se pagan con PayPal. El pago se hace en tienda.bakewithdot.com.</p>' +
      '<h2>Qué son estas herramientas, y qué no</h2><p>Son herramientas para poner precios y organizarte. No son asesoramiento impositivo, legal ni de negocios para tu caso, y no prometen ingresos. Las reglas para vender comida hecha en casa, las etiquetas y los impuestos dependen de dónde vivas: consúltalo antes de vender.</p>' +
      '<h2>Sobre Dot</h2><p>Dot es un personaje de IA. No es una persona real y nunca tuvo una panadería real. Las planillas las armó un desarrollador de planillas que fue responsable de calidad en una planta de alimentos, y las cuentas son cuentas de verdad.</p>' +
      '<h2>Contacto</h2><p>Bake with Dot es de PMR-Studio, Mendoza, Argentina. Escribe a <a href="mailto:pedromramon03@gmail.com">pedromramon03@gmail.com</a>.</p>' +
      '<p><a href="/shop.html">← Volver a la tienda</a></p>',

    /* Privacy */
    'privacy.title': 'Privacidad · Bake with Dot',
    'privacy.body': '<h1>Privacidad</h1>' +
      '<p>La calculadora de este sitio funciona en tu navegador. Los números que escribes no se envían a ningún lado.</p>' +
      '<p>Si pides que te avisemos de un producto, guardamos tu email, tu nombre, tu idioma y de qué producto se trata, para avisarte cuando abra y, de vez en cuando, compartir consejos de precios. No vendemos ni compartimos tu email. Cada email trae un enlace para darte de baja, o puedes escribirnos y borramos tus datos.</p>' +
      '<p>Las descargas gratis no piden registro. Las compras se hacen en tienda.bakewithdot.com y las cobra Mercado Pago o PayPal: nunca vemos ni guardamos los datos de tu tarjeta. La tienda guarda tu nombre, tu email y el detalle del pedido para entregarte los archivos y atender reembolsos, y usa cookies necesarias para el carrito.</p>' +
      '<p>El sitio recuerda en tu navegador el idioma que elegiste. No usa cookies de publicidad.</p>' +
      '<p>Dot es un personaje de IA. Bake with Dot es de PMR-Studio, Mendoza, Argentina. Contacto: <a href="mailto:pedromramon03@gmail.com">pedromramon03@gmail.com</a>.</p>' +
      '<p><a href="/">← Volver a Bake with Dot</a> · <a href="/terms.html">Términos y reembolsos</a></p>'
  };

  /* Which language? */
  var lang = 'en';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var saved = localStorage.getItem('dot_lang');
    if (q === 'es' || q === 'en') { lang = q; localStorage.setItem('dot_lang', q); }
    else if (saved === 'es' || saved === 'en') lang = saved;
    else if (/^es\b/i.test(navigator.language || '')) lang = 'es';
  } catch (e) { /* storage blocked: the query string or the browser language still apply */ }

  window.DOT_LANG = lang;
  /* DOT_T('key', 'English text', {name: value}) -> the text for the current language. */
  window.DOT_T = function (key, en, vars) {
    var s = lang === 'es' && ES[key] != null ? ES[key] : en;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  };

  function setLang(l) {
    var u = new URL(location.href);
    u.searchParams.set('lang', l);
    location.assign(u.toString());
  }

  /* The EN / ES switch, at the right end of the header. */
  var nav = document.querySelector('header.top nav');
  if (nav) {
    var box = document.createElement('span');
    box.className = 'lang';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', lang === 'es' ? 'Idioma' : 'Language');
    [['en', 'EN', 'English'], ['es', 'ES', 'Español']].forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = o[1];
      b.title = o[2];
      b.lang = o[0];
      b.setAttribute('aria-pressed', String(lang === o[0]));
      b.addEventListener('click', function () { if (lang !== o[0]) setLang(o[0]); });
      box.appendChild(b);
    });
    nav.appendChild(box);
  }

  if (lang !== 'es') return;

  /* Swap the static text. */
  document.documentElement.lang = 'es';
  var page = document.documentElement.getAttribute('data-page');
  if (page && ES[page + '.title']) document.title = ES[page + '.title'];
  var md = document.querySelector('meta[name=description]');
  if (md && page && ES[page + '.desc']) md.setAttribute('content', ES[page + '.desc']);
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var v = ES[el.getAttribute('data-i18n')];
    if (v != null) el.innerHTML = v;
  });
  [['data-i18n-ph', 'placeholder'], ['data-i18n-alt', 'alt'], ['data-i18n-label', 'aria-label']].forEach(function (a) {
    document.querySelectorAll('[' + a[0] + ']').forEach(function (el) {
      var v = ES[el.getAttribute(a[0])];
      if (v != null) el.setAttribute(a[1], v);
    });
  });
})();
