/* Shopmega layout: injects the shared header, footer, drawers and quick-view modal
   (so they live in ONE place instead of being copied into every HTML page),
   and wires up the nav toggle, site search and newsletter form. */
(function (global) {
  'use strict';

  var UI = global.ShopmegaUI;
  var State = global.ShopmegaState;
  var Storage = global.ShopmegaStorage;
  var PRODUCTS = global.ShopmegaData.PRODUCTS;
  var page = document.body.getAttribute('data-page') || '';

  var NAV = [
    { id: 'home', href: 'index.html', label: 'Home' },
    { id: 'store', href: 'store.html', label: 'Store' },
    { id: 'about', href: 'about.html', label: 'About' },
    { id: 'service', href: 'service.html', label: 'Service' },
    { id: 'contact', href: 'contact.html', label: 'Contact' }
  ];

  function headerHtml() {
    var items = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : '') + '>' + n.label + '</a></li>';
    }).join('');
    return '' +
      '<a class="sr-only" href="#main">Skip to content</a>' +
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="Shopmega home"><img src="assets/img/brand/logo-header.webp" alt="Shopmega by Omegaboy" width="97" height="72"></a>' +
        '<form class="search-box" role="search" id="site-search-form" autocomplete="off">' +
          '<label class="sr-only" for="site-search">Search for products</label>' +
          '<input id="site-search" type="search" name="q" placeholder="Search for products..." enterkeyhint="search">' +
          '<button class="search-btn" type="submit">Search</button>' +
          '<ul class="search-suggest" id="search-suggest" hidden></ul>' +
        '</form>' +
        '<nav class="main-nav" id="main-nav" aria-label="Primary"><ul>' + items + '</ul></nav>' +
        '<div class="header-actions">' +
          '<button type="button" class="icon-btn" data-open="wishlist" aria-label="Open wishlist">' + UI.ICONS.heart.replace('<svg', '<svg fill="none" stroke="currentColor" stroke-width="2"') + '<span class="badge" data-wish-count hidden>0</span></button>' +
          '<button type="button" class="icon-btn" data-open="cart" aria-label="Open cart">' + UI.ICONS.cart + '<span class="badge" data-cart-count hidden>0</span></button>' +
          '<button type="button" class="icon-btn nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Toggle menu">' + UI.ICONS.menu + '</button>' +
        '</div>' +
      '</div>';
  }

  function footerHtml() {
    var quick = NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join('');
    return '' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div><h2 class="logo-text">Shopmega</h2><p>Your trusted online marketplace delivering quality products worldwide.</p></div>' +
          '<div><h3>Quick Links</h3>' + quick + '</div>' +
          '<div><h3>Customer Services</h3>' +
            '<a href="service.html#logistics">Fast Delivery</a>' +
            '<a href="service.html#payment">Secure Payment</a>' +
            '<a href="service.html#guarantee">Returns &amp; Refunds</a>' +
            '<a href="service.html#guarantee">Order Tracking</a>' +
            '<a href="service.html#trust">Authentic Product Guarantee</a>' +
          '</div>' +
          '<div><h3>Contact Us</h3>' +
            '<p>Email: <a style="display:inline" href="mailto:heisomegaboy@gmail.com">heisomegaboy@gmail.com</a></p>' +
            '<p>Phone: <a style="display:inline" href="tel:+2347047660582">+234 704 766 0582</a></p>' +
            '<p>Location: Nigeria</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="newsletter">' +
        '<h3>Subscribe to our Newsletter</h3>' +
        '<form id="newsletter-form" novalidate>' +
          '<label class="sr-only" for="newsletter-email">Email address</label>' +
          '<input id="newsletter-email" type="email" placeholder="Enter your email" autocomplete="email">' +
          '<button type="submit">Subscribe</button>' +
        '</form>' +
        '<p class="newsletter__msg" id="newsletter-msg" role="status"></p>' +
      '</div>' +
      '<div class="footer-bottom"><p>&copy; ' + new Date().getFullYear() + ' Shopmega. All rights reserved.</p></div>';
  }

  function overlaysHtml() {
    return '' +
      '<div class="overlay" id="overlay" data-close></div>' +

      '<aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true">' +
        '<div class="drawer__head"><h2 id="cart-title">Your Cart</h2><button type="button" class="icon-btn" data-close aria-label="Close cart">' + UI.ICONS.close + '</button></div>' +
        '<div class="drawer__body" id="cart-body"></div>' +
        '<div class="drawer__foot" id="cart-foot" hidden>' +
          '<div class="drawer__row"><span>Subtotal</span><strong id="cart-subtotal">&#8358;0</strong></div>' +
          '<div class="drawer__actions">' +
            '<a class="btn" href="checkout.html">Checkout</a>' +
            '<button type="button" class="link-btn" id="clear-cart">Clear cart</button>' +
          '</div>' +
        '</div>' +
      '</aside>' +

      '<aside class="drawer" id="wishlist-drawer" role="dialog" aria-modal="true" aria-labelledby="wish-title" aria-hidden="true">' +
        '<div class="drawer__head"><h2 id="wish-title">Your Wishlist</h2><button type="button" class="icon-btn" data-close aria-label="Close wishlist">' + UI.ICONS.close + '</button></div>' +
        '<div class="drawer__body" id="wishlist-body"></div>' +
        '<div class="drawer__foot" id="wishlist-foot" hidden>' +
          '<div class="drawer__actions"><button type="button" class="btn" id="wish-all-to-cart">Add all to cart</button></div>' +
        '</div>' +
      '</aside>' +

      '<div class="modal" id="quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-title" aria-hidden="true">' +
        '<div class="modal__panel">' +
          '<button type="button" class="icon-btn modal__close" data-close aria-label="Close">' + UI.ICONS.close + '</button>' +
          '<div class="modal__media"></div>' +
          '<div class="modal__info">' +
            '<p class="modal__cat"></p>' +
            '<h2 class="modal__title" id="quick-title"></h2>' +
            '<div class="modal__rating"></div>' +
            '<p class="modal__price"></p>' +
            '<p class="modal__desc"></p>' +
            '<div class="modal__buy">' +
              '<div class="qty" role="group" aria-label="Quantity"><button type="button" data-quick-step="dec" aria-label="Decrease quantity">&minus;</button><output data-quick-qty aria-live="polite">1</output><button type="button" data-quick-step="inc" aria-label="Increase quantity">+</button></div>' +
              '<button type="button" class="btn" data-quick-add data-autofocus>Add To Cart</button>' +
              '<button type="button" class="btn btn--ghost" data-quick-wish data-wish="" aria-pressed="false">&#9825; Wishlist</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<button type="button" class="cart-fab" data-open="cart" aria-label="Open cart">' + UI.ICONS.cart + '<span class="badge" data-cart-count hidden>0</span></button>' +
      '<div class="toasts" id="toasts" role="status" aria-live="polite"></div>';
  }

  /* ---------- inject ---------- */
  var headerSlot = document.getElementById('site-header');
  var footerSlot = document.getElementById('site-footer');
  if (headerSlot) { headerSlot.className = 'site-header'; headerSlot.innerHTML = headerHtml(); }
  if (footerSlot) { footerSlot.className = 'site-footer'; footerSlot.innerHTML = footerHtml(); }
  document.body.insertAdjacentHTML('beforeend', overlaysHtml());
  UI.wireQuickView();

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- drawer buttons ---------- */
  document.getElementById('clear-cart').addEventListener('click', function () {
    State.Cart.clear();
    UI.toast('Cart cleared');
  });
  document.getElementById('wish-all-to-cart').addEventListener('click', function () {
    var ids = State.Wishlist.ids();
    ids.forEach(function (id) { State.Cart.add(id, 1); });
    UI.toast(ids.length + ' item' + (ids.length === 1 ? '' : 's') + ' added to cart');
  });

  /* ---------- site search ---------- */
  var form = document.getElementById('site-search-form');
  var input = document.getElementById('site-search');
  var suggest = document.getElementById('search-suggest');

  // Pre-fill from the URL (e.g. store.html?q=rolex)
  var params = new URLSearchParams(global.location.search);
  if (params.get('q')) input.value = params.get('q');

  function matches(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(function (p) {
      return (p.name + ' ' + UI.categoryLabel(p.category)).toLowerCase().indexOf(q) !== -1;
    });
  }

  function hideSuggest() { suggest.hidden = true; suggest.innerHTML = ''; }

  input.addEventListener('input', function () {
    if (page === 'store') {
      hideSuggest();
      document.dispatchEvent(new CustomEvent('shopmega:search', { detail: input.value }));
      return;
    }
    var list = matches(input.value).slice(0, 5);
    if (input.value.trim().length < 2) { hideSuggest(); return; }
    suggest.innerHTML = list.length
      ? list.map(function (p) {
          return '<li><a href="store.html?product=' + p.id + '"><img src="' + p.image + '" alt="" width="40" height="32"><span>' + UI.escapeHtml(p.name) + '</span></a></li>';
        }).join('')
      : '<li class="none">No products found</li>';
    suggest.hidden = false;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    hideSuggest();
    if (page === 'store') {
      document.dispatchEvent(new CustomEvent('shopmega:search', { detail: q }));
      return;
    }
    global.location.href = 'store.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });

  document.addEventListener('click', function (e) {
    if (!form.contains(e.target)) hideSuggest();
  });
  input.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideSuggest(); });

  /* ---------- newsletter ---------- */
  var nForm = document.getElementById('newsletter-form');
  var nMsg = document.getElementById('newsletter-msg');
  nForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('newsletter-email').value.trim().toLowerCase();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!ok) {
      nMsg.textContent = 'Please enter a valid email address.';
      nMsg.style.color = '#ffb4ab';
      return;
    }
    var list = Storage.get('newsletter', []);
    if (list.indexOf(email) !== -1) {
      nMsg.textContent = 'You are already subscribed. Thank you!';
    } else {
      list.push(email);
      Storage.set('newsletter', list);
      nMsg.textContent = 'Thanks for subscribing!';
      UI.toast('Subscribed to the newsletter');
    }
    nMsg.style.color = '#9be7b0';
    nForm.reset();
  });

  UI.syncBadges();
  UI.renderCartDrawer();
  UI.renderWishlistDrawer();
})(window);
