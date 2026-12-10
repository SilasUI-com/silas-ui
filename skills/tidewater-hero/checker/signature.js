

(function () {
  'use strict';
  function fnv(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
  function tok(e) {
    var c = Array.prototype.filter.call(e.classList || [], function (x) { return !/^(is-|js-|has-)/.test(x) && x.indexOf('--') < 0; }).sort().join('.');
    return e.tagName.toLowerCase() + (c ? '.' + c : '');
  }
  var WEG = /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK|META)$/;
  window.__pruefSignatur = function (root) {
    var set = {}, n = 0;
    function add(s) { set[fnv(s)] = 1; }
    function lauf(e, p1, p2) {
      if (WEG.test(e.tagName)) return;
      var t = tok(e); n++;
      add(t); add(p1 + '>' + t); add(p2 + '>' + p1 + '>' + t);
      if (e.tagName.toLowerCase() === 'svg') return;
      var vor = '^';
      for (var k = e.firstElementChild; k; k = k.nextElementSibling) {
        if (WEG.test(k.tagName)) continue;
        add(t + ':' + vor + '+' + tok(k)); vor = tok(k);
        lauf(k, t, p1);
      }
    }
    lauf(root, '#', '#');
    return { n: n, h: Object.keys(set).sort() };
  };

  window.__pruefAnteil = function (a, b, df, N, bau, bf, ger) {

    var i = 0, j = 0, s = 0, t = 0;
    function w(h) { var x = Math.log((N + 1) / ((df[h] || 0) + 1)); return bau && bau[h] ? x * bf : x; }
    for (; i < a.length; i++) {
      var wa = w(a[i]); t += wa;
      if (ger && ger[a[i]]) continue;
      while (j < b.length && b[j] < a[i]) j++;
      if (j < b.length && b[j] === a[i]) s += wa;
    }
    return t ? s / t : 0;
  };

  window.__pruefGeruest = function (root, rahmen) {
    var c = root.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll('[data-grafik]'), function (g) { while (g.firstChild) g.removeChild(g.firstChild); });
    function m(e) { return Array.prototype.some.call(e.classList || [], function (x) { return /^m-/.test(x); }); }
    if (rahmen) (function lauf(e) {
      for (var k = e.firstElementChild; k; k = k.nextElementSibling) { if (m(k)) lauf(k); else while (k.firstChild) k.removeChild(k.firstChild); }
    })(c);
    return window.__pruefSignatur(c);
  };
  window.__pruefJaccard = function (a, b) {
    var i = 0, j = 0, s = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { s++; i++; j++; } else if (a[i] < b[j]) i++; else j++; }
    var u = a.length + b.length - s; return u ? s / u : 0;
  };
})();
