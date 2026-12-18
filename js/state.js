/* Shopmega state: cart, wishlist and orders, persisted in localStorage.
   Components subscribe to changes with State.subscribe(fn). */
(function (global) {
  'use strict';

  var Storage = global.ShopmegaStorage;
  var PRODUCTS = global.ShopmegaData.PRODUCTS;
  var MAX_QTY = 10;
  var listeners = [];

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  function getProduct(id) { return byId[id] || null; }

  /* ---- loading (and sanitising anything that was stored by an older version) ---- */
  function loadCart() {
    var raw = Storage.get('cart', []);
    if (!Array.isArray(raw)) return [];
    return raw
      .filter(function (i) { return i && byId[i.id]; })
      .map(function (i) { return { id: i.id, qty: clampQty(i.qty) }; });
  }
  function loadWishlist() {
    var raw = Storage.get('wishlist', []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (id) { return byId[id]; });
  }
  function clampQty(n) {
    n = parseInt(n, 10);
    if (isNaN(n) || n < 1) return 1;
    return Math.min(n, MAX_QTY);
  }

  var cart = loadCart();
  var wishlist = loadWishlist();

  function emit() {
    listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }
  function subscribe(fn) { listeners.push(fn); }

  /* ---- cart ---- */
  var Cart = {
    max: MAX_QTY,
    items: function () { return cart.slice(); },
    detailed: function () {
      return cart.map(function (i) {
        var p = byId[i.id];
        return { product: p, qty: i.qty, lineTotal: p.price * i.qty };
      });
    },
    count: function () { return cart.reduce(function (s, i) { return s + i.qty; }, 0); },
    subtotal: function () {
      return cart.reduce(function (s, i) { return s + byId[i.id].price * i.qty; }, 0);
    },
    qtyOf: function (id) {
      var f = cart.filter(function (i) { return i.id === id; })[0];
      return f ? f.qty : 0;
    },
    add: function (id, qty) {
      if (!byId[id]) return false;
      qty = clampQty(qty || 1);
      var found = cart.filter(function (i) { return i.id === id; })[0];
      if (found) found.qty = Math.min(found.qty + qty, MAX_QTY);
      else cart.push({ id: id, qty: qty });
      save();
      return true;
    },
    setQty: function (id, qty) {
      var found = cart.filter(function (i) { return i.id === id; })[0];
      if (!found) return;
      if (qty < 1) return Cart.remove(id);
      found.qty = clampQty(qty);
      save();
    },
    remove: function (id) {
      cart = cart.filter(function (i) { return i.id !== id; });
      save();
    },
    clear: function () { cart = []; save(); }
  };

  /* ---- wishlist ---- */
  var Wishlist = {
    ids: function () { return wishlist.slice(); },
    has: function (id) { return wishlist.indexOf(id) !== -1; },
    count: function () { return wishlist.length; },
    toggle: function (id) {
      if (!byId[id]) return false;
      var i = wishlist.indexOf(id);
      if (i === -1) wishlist.push(id); else wishlist.splice(i, 1);
      save();
      return i === -1;
    },
    remove: function (id) {
      wishlist = wishlist.filter(function (x) { return x !== id; });
      save();
    }
  };

  /* ---- orders ---- */
  var Orders = {
    all: function () {
      var o = Storage.get('orders', []);
      return Array.isArray(o) ? o : [];
    },
    add: function (order) {
      var all = Orders.all();
      all.unshift(order);
      Storage.set('orders', all.slice(0, 20));
    }
  };

  function save() {
    Storage.set('cart', cart);
    Storage.set('wishlist', wishlist);
    emit();
  }

  /* Keep several open tabs in sync. */
  global.addEventListener('storage', function (e) {
    if (e.key === Storage.PREFIX + 'cart' || e.key === Storage.PREFIX + 'wishlist') {
      cart = loadCart();
      wishlist = loadWishlist();
      emit();
    }
  });

  global.ShopmegaState = {
    getProduct: getProduct,
    Cart: Cart,
    Wishlist: Wishlist,
    Orders: Orders,
    subscribe: subscribe
  };
})(window);
