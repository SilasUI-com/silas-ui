

(function () {
  var S = window.__PRUEF_NUR, d = document;
  if (!S || !window.__PRUEF_TEIL) return;
  if (window.__PRUEF_PROBE) d.querySelectorAll('.k-demo').forEach(function (f) {
    var z = f.querySelector('[data-katalog~="zelle"]'); if (z) z.setAttribute('data-pruef-probe', '');
  });
  var A; try { A = [].slice.call(d.querySelectorAll(S)); } catch (e) { return; }
  A = A.filter(function (k) { return !(k.parentElement && k.parentElement.closest(S)); });
  if (!A.length) return;
  var K = new Set(); A.forEach(function (k) { for (var e = k; e; e = e.parentElement) K.add(e); });
  var n = 0;
  A.forEach(function (k) {
    for (var e = k; e && e !== d.body && e.parentElement; e = e.parentElement) {
      [].forEach.call(e.parentElement.children, function (s) {
        if (K.has(s) || s.hasAttribute('data-pruef-aus') || /^(SCRIPT|STYLE|LINK|TEMPLATE|META|NOSCRIPT)$/.test(s.tagName)) return;
        if (s.tagName.toLowerCase() === 'svg' && s.querySelector('symbol,defs') && !s.querySelector(':scope > :not(symbol):not(defs)')) return;
        s.setAttribute('data-pruef-aus', ''); n++;
      });
    }
  });
  var st = d.createElement('style'); st.textContent = '[data-pruef-aus]{display:none!important}'; d.head.appendChild(st);
  d.documentElement.setAttribute('data-pruef-teil', A.length + ' Bereiche, ' + n + ' Nachbarn ausgeblendet');
})();
