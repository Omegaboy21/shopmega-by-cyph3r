/* Safe localStorage wrapper.
   Falls back to in-memory storage when localStorage is blocked
   (private mode, disabled cookies, file:// restrictions, quota errors). */
(function (global) {
  'use strict';

  var PREFIX = 'shopmega:';
  var memory = {};

  var available = (function () {
    try {
      var k = '__shopmega_test__';
      localStorage.setItem(k, k);
      localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  })();

  function get(key, fallback) {
    try {
      var raw = available ? localStorage.getItem(PREFIX + key) : memory[key];
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    var raw = JSON.stringify(value);
    try {
      if (available) localStorage.setItem(PREFIX + key, raw);
      else memory[key] = raw;
    } catch (e) {
      memory[key] = raw;
    }
  }

  function remove(key) {
    try {
      if (available) localStorage.removeItem(PREFIX + key);
    } catch (e) { /* ignore */ }
    delete memory[key];
  }

  global.ShopmegaStorage = { get: get, set: set, remove: remove, available: available, PREFIX: PREFIX };
})(window);
