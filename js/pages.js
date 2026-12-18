/* Shopmega page controllers: home, store, checkout, contact.
   Each runs only on the page whose <body data-page="..."> matches. */
(function (global) {
  'use strict';

  var UI = global.ShopmegaUI;
  var State = global.ShopmegaState;
  var Storage = global.ShopmegaStorage;
  var DATA = global.ShopmegaData;
  var Cart = State.Cart;
  var page = document.body.getAttribute('data-page');

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(v) { return UI.escapeHtml(v); }

  /* ======================================================================
     HOME
     ====================================================================== */
  function initHome() {
    var pills = $('#home-pills');
    pills.innerHTML = DATA.CATEGORIES.map(function (c) {
      return '<a class="pill" href="store.html' + (c.id === 'all' ? '' : '?category=' + c.id) + '">' + esc(c.label) + '</a>';
    }).join('');

    $('#featured-grid').innerHTML = DATA.PRODUCTS
      .filter(function (p) { return p.featured; })
      .map(UI.cardHtml).join('');
  }

  /* ======================================================================
     STORE
     ====================================================================== */
  function initStore() {
    var grid = $('#product-grid');
    var pills = $('#store-pills');
    var count = $('#result-count');
    var sortSel = $('#sort');
    var searchInput = $('#site-search');
    var params = new URLSearchParams(global.location.search);
    var validCats = DATA.CATEGORIES.map(function (c) { return c.id; });
    var validSorts = ['featured', 'price-asc', 'price-desc', 'rating', 'name'];

    var view = {
      category: validCats.indexOf(params.get('category')) !== -1 ? params.get('category') : 'all',
      q: (params.get('q') || '').trim(),
      sort: validSorts.indexOf(params.get('sort')) !== -1 ? params.get('sort') : 'featured'
    };

    pills.innerHTML = DATA.CATEGORIES.map(function (c) {
      return '<button type="button" class="pill" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.label) + '</button>';
    }).join('');

    function filtered() {
      var q = view.q.toLowerCase();
      var list = DATA.PRODUCTS.filter(function (p) {
        if (view.category !== 'all' && p.category !== view.category) return false;
        if (!q) return true;
        return (p.name + ' ' + p.description + ' ' + UI.categoryLabel(p.category)).toLowerCase().indexOf(q) !== -1;
      });
      var sorters = {
        'price-asc': function (a, b) { return a.price - b.price; },
        'price-desc': function (a, b) { return b.price - a.price; },
        'rating': function (a, b) { return b.rating - a.rating; },
        'name': function (a, b) { return a.name.localeCompare(b.name); }
      };
      if (sorters[view.sort]) list = list.slice().sort(sorters[view.sort]);
      return list;
    }

    function syncUrl() {
      var p = new URLSearchParams();
      if (view.category !== 'all') p.set('category', view.category);
      if (view.q) p.set('q', view.q);
      if (view.sort !== 'featured') p.set('sort', view.sort);
      var qs = p.toString();
      try { global.history.replaceState(null, '', 'store.html' + (qs ? '?' + qs : '')); } catch (e) { /* file:// in some browsers */ }
    }

    function render() {
      var list = filtered();
      pills.querySelectorAll('.pill').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === view.category));
      });
      sortSel.value = view.sort;

      var label = list.length + ' product' + (list.length === 1 ? '' : 's');
      count.innerHTML = label + (view.q
        ? ' for &ldquo;' + esc(view.q) + '&rdquo; <button type="button" class="chip" id="clear-search" aria-label="Clear search">&times; Clear</button>'
        : '');

      if (!list.length) {
        grid.innerHTML = view.q
          ? '<div class="empty-state"><h3>No products match &ldquo;' + esc(view.q) + '&rdquo;</h3><p>Try a different word or browse another category.</p><button type="button" class="btn" id="reset-filters">Show all products</button></div>'
          : '<div class="empty-state"><h3>New arrivals coming soon</h3><p>We are restocking this category. Check back shortly or browse something else.</p><button type="button" class="btn" id="reset-filters">Show all products</button></div>';
      } else {
        grid.innerHTML = list.map(UI.cardHtml).join('');
      }
      syncUrl();
    }

    pills.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]');
      if (!b) return;
      view.category = b.getAttribute('data-cat');
      render();
    });
    sortSel.addEventListener('change', function () { view.sort = sortSel.value; render(); });

    document.addEventListener('shopmega:search', function (e) { view.q = String(e.detail || '').trim(); render(); });

    document.addEventListener('click', function (e) {
      if (e.target.closest('#clear-search') || e.target.closest('#reset-filters')) {
        view.q = ''; view.category = 'all';
        if (searchInput) searchInput.value = '';
        render();
      }
    });

    $('#view-cart').addEventListener('click', function () { UI.openDrawer('cart'); });

    render();

    var wanted = params.get('product');
    if (wanted && State.getProduct(wanted)) UI.openQuickView(wanted);
  }

  /* ======================================================================
     CHECKOUT
     ====================================================================== */
  var DELIVERY = {
    same_day: { label: 'Same-Day Delivery', note: 'Anywhere around Lagos', fee: 3500, lagosOnly: true },
    standard: { label: 'Nationwide Delivery', note: 'Delivered in 2 to 5 working days', fee: 6500 },
    scheduled: { label: 'Scheduled Delivery', note: 'Choose the date that suits you', fee: 4500 },
    pickup: { label: 'Pickup Station', note: 'Collect from a Shopmega pickup station', fee: 1500 }
  };
  var PAYMENT = {
    pod: { label: 'Pay on Delivery', note: 'Only available in Lagos', lagosOnly: true },
    card: { label: 'Debit / Credit Card', note: 'Demo only: no card details are collected' },
    transfer: { label: 'Bank Transfer', note: 'Account details are shown after you place the order' }
  };
  var PROMOS = { SHOPMEGA10: 0.1 };
  var STATES = ['Abia', 'Abuja (FCT)', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'];

  function initCheckout() {
    var root = $('#checkout-root');
    var form, finished = false, selected = { delivery: 'standard', payment: 'transfer' };
    var promoCode = Storage.get('promo', '');
    if (!PROMOS[promoCode]) promoCode = '';

    function totals() {
      var subtotal = Cart.subtotal();
      var discount = promoCode ? Math.round(subtotal * PROMOS[promoCode]) : 0;
      var fee = DELIVERY[selected.delivery].fee;
      return { subtotal: subtotal, discount: discount, fee: fee, total: subtotal - discount + fee };
    }

    function ordersHtml() {
      var orders = State.Orders.all().slice(0, 5);
      if (!orders.length) return '';
      return '<section class="orders" aria-labelledby="orders-title"><h2 id="orders-title">Your recent orders</h2>' +
        orders.map(function (o) {
          var n = o.items.reduce(function (s, i) { return s + i.qty; }, 0);
          return '<div class="order-row"><strong>' + esc(o.id) + '</strong><span>' + new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
            ' &middot; ' + n + ' item' + (n === 1 ? '' : 's') + '</span><strong>' + UI.formatPrice(o.total) + '</strong></div>';
        }).join('') + '</section>';
    }

    function renderEmpty() {
      root.innerHTML = '<div class="empty-state" style="margin-top:2rem"><h3>Your cart is empty</h3><p>Add something you love, then come back to check out.</p><a class="btn" href="store.html">Continue shopping</a></div>' + ordersHtml();
    }

    function optionsHtml(group, map, name) {
      return Object.keys(map).map(function (key) {
        var o = map[key];
        return '<label class="option" data-opt="' + key + '">' +
          '<input type="radio" name="' + name + '" value="' + key + '"' + (selected[name] === key ? ' checked' : '') + '>' +
          '<span class="option__text"><strong>' + o.label + '</strong><span>' + o.note + '</span></span>' +
          (o.fee != null ? '<span class="option__price">' + UI.formatPrice(o.fee) + '</span>' : '') +
        '</label>';
      }).join('');
    }

    function buildForm() {
      var saved = Storage.get('profile', {});
      var tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
      root.innerHTML = '' +
        '<div class="checkout">' +
          '<form id="checkout-form" novalidate>' +
            '<section class="card-box" aria-labelledby="c1"><h2 id="c1">1. Contact &amp; delivery address</h2>' +
              '<div class="grid-2">' +
                field('name', 'Full name', 'text', 'name', saved.name) +
                field('email', 'Email', 'email', 'email', saved.email) +
              '</div>' +
              '<div class="grid-2">' +
                field('phone', 'Phone number', 'tel', 'tel', saved.phone, 'e.g. 0704 766 0582 or +234 704 766 0582') +
                field('city', 'City / Town', 'text', 'address-level2', saved.city) +
              '</div>' +
              field('address', 'Street address', 'text', 'street-address', saved.address) +
              '<div class="field" data-field="state"><label for="f-state">State</label>' +
                '<select id="f-state" name="state" autocomplete="address-level1" aria-describedby="e-state"><option value="">Select a state</option>' +
                STATES.map(function (s) { return '<option' + (saved.state === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
                '</select><span class="field__error" id="e-state"></span></div>' +
            '</section>' +
            '<section class="card-box" aria-labelledby="c2"><h2 id="c2">2. Delivery method</h2>' +
              '<fieldset><legend class="sr-only">Delivery method</legend><div id="delivery-options">' + optionsHtml('delivery', DELIVERY, 'delivery') + '</div></fieldset>' +
              '<div class="field" data-field="date" id="date-field" hidden><label for="f-date">Preferred delivery date</label>' +
                '<input id="f-date" name="date" type="date" min="' + tomorrow + '" aria-describedby="e-date"><span class="field__error" id="e-date"></span></div>' +
              '<p class="field__hint" id="delivery-hint"></p>' +
            '</section>' +
            '<section class="card-box" aria-labelledby="c3"><h2 id="c3">3. Payment method</h2>' +
              '<fieldset><legend class="sr-only">Payment method</legend><div id="payment-options">' + optionsHtml('payment', PAYMENT, 'payment') + '</div></fieldset>' +
              '<div class="field" data-field="notes"><label for="f-notes">Order notes (optional)</label><textarea id="f-notes" name="notes" style="min-height:5rem" placeholder="Anything we should know about your delivery?"></textarea></div>' +
              '<label class="option" style="align-items:center"><input type="checkbox" id="f-remember"' + (saved.name ? ' checked' : '') + '><span class="option__text"><strong>Remember my details on this device</strong></span></label>' +
            '</section>' +
          '</form>' +
          '<aside class="summary card-box" aria-labelledby="sum-title"><h2 id="sum-title">Order summary</h2>' +
            '<ul class="summary__items" id="summary-items"></ul>' +
            '<div class="promo"><label class="sr-only" for="promo-input">Promo code</label><input id="promo-input" placeholder="Promo code" value="' + esc(promoCode) + '" autocomplete="off"><button type="button" class="btn" id="promo-apply">Apply</button></div>' +
            '<p class="promo-msg" id="promo-msg" role="status"></p>' +
            '<div id="summary-totals"></div>' +
            '<button type="submit" form="checkout-form" class="btn btn--block" id="place-order" style="margin-top:1rem;height:3rem">Place order</button>' +
            '<p class="demo-note"><strong>Demo store.</strong> This is a portfolio project: no real payment is taken and nothing is sent to a server. Orders are saved in your browser only. Try the code <strong>SHOPMEGA10</strong> for 10% off.</p>' +
          '</aside>' +
        '</div>' + ordersHtml();
      form = $('#checkout-form');
      wire();
      refresh();
    }

    function field(name, label, type, auto, value, hint) {
      return '<div class="field" data-field="' + name + '"><label for="f-' + name + '">' + label + '</label>' +
        '<input id="f-' + name + '" name="' + name + '" type="' + type + '" autocomplete="' + auto + '" value="' + esc(value || '') + '" aria-describedby="e-' + name + '">' +
        (hint ? '<span class="field__hint">' + hint + '</span>' : '') +
        '<span class="field__error" id="e-' + name + '"></span></div>';
    }

    function isLagos() { return form.elements.state.value === 'Lagos'; }

    /* Disable options that don't apply outside Lagos and keep the choice valid. */
    function applyRules() {
      var lagos = isLagos();
      Object.keys(DELIVERY).forEach(function (k) {
        if (DELIVERY[k].lagosOnly) form.querySelector('[data-opt="' + k + '"] input').disabled = !lagos;
      });
      Object.keys(PAYMENT).forEach(function (k) {
        if (PAYMENT[k].lagosOnly) form.querySelector('[data-opt="' + k + '"] input').disabled = !lagos;
      });
      if (DELIVERY[selected.delivery].lagosOnly && !lagos) selected.delivery = 'standard';
      if (PAYMENT[selected.payment].lagosOnly && !lagos) selected.payment = 'transfer';
      form.elements.delivery.value = selected.delivery;
      form.elements.payment.value = selected.payment;
      $('#delivery-hint').textContent = lagos ? '' : 'Same-Day Delivery and Pay on Delivery are only available in Lagos.';
      $('#date-field').hidden = selected.delivery !== 'scheduled';
    }

    function renderSummary() {
      $('#summary-items').innerHTML = Cart.detailed().map(UI.lineItemHtml).join('');
      var t = totals();
      $('#summary-totals').innerHTML =
        '<div class="summary__line"><span>Subtotal</span><span>' + UI.formatPrice(t.subtotal) + '</span></div>' +
        (t.discount ? '<div class="summary__line summary__line--discount"><span>Promo (' + esc(promoCode) + ')</span><span>&minus;' + UI.formatPrice(t.discount) + '</span></div>' : '') +
        '<div class="summary__line"><span>Delivery</span><span>' + UI.formatPrice(t.fee) + '</span></div>' +
        '<div class="summary__line summary__line--total"><span>Total</span><span>' + UI.formatPrice(t.total) + '</span></div>';
    }

    function refresh() { applyRules(); renderSummary(); }

    /* ---------- validation ---------- */
    function setError(name, msg) {
      var wrap = form.querySelector('[data-field="' + name + '"]');
      if (!wrap) return;
      wrap.classList.toggle('has-error', !!msg);
      var err = wrap.querySelector('.field__error');
      if (err) err.textContent = msg || '';
      var inp = wrap.querySelector('input, select, textarea');
      if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }

    var RULES = {
      name: function (v) { return v.trim().split(/\s+/).length < 2 || v.trim().length < 5 ? 'Please enter your first and last name.' : ''; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address.'; },
      phone: function (v) { return /^(\+?234|0)[789]\d{9}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid Nigerian phone number.'; },
      city: function (v) { return v.trim().length < 2 ? 'Enter your city or town.' : ''; },
      address: function (v) { return v.trim().length < 6 ? 'Enter your full street address.' : ''; },
      state: function (v) { return v ? '' : 'Select your state.'; },
      date: function (v) {
        if (selected.delivery !== 'scheduled') return '';
        if (!v) return 'Pick a delivery date.';
        return new Date(v + 'T00:00:00') <= new Date(new Date().toDateString()) ? 'Choose a date after today.' : '';
      }
    };

    function validate() {
      var firstBad = null;
      Object.keys(RULES).forEach(function (name) {
        var el = form.elements[name];
        var msg = RULES[name](el.value);
        setError(name, msg);
        if (msg && !firstBad) firstBad = el;
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    }

    function wire() {
      form.addEventListener('input', function (e) {
        var n = e.target.name;
        if (RULES[n] && e.target.closest('.has-error')) setError(n, RULES[n](e.target.value));
      });
      form.addEventListener('focusout', function (e) {
        var n = e.target.name;
        if (RULES[n] && e.target.value) setError(n, RULES[n](e.target.value));
      });
      form.addEventListener('change', function (e) {
        if (e.target.name === 'delivery' || e.target.name === 'payment') selected[e.target.name] = e.target.value;
        if (e.target.name === 'state') setError('state', RULES.state(e.target.value));
        refresh();
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!Cart.count()) return;
        if (!validate()) { UI.toast('Please fix the highlighted fields', 'error'); return; }
        placeOrder();
      });

      $('#promo-apply').addEventListener('click', applyPromo);
      $('#promo-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });
    }

    function applyPromo() {
      var code = $('#promo-input').value.trim().toUpperCase();
      var msg = $('#promo-msg');
      if (!code) { promoCode = ''; Storage.remove('promo'); msg.textContent = ''; renderSummary(); return; }
      if (PROMOS[code]) {
        promoCode = code;
        Storage.set('promo', code);
        msg.textContent = 'Code applied: ' + Math.round(PROMOS[code] * 100) + '% off your items.';
        msg.className = 'promo-msg is-ok';
      } else {
        promoCode = '';
        Storage.remove('promo');
        msg.textContent = 'That code is not valid.';
        msg.className = 'promo-msg is-bad';
      }
      renderSummary();
    }

    function placeOrder() {
      var t = totals();
      var data = {
        name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim(), city: form.elements.city.value.trim(), state: form.elements.state.value
      };
      var order = {
        id: 'SM-' + Date.now().toString(36).toUpperCase().slice(-6) + Math.random().toString(36).slice(2, 4).toUpperCase(),
        createdAt: new Date().toISOString(),
        customer: data,
        delivery: { method: selected.delivery, label: DELIVERY[selected.delivery].label, date: selected.delivery === 'scheduled' ? form.elements.date.value : '' },
        payment: { method: selected.payment, label: PAYMENT[selected.payment].label },
        notes: form.elements.notes.value.trim(),
        promo: promoCode,
        items: Cart.detailed().map(function (i) { return { id: i.product.id, name: i.product.name, price: i.product.price, qty: i.qty, image: i.product.image }; }),
        subtotal: t.subtotal, discount: t.discount, deliveryFee: t.fee, total: t.total
      };
      State.Orders.add(order);
      if ($('#f-remember').checked) Storage.set('profile', data); else Storage.remove('profile');
      Storage.remove('promo');
      finished = true;
      Cart.clear();
      renderSuccess(order);
    }

    function renderSuccess(o) {
      var extra = o.payment.method === 'transfer'
        ? '<p style="margin-top:.75rem">Please transfer <strong>' + UI.formatPrice(o.total) + '</strong> using your order ID as the reference. (Demo: no real account details.)</p>' : '';
      root.innerHTML = '' +
        '<section class="success" aria-labelledby="ok-title">' +
          '<div class="success__icon" aria-hidden="true">&#10003;</div>' +
          '<h1 id="ok-title" tabindex="-1">Thank you, ' + esc(o.customer.name.split(' ')[0]) + '!</h1>' +
          '<p>Your order has been placed. A confirmation would be sent to <strong>' + esc(o.customer.email) + '</strong>.</p>' +
          '<div class="success__id">Order ' + esc(o.id) + '</div>' +
          '<div class="card-box"><h2>Order details</h2>' +
            o.items.map(function (i) { return '<div class="summary__line"><span>' + esc(i.name) + ' &times; ' + i.qty + '</span><span>' + UI.formatPrice(i.price * i.qty) + '</span></div>'; }).join('') +
            '<div class="summary__line"><span>Subtotal</span><span>' + UI.formatPrice(o.subtotal) + '</span></div>' +
            (o.discount ? '<div class="summary__line summary__line--discount"><span>Promo (' + esc(o.promo) + ')</span><span>&minus;' + UI.formatPrice(o.discount) + '</span></div>' : '') +
            '<div class="summary__line"><span>Delivery (' + esc(o.delivery.label) + ')</span><span>' + UI.formatPrice(o.deliveryFee) + '</span></div>' +
            '<div class="summary__line summary__line--total"><span>Total</span><span>' + UI.formatPrice(o.total) + '</span></div>' +
            '<p style="margin-top:1rem"><strong>Delivering to:</strong> ' + esc(o.customer.address) + ', ' + esc(o.customer.city) + ', ' + esc(o.customer.state) +
            (o.delivery.date ? ' on ' + esc(o.delivery.date) : '') + '<br><strong>Payment:</strong> ' + esc(o.payment.label) + '</p>' + extra +
          '</div>' +
          '<div class="success__actions"><a class="btn" href="store.html">Continue shopping</a><button type="button" class="btn btn--ghost" onclick="window.print()">Print receipt</button></div>' +
        '</section>';
      global.scrollTo(0, 0);
      var h = $('#ok-title'); if (h) h.focus();
    }

    /* Re-render when the cart changes (e.g. quantity edited in the summary or cart drawer). */
    function sync() {
      if (finished) return;
      if (!Cart.count()) { renderEmpty(); return; }
      if (!$('#checkout-form')) { buildForm(); return; }
      renderSummary();
    }

    if (Cart.count()) buildForm(); else renderEmpty();
    State.subscribe(sync);
  }

  /* ======================================================================
     CONTACT
     ====================================================================== */
  function initContact() {
    var OWNER_WHATSAPP = '2347047660582';
    var OWNER_EMAIL = 'heisomegaboy@gmail.com';

    function setErr(form, name, msg) {
      var wrap = form.querySelector('[data-field="' + name + '"]');
      wrap.classList.toggle('has-error', !!msg);
      wrap.querySelector('.field__error').textContent = msg || '';
      wrap.querySelector('input, textarea').setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    function saveMessage(entry) {
      var all = Storage.get('messages', []);
      entry.createdAt = new Date().toISOString();
      all.unshift(entry);
      Storage.set('messages', all.slice(0, 50));
    }

    var wa = $('#whatsapp-form');
    wa.addEventListener('submit', function (e) {
      e.preventDefault();
      var num = wa.elements.number.value.replace(/[\s-]/g, '');
      var msg = wa.elements.message.value.trim();
      var e1 = /^(\+?234|0)[789]\d{9}$/.test(num) ? '' : 'Enter a valid Nigerian WhatsApp number.';
      var e2 = msg.length < 5 ? 'Please type a short message (at least 5 characters).' : '';
      setErr(wa, 'number', e1); setErr(wa, 'message', e2);
      if (e1 || e2) { (e1 ? wa.elements.number : wa.elements.message).focus(); return; }
      saveMessage({ type: 'whatsapp', number: num, message: msg });
      var text = 'Hello Shopmega, ' + msg + '\n\nMy WhatsApp number: ' + num;
      global.open('https://wa.me/' + OWNER_WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      UI.toast('Opening WhatsApp with your message');
      wa.reset();
    });

    var em = $('#email-form');
    em.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = em.elements.name.value.trim();
      var msg = em.elements.message.value.trim();
      var e1 = name.length < 2 ? 'Please enter your name.' : '';
      var e2 = msg.length < 10 ? 'Please type your message (at least 10 characters).' : '';
      setErr(em, 'name', e1); setErr(em, 'message', e2);
      if (e1 || e2) { (e1 ? em.elements.name : em.elements.message).focus(); return; }
      saveMessage({ type: 'email', name: name, message: msg });
      var subject = 'Message from ' + name + ' via Shopmega';
      global.location.href = 'mailto:' + OWNER_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(msg + '\n\n' + name);
      UI.toast('Opening your email app');
      em.reset();
    });
  }

  /* ---------- boot ---------- */
  var boot = { home: initHome, store: initStore, checkout: initCheckout, contact: initContact }[page];
  if (boot) boot();
})(window);
