/* Shopmega UI helpers: formatting, product cards, toasts, drawers, quick-view modal. */
(function (global) {
  'use strict';

  var State = global.ShopmegaState;
  var Cart = State.Cart;
  var Wishlist = State.Wishlist;
  var DATA = global.ShopmegaData;

  /* ---------- small helpers ---------- */
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatPrice(n) {
    return '₦' + Number(n).toLocaleString('en-US');
  }

  function starsHtml(rating) {
    var full = Math.max(0, Math.min(5, Math.round(rating)));
    return '<span class="stars" role="img" aria-label="' + full + ' out of 5 stars">' +
      '★'.repeat(full) + '☆'.repeat(5 - full) + '</span>';
  }

  function categoryLabel(id) {
    var c = DATA.CATEGORIES.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : '';
  }

  var ICONS = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke-linejoin="round"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.5L21.5 7H6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
  };

  /* ---------- toasts ---------- */
  function toast(message, type) {
    var box = document.getElementById('toasts');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' toast--error' : '');
    el.textContent = message;
    box.appendChild(el);
    setTimeout(function () {
      el.classList.add('is-leaving');
      setTimeout(function () { el.remove(); }, 320);
    }, 2600);
  }

  /* ---------- product card ---------- */
  function isContain(p) { return p.w / p.h < 1.35; }

  function cardHtml(p) {
    var saved = Wishlist.has(p.id);
    var name = escapeHtml(p.name);
    return '' +
      '<article class="product-card" data-id="' + p.id + '">' +
        '<button type="button" class="wish-btn" data-wish="' + p.id + '" aria-pressed="' + saved + '" aria-label="Save ' + name + ' to wishlist">' + ICONS.heart + '</button>' +
        '<button type="button" class="product-card__media' + (isContain(p) ? ' is-contain' : '') + '" data-quick="' + p.id + '" aria-label="Quick view: ' + name + '">' +
          '<img src="' + p.image + '" alt="" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async">' +
        '</button>' +
        '<div class="product-card__body">' +
          '<h3 class="product-card__title"><button type="button" data-quick="' + p.id + '">' + name + '</button></h3>' +
          '<div class="product-card__meta">' + starsHtml(p.rating) + '<span class="price">' + formatPrice(p.price) + '</span></div>' +
          '<h5 class="product-card__tag">Top 100 Weekly Sales</h5>' +
          '<button type="button" class="add-btn" data-add="' + p.id + '"><span>Add To Cart</span><img src="assets/img/icons/cart.png" alt="" width="32" height="32"></button>' +
        '</div>' +
      '</article>';
  }

  /* ---------- cart / wishlist line items ---------- */
  function lineItemHtml(entry) {
    var p = entry.product;
    return '' +
      '<li class="line-item" data-id="' + p.id + '">' +
        '<img src="' + p.image + '" alt="" width="72" height="56">' +
        '<div>' +
          '<p class="line-item__name">' + escapeHtml(p.name) + '</p>' +
          '<p class="line-item__price">' + formatPrice(p.price) + ' &times; ' + entry.qty + ' = ' + formatPrice(entry.lineTotal) + '</p>' +
          '<div class="line-item__controls">' +
            '<div class="qty" role="group" aria-label="Quantity">' +
              '<button type="button" data-qty="dec" aria-label="Decrease quantity">&minus;</button>' +
              '<output aria-live="polite">' + entry.qty + '</output>' +
              '<button type="button" data-qty="inc" aria-label="Increase quantity"' + (entry.qty >= Cart.max ? ' disabled' : '') + '>+</button>' +
            '</div>' +
            '<button type="button" class="link-btn" data-remove="' + p.id + '">Remove</button>' +
          '</div>' +
        '</div>' +
      '</li>';
  }

  function renderCartDrawer() {
    var body = document.getElementById('cart-body');
    var foot = document.getElementById('cart-foot');
    if (!body) return;
    var items = Cart.detailed();
    if (!items.length) {
      body.innerHTML = '<div class="drawer-empty"><p>Your cart is empty.</p><a class="btn" href="store.html">Start shopping</a></div>';
      foot.hidden = true;
      return;
    }
    body.innerHTML = '<ul>' + items.map(lineItemHtml).join('') + '</ul>';
    foot.hidden = false;
    document.getElementById('cart-subtotal').textContent = formatPrice(Cart.subtotal());
  }

  function renderWishlistDrawer() {
    var body = document.getElementById('wishlist-body');
    var foot = document.getElementById('wishlist-foot');
    if (!body) return;
    var ids = Wishlist.ids();
    if (!ids.length) {
      body.innerHTML = '<div class="drawer-empty"><p>Your wishlist is empty. Tap the heart on any product to save it for later.</p><a class="btn" href="store.html">Browse products</a></div>';
      foot.hidden = true;
      return;
    }
    foot.hidden = false;
    body.innerHTML = '<ul>' + ids.map(function (id) {
      var p = State.getProduct(id);
      return '' +
        '<li class="line-item" data-id="' + p.id + '">' +
          '<img src="' + p.image + '" alt="" width="72" height="56">' +
          '<div>' +
            '<p class="line-item__name">' + escapeHtml(p.name) + '</p>' +
            '<p class="line-item__price">' + formatPrice(p.price) + '</p>' +
            '<div class="line-item__controls">' +
              '<button type="button" class="btn" style="min-height:2.2rem;font-size:.9rem;padding:.2rem .9rem" data-add="' + p.id + '">Add to cart</button>' +
              '<button type="button" class="link-btn" data-unwish="' + p.id + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</li>';
    }).join('') + '</ul>';
  }

  /* ---------- counts & pressed states ---------- */
  function syncBadges() {
    var c = Cart.count();
    var w = Wishlist.count();
    document.querySelectorAll('[data-cart-count]').forEach(function (b) {
      var changed = b.textContent !== String(c);
      b.textContent = c;
      b.hidden = c === 0;
      if (changed && c > 0) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    });
    document.querySelectorAll('[data-wish-count]').forEach(function (b) {
      b.textContent = w;
      b.hidden = w === 0;
    });
    document.querySelectorAll('[data-wish]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(Wishlist.has(btn.getAttribute('data-wish'))));
    });
  }

  /* ---------- drawers & modal (shared overlay, focus handling) ---------- */
  var openEl = null;
  var lastFocus = null;

  function focusables(root) {
    return Array.prototype.slice.call(root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function openPanel(el) {
    if (openEl) closePanel(true);
    lastFocus = document.activeElement;
    openEl = el;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.getElementById('overlay').classList.add('is-visible');
    document.body.classList.add('no-scroll');
    var f = focusables(el);
    var target = el.querySelector('[data-autofocus]') || f[0] || el;
    setTimeout(function () { target.focus(); }, 30);
  }

  function closePanel(skipFocus) {
    if (!openEl) return;
    openEl.classList.remove('is-open');
    openEl.setAttribute('aria-hidden', 'true');
    document.getElementById('overlay').classList.remove('is-visible');
    document.body.classList.remove('no-scroll');
    openEl = null;
    if (!skipFocus && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openDrawer(name) {
    if (name === 'cart') renderCartDrawer();
    if (name === 'wishlist') renderWishlistDrawer();
    openPanel(document.getElementById(name + '-drawer'));
  }

  /* ---------- quick view modal ---------- */
  var quickId = null;
  var quickQty = 1;

  function openQuickView(id) {
    var p = State.getProduct(id);
    if (!p) return;
    quickId = id;
    quickQty = 1;
    var modal = document.getElementById('quick-modal');
    var media = modal.querySelector('.modal__media');
    media.classList.toggle('is-contain', isContain(p));
    media.innerHTML = '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" width="' + p.w + '" height="' + p.h + '">';
    modal.querySelector('.modal__cat').textContent = categoryLabel(p.category);
    modal.querySelector('.modal__title').textContent = p.name;
    modal.querySelector('.modal__rating').innerHTML = starsHtml(p.rating);
    modal.querySelector('.modal__price').textContent = formatPrice(p.price);
    modal.querySelector('.modal__desc').textContent = p.description;
    modal.querySelector('[data-quick-qty]').textContent = quickQty;
    var wish = modal.querySelector('[data-quick-wish]');
    wish.setAttribute('data-wish', p.id);
    wish.setAttribute('aria-pressed', String(Wishlist.has(p.id)));
    openPanel(modal);
  }

  function addToCart(id, qty) {
    var p = State.getProduct(id);
    if (!p) return;
    var before = Cart.qtyOf(id);
    Cart.add(id, qty);
    if (before >= Cart.max) toast('Maximum of ' + Cart.max + ' per item reached', 'error');
    else toast('Added to cart: ' + p.name);
  }

  /* ---------- global event delegation ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add], [data-wish], [data-quick], [data-open], [data-close], [data-qty], [data-remove], [data-unwish]');
    if (!t) return;

    if (t.hasAttribute('data-add')) {
      addToCart(t.getAttribute('data-add'), 1);
      return;
    }
    if (t.hasAttribute('data-wish')) {
      var id = t.getAttribute('data-wish');
      var added = Wishlist.toggle(id);
      var p = State.getProduct(id);
      toast(added ? 'Saved to wishlist: ' + p.name : 'Removed from wishlist');
      return;
    }
    if (t.hasAttribute('data-unwish')) {
      Wishlist.remove(t.getAttribute('data-unwish'));
      return;
    }
    if (t.hasAttribute('data-quick')) {
      openQuickView(t.getAttribute('data-quick'));
      return;
    }
    if (t.hasAttribute('data-open')) {
      openDrawer(t.getAttribute('data-open'));
      return;
    }
    if (t.hasAttribute('data-close')) {
      closePanel();
      return;
    }
    var row = t.closest('.line-item[data-id]');
    if (row && t.hasAttribute('data-qty')) {
      var rid = row.getAttribute('data-id');
      var cur = Cart.qtyOf(rid);
      Cart.setQty(rid, t.getAttribute('data-qty') === 'inc' ? cur + 1 : cur - 1);
      return;
    }
    if (t.hasAttribute('data-remove')) {
      Cart.remove(t.getAttribute('data-remove'));
      toast('Item removed from cart');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!openEl) return;
    if (e.key === 'Escape') { closePanel(); return; }
    if (e.key === 'Tab') {
      var f = focusables(openEl);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Quick-view quantity + add button wiring (called once the modal exists). */
  function wireQuickView() {
    var modal = document.getElementById('quick-modal');
    modal.addEventListener('click', function (e) {
      if (e.target === modal) { closePanel(); return; }
      var q = e.target.closest('[data-quick-step]');
      if (q) {
        quickQty = Math.max(1, Math.min(Cart.max, quickQty + (q.getAttribute('data-quick-step') === 'inc' ? 1 : -1)));
        modal.querySelector('[data-quick-qty]').textContent = quickQty;
        return;
      }
      if (e.target.closest('[data-quick-add]')) {
        addToCart(quickId, quickQty);
        closePanel();
      }
    });
  }

  /* Re-render drawers whenever state changes. */
  State.subscribe(function () {
    syncBadges();
    renderCartDrawer();
    renderWishlistDrawer();
  });

  global.ShopmegaUI = {
    escapeHtml: escapeHtml,
    formatPrice: formatPrice,
    starsHtml: starsHtml,
    categoryLabel: categoryLabel,
    cardHtml: cardHtml,
    lineItemHtml: lineItemHtml,
    toast: toast,
    syncBadges: syncBadges,
    openDrawer: openDrawer,
    openQuickView: openQuickView,
    closePanel: closePanel,
    wireQuickView: wireQuickView,
    renderCartDrawer: renderCartDrawer,
    renderWishlistDrawer: renderWishlistDrawer,
    ICONS: ICONS
  };
})(window);
