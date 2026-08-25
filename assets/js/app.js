/* ============================================================
   SCRUM — app
   ============================================================ */
(function () {
  'use strict';

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  const money = n => '$' + n.toLocaleString('es-AR', { maximumFractionDigits: 0 });
  const img = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
  const srcset = id => [480, 720, 960, 1280].map(w => `${img(id, w)} ${w}w`).join(', ');
  const byId = id => PRODUCTS.find(p => p.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------------------------------------------------
     Carrito
     --------------------------------------------------------- */
  const KEY = 'scrum.cart.v1';
  let cart = [];

  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }

  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* modo privado */ }
    paintCart();
  };

  const lineKey = (id, color, size) => `${id}|${color}|${size}`;

  function addToCart(id, color, size, qty) {
    const p = byId(id);
    if (!p) return;
    color = color || p.colors[0].name;
    size  = size  || p.sizes[0];
    const k = lineKey(id, color, size);
    const found = cart.find(l => l.k === k);
    if (found) found.qty += (qty || 1);
    else cart.push({ k, id, color, size, qty: qty || 1 });
    save();
    toast(`${p.name} — agregado`);
    openCart();
  }

  function setQty(k, delta) {
    const l = cart.find(x => x.k === k);
    if (!l) return;
    l.qty += delta;
    if (l.qty < 1) cart = cart.filter(x => x.k !== k);
    save();
  }

  const removeLine = k => { cart = cart.filter(x => x.k !== k); save(); };
  const subtotal = () => cart.reduce((s, l) => { const p = byId(l.id); return s + (p ? p.price * l.qty : 0); }, 0);
  const count = () => cart.reduce((s, l) => s + l.qty, 0);

  function paintCart() {
    const n = count();
    $$('[data-cart-count]').forEach(el => {
      el.textContent = n;
      el.classList.toggle('is-on', n > 0);
    });
    $$('[data-cart-label]').forEach(el => {
      el.textContent = n === 0 ? 'Bolsa vacía' : `Bolsa · ${n} ${n === 1 ? 'artículo' : 'artículos'}`;
    });

    const body = $('[data-cart-body]');
    const foot = $('[data-cart-foot]');
    if (!body) return;

    if (!cart.length) {
      body.innerHTML = `
        <div class="cart__empty">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p style="font-size:var(--t-sm)">Todavía no elegiste nada.</p>
          <a class="arrow-link" href="shop.html" style="margin-top:1.25rem">Ver la tienda
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        </div>`;
      if (foot) foot.hidden = true;
      return;
    }

    body.innerHTML = `<ul class="cart__list">${cart.map(l => {
      const p = byId(l.id);
      if (!p) return '';
      return `
      <li class="cart-item">
        <img class="cart-item__img" src="${img(p.images[0], 200)}" alt="${esc(p.name)}" width="76" height="101" loading="lazy">
        <div>
          <a class="cart-item__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
          <p class="cart-item__meta">${esc(l.color)} · Talle ${esc(l.size)}</p>
          <p class="cart-item__price num">${money(p.price * l.qty)}</p>
          <div class="row row-3" style="margin-top:.6rem">
            <div class="qty">
              <button type="button" data-qty="-1" data-k="${esc(l.k)}" aria-label="Quitar una unidad de ${esc(p.name)}">&minus;</button>
              <span class="num" aria-live="polite">${l.qty}</span>
              <button type="button" data-qty="1" data-k="${esc(l.k)}" aria-label="Agregar una unidad de ${esc(p.name)}">+</button>
            </div>
          </div>
        </div>
        <button type="button" class="cart-item__remove" data-remove="${esc(l.k)}">Quitar</button>
      </li>`;
    }).join('')}</ul>`;

    if (foot) {
      foot.hidden = false;
      const sub = subtotal();
      $('[data-subtotal]', foot).textContent = money(sub);
      const ship = $('[data-shipping]', foot);
      if (ship) ship.textContent = sub >= 150000 ? 'Bonificado' : money(12000);
      $('[data-total]', foot).textContent = money(sub >= 150000 ? sub : sub + 12000);
    }
  }

  /* ---------------------------------------------------------
     Drawer + menú + scrim
     --------------------------------------------------------- */
  let lastFocus = null;

  function lockScroll(on) {
    document.body.style.overflow = on ? 'hidden' : '';
  }

  function openCart() {
    const c = $('[data-cart]');
    if (!c) return;
    lastFocus = document.activeElement;
    c.classList.add('is-open');
    c.setAttribute('aria-hidden', 'false');
    $('[data-scrim]').classList.add('is-on');
    lockScroll(true);
    const close = $('[data-cart-close]');
    if (close) close.focus();
  }

  function closeCart() {
    const c = $('[data-cart]');
    if (!c) return;
    c.classList.remove('is-open');
    c.setAttribute('aria-hidden', 'true');
    $('[data-scrim]').classList.remove('is-on');
    lockScroll(false);
    if (lastFocus) lastFocus.focus();
  }

  function toggleMenu(force) {
    const m = $('[data-menu]');
    if (!m) return;
    const open = force !== undefined ? force : !m.classList.contains('is-open');
    m.classList.toggle('is-open', open);
    m.setAttribute('aria-hidden', String(!open));
    $('[data-burger]').setAttribute('aria-expanded', String(open));
    lockScroll(open);
    if (open) { const f = $('a', m); if (f) f.focus(); }
  }

  let toastT;
  function toast(msg) {
    const t = $('[data-toast]');
    if (!t) return;
    $('[data-toast-msg]', t).textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
  }

  /* Foco atrapado dentro del drawer abierto */
  function trap(e) {
    const c = $('[data-cart]');
    if (!c || !c.classList.contains('is-open') || e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]), input, select', c)
      .filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------------------------------------------------
     Tarjetas
     --------------------------------------------------------- */
  function cardHTML(p, opts) {
    opts = opts || {};
    const a = p.images[0];
    return `
      <article class="p-card reveal${opts.arch ? ' arch-card' : ''}"${opts.delay ? ` style="--d:${opts.delay}ms"` : ''}>
        <div class="p-card__media">
          ${p.badge ? `<span class="p-card__badge" data-badge="${esc(p.badge)}">${esc(p.badge)}</span>` : ''}
          ${opts.arch && opts.year ? `<span class="arch-card__year num">${esc(opts.year)}</span>` : ''}
          <img src="${img(a, 720)}" srcset="${srcset(a)}" sizes="(min-width:1080px) 22vw, (min-width:680px) 30vw, 46vw"
               alt="${esc(p.name)} — ${esc(p.category)} SCRUM" width="720" height="960" loading="lazy" decoding="async">
          <div class="p-card__quick">
            <button type="button" class="btn btn--sm btn--full" data-quick="${p.id}">Agregar rápido</button>
          </div>
        </div>
        <div class="p-card__body">
          <p class="p-card__kicker">${esc(COLLECTIONS[p.collection].name)}</p>
          <h3 class="p-card__name"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
          <p class="p-card__price num">${money(p.price)}</p>
          <div class="p-card__dots" aria-label="${p.colors.length} colores disponibles">
            ${p.colors.map(c => `<span class="p-card__dot" style="background:${esc(c.hex)}" title="${esc(c.name)}"></span>`).join('')}
          </div>
        </div>
      </article>`;
  }

  function journalHTML(a, delay) {
    return `
      <article class="j-card reveal"${delay ? ` style="--d:${delay}ms"` : ''}>
        <div class="j-card__media">
          <img src="${img(a.image, 720)}" srcset="${srcset(a.image)}" sizes="(min-width:1040px) 30vw, (min-width:720px) 46vw, 92vw"
               alt="${esc(a.title)}" width="720" height="540" loading="lazy" decoding="async">
        </div>
        <div class="j-card__body">
          <div class="j-card__meta">
            <span class="label label--accent">${esc(a.kicker)}</span>
            <span class="dot"></span>
            <span class="label">${esc(a.read)}</span>
          </div>
          <h3><a href="journal.html#${a.id}">${esc(a.title)}</a></h3>
          <p>${esc(a.excerpt)}</p>
          <p class="j-card__foot">${esc(a.author)} · ${esc(a.date)}</p>
        </div>
      </article>`;
  }

  /* ---------------------------------------------------------
     Reveal al scroll
     --------------------------------------------------------- */
  let io;
  function observeReveals(root) {
    const nodes = $$('.reveal:not(.is-in)', root || document);
    if (!('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('is-in')); return; }
    if (!io) {
      io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    }
    nodes.forEach(n => io.observe(n));
  }

  /* ---------------------------------------------------------
     Render por página
     --------------------------------------------------------- */
  function renderHome() {
    const nueva = $('[data-render="nueva"]');
    if (nueva) {
      const ids = ['clasica-hoop', 'buzo-formacion', 'short-de-juego', 'capitan-no6'];
      nueva.innerHTML = ids.map((id, i) => cardHTML(byId(id), { delay: i * 70 })).join('');
    }

    const retro = $('[data-render="retro"]');
    if (retro) {
      retro.innerHTML = PRODUCTS.filter(p => p.collection === 'heritage')
        .map((p, i) => cardHTML(p, { arch: true, year: p.name.match(/\d{4}/)?.[0], delay: i * 60 })).join('');
    }

    const dest = $('[data-render="destacados"]');
    if (dest) {
      dest.innerHTML = PRODUCTS.filter(p => p.featured)
        .slice(0, 4).map((p, i) => cardHTML(p, { delay: i * 70 })).join('');
    }

    const jr = $('[data-render="journal"]');
    if (jr) jr.innerHTML = JOURNAL.slice(0, 3).map((a, i) => journalHTML(a, i * 80)).join('');

    const tl = $('[data-render="timeline"]');
    if (tl) {
      tl.innerHTML = TIMELINE.map((t, i) => `
        <div class="tl-item reveal" style="--d:${i * 60}ms">
          <p class="tl-item__year">${esc(t.year)}</p>
          <h3 class="tl-item__title">${esc(t.title)}</h3>
          <p class="tl-item__text">${esc(t.text)}</p>
        </div>`).join('');
    }
  }

  /* ---------------- Shop ---------------- */
  const state = { col: 'todo', size: null, sort: 'destacado' };

  function renderShop() {
    const grid = $('[data-render="shop"]');
    if (!grid) return;

    const params = new URLSearchParams(location.search);
    if (params.get('col') && COLLECTIONS[params.get('col')]) state.col = params.get('col');

    function apply() {
      let list = PRODUCTS.slice();
      if (state.col !== 'todo') list = list.filter(p => p.collection === state.col);
      if (state.size) list = list.filter(p => p.sizes.includes(state.size));

      if (state.sort === 'precio-asc')  list.sort((a, b) => a.price - b.price);
      if (state.sort === 'precio-desc') list.sort((a, b) => b.price - a.price);
      if (state.sort === 'nombre')      list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
      if (state.sort === 'destacado')   list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

      grid.innerHTML = list.length
        ? list.map((p, i) => cardHTML(p, { delay: Math.min(i, 8) * 50 })).join('')
        : '';

      const empty = $('[data-empty]');
      if (empty) empty.hidden = list.length > 0;

      const c = $('[data-count]');
      if (c) c.textContent = `${list.length} ${list.length === 1 ? 'producto' : 'productos'}`;

      const title = $('[data-shop-title]');
      if (title) title.textContent = state.col === 'todo' ? 'Todo el catálogo' : COLLECTIONS[state.col].name;
      const blurb = $('[data-shop-blurb]');
      if (blurb) blurb.textContent = state.col === 'todo'
        ? 'Treinta piezas construidas con el mismo criterio: algodón pesado, costura doble y nada que no aguante una temporada completa.'
        : COLLECTIONS[state.col].blurb;

      observeReveals(grid);
    }

    $$('[data-col]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.col === state.col));
      b.addEventListener('click', () => {
        state.col = b.dataset.col;
        $$('[data-col]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.col === state.col)));
        history.replaceState(null, '', state.col === 'todo' ? 'shop.html' : `shop.html?col=${state.col}`);
        apply();
      });
    });

    $$('[data-size]').forEach(b => {
      b.addEventListener('click', () => {
        state.size = state.size === b.dataset.size ? null : b.dataset.size;
        $$('[data-size]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.size === state.size)));
        apply();
      });
    });

    const sort = $('[data-sort]');
    if (sort) sort.addEventListener('change', () => { state.sort = sort.value; apply(); });

    apply();
  }

  /* ---------------- PDP ---------------- */
  function renderPDP() {
    const root = $('[data-pdp]');
    if (!root) return;

    const id = new URLSearchParams(location.search).get('id');
    const p = byId(id) || PRODUCTS[0];
    const col = COLLECTIONS[p.collection];

    document.title = `${p.name} — SCRUM`;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute('content', p.story.slice(0, 155));

    let color = p.colors[0].name;
    let size = null;

    root.innerHTML = `
      <div class="pdp__gallery">
        ${p.images.map((im, i) => `
          <div class="ratio ratio--${i === 0 ? 'wide' : 'portrait'}">
            <img src="${img(im, i === 0 ? 1280 : 720)}" srcset="${srcset(im)}"
                 sizes="(min-width:940px) ${i === 0 ? '58vw' : '29vw'}, 92vw"
                 alt="${esc(p.name)} — vista ${i + 1}" width="1280" height="800"
                 ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
          </div>`).join('')}
      </div>

      <div class="pdp__info stack stack-5">
        <nav class="breadcrumb" aria-label="Migas de pan">
          <a href="index.html">Inicio</a><span>/</span>
          <a href="shop.html?col=${p.collection}">${esc(col.name)}</a><span>/</span>
          <span aria-current="page">${esc(p.name)}</span>
        </nav>

        <div class="stack stack-3">
          ${p.badge ? `<span class="label label--accent">${esc(p.badge)}</span>` : ''}
          <h1 class="d3">${esc(p.name)}</h1>
          <p class="pdp__tagline">${esc(p.tagline)}</p>
          <p class="pdp__price num">${money(p.price)}</p>
          <p class="muted" style="font-size:var(--t-xs)">Hasta 6 cuotas sin interés de ${money(Math.round(p.price / 6))}</p>
        </div>

        <div class="opt">
          <div class="opt__head">
            <span class="label">Color</span>
            <span class="opt__val" data-color-label>${esc(color)}</span>
          </div>
          <div class="swatches" role="group" aria-label="Elegir color">
            ${p.colors.map((c, i) => `
              <button type="button" class="swatch" data-color="${esc(c.name)}"
                      style="background:${esc(c.hex)}" aria-pressed="${i === 0}"
                      aria-label="Color ${esc(c.name)}"></button>`).join('')}
          </div>
        </div>

        <div class="opt">
          <div class="opt__head">
            <span class="label">Talle</span>
            <a href="#guia-talles" class="opt__val" style="text-decoration:underline">Guía de talles</a>
          </div>
          <div class="sizes" role="group" aria-label="Elegir talle">
            ${p.sizes.map(s => `<button type="button" class="size-btn" data-size-pick="${esc(s)}" aria-pressed="false">${esc(s)}</button>`).join('')}
          </div>
          <p class="muted" style="font-size:var(--t-xs)" data-size-warn hidden>Elegí un talle para continuar.</p>
        </div>

        <button type="button" class="btn btn--accent btn--full" data-add>Agregar a la bolsa — ${money(p.price)}</button>

        <div class="assur">
          <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h13v10H3z"/><path d="M16 10h4l1 3v4h-5z"/><circle cx="7" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/></svg>
            <div><strong>Envío gratis</strong><span>En compras desde $150.000</span></div></div>
          <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10H9"/></svg>
            <div><strong>Cambios 30 días</strong><span>Sin costo en todo el país</span></div></div>
          <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5Z"/><path d="m9 12 2 2 4-4"/></svg>
            <div><strong>Garantía de costura</strong><span>2 años sobre defectos</span></div></div>
          <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <div><strong>Hecho en Argentina</strong><span>Tejido en Pérez, Santa Fe</span></div></div>
        </div>

        <div class="acc">
          <div class="acc__item">
            <button type="button" class="acc__btn" aria-expanded="true">Historia de la pieza<span class="acc__ico"></span></button>
            <div class="acc__panel" data-open="true"><div><p style="padding-bottom:var(--s-5)">${esc(p.story)}</p></div></div>
          </div>
          <div class="acc__item">
            <button type="button" class="acc__btn" aria-expanded="false">Construcción y materiales<span class="acc__ico"></span></button>
            <div class="acc__panel"><div><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div></div>
          </div>
          <div class="acc__item" id="guia-talles">
            <button type="button" class="acc__btn" aria-expanded="false">Guía de talles y calce<span class="acc__ico"></span></button>
            <div class="acc__panel"><div><p>Nuestro calce sigue el molde de archivo: recto en el torso y generoso de hombro. Si estás entre dos talles y buscás un calce ajustado, elegí el menor.</p>
            <p style="padding-bottom:var(--s-5)">Todas las piezas de algodón vienen preencogidas y prelavadas: no se achican. Lavado a 30°, secado a la sombra, planchado del revés.</p></div></div>
          </div>
          <div class="acc__item">
            <button type="button" class="acc__btn" aria-expanded="false">Envíos y devoluciones<span class="acc__ico"></span></button>
            <div class="acc__panel"><div><p>Despachamos en 24/48 h hábiles desde Rosario. Envío gratis en compras desde $150.000; en el resto del país, $12.000 con seguimiento.</p>
            <p style="padding-bottom:var(--s-5)">Tenés 30 días para cambiar o devolver sin costo, siempre que la pieza esté sin uso y con su etiqueta. Los productos de cuero se revisan pieza por pieza antes del despacho.</p></div></div>
          </div>
        </div>
      </div>`;

    /* Interacción de variantes */
    $$('[data-color]', root).forEach(b => b.addEventListener('click', () => {
      color = b.dataset.color;
      $$('[data-color]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $('[data-color-label]', root).textContent = color;
    }));

    $$('[data-size-pick]', root).forEach(b => b.addEventListener('click', () => {
      size = b.dataset.sizePick;
      $$('[data-size-pick]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $('[data-size-warn]', root).hidden = true;
    }));

    $('[data-add]', root).addEventListener('click', () => {
      if (!size) {
        $('[data-size-warn]', root).hidden = false;
        const first = $('[data-size-pick]', root);
        if (first) first.focus();
        return;
      }
      addToCart(p.id, color, size, 1);
    });

    /* Relacionados: misma colección, si no alcanza completa con destacados */
    const rel = $('[data-render="related"]');
    if (rel) {
      let list = PRODUCTS.filter(x => x.collection === p.collection && x.id !== p.id);
      if (list.length < 4) list = list.concat(PRODUCTS.filter(x => x.featured && x.id !== p.id && !list.includes(x)));
      rel.innerHTML = list.slice(0, 4).map((x, i) => cardHTML(x, { delay: i * 60 })).join('');
    }

    observeReveals(root);
  }

  /* ---------------- Journal ---------------- */
  function renderJournal() {
    const grid = $('[data-render="journal-all"]');
    if (!grid) return;
    grid.innerHTML = JOURNAL.slice(1).map((a, i) => journalHTML(a, i * 60)).join('');
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  function init() {
    renderHome();
    renderShop();
    renderPDP();
    renderJournal();
    paintCart();
    observeReveals();

    /* Nav: estado pegado */
    const nav = $('[data-nav]');
    if (nav && nav.classList.contains('nav--over')) {
      const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 40);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* Hero: carrusel automático de fondo */
    const slides = $$('[data-hero-slides] .hero__slide');
    if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let i = 0;
      setInterval(() => {
        slides[i].classList.remove('is-active');
        i = (i + 1) % slides.length;
        slides[i].classList.add('is-active');
      }, 5500);
    }

    /* Botón volver arriba */
    const backTop = $('[data-back-top]');
    if (backTop) {
      const onScrollTop = () => backTop.classList.toggle('is-on', window.scrollY > 700);
      onScrollTop();
      window.addEventListener('scroll', onScrollTop, { passive: true });
    }

    /* Delegación global de eventos */
    document.addEventListener('click', e => {
      const t = e.target;

      if (t.closest('[data-cart-open]')) { e.preventDefault(); openCart(); return; }
      if (t.closest('[data-cart-close]') || t.closest('[data-scrim]')) { closeCart(); return; }
      if (t.closest('[data-burger]')) { toggleMenu(); return; }
      if (t.closest('[data-menu-close]')) { toggleMenu(false); return; }
      if (t.closest('[data-menu] a')) { toggleMenu(false); return; }

      const quick = t.closest('[data-quick]');
      if (quick) { e.preventDefault(); addToCart(quick.dataset.quick); return; }

      const q = t.closest('[data-qty]');
      if (q) { setQty(q.dataset.k, Number(q.dataset.qty)); return; }

      const rm = t.closest('[data-remove]');
      if (rm) { removeLine(rm.dataset.remove); return; }

      const acc = t.closest('.acc__btn');
      if (acc) {
        const open = acc.getAttribute('aria-expanded') === 'true';
        acc.setAttribute('aria-expanded', String(!open));
        acc.nextElementSibling.dataset.open = String(!open);
        return;
      }

      if (t.closest('[data-checkout]')) {
        e.preventDefault();
        toast('Checkout de demostración');
        return;
      }

      if (t.closest('[data-back-top]')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeCart(); toggleMenu(false); }
      trap(e);
    });

    /* Newsletter */
    $$('[data-news]').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('input[type="email"]', f);
      if (!input || !input.value) return;
      f.reset();
      toast('Listo — te sumamos a la lista');
    }));

    /* Año en el footer */
    $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
