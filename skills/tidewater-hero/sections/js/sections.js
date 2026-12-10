

document.addEventListener('click', function (ev) {
  var b = ev.target.closest && ev.target.closest('[data-m-dismiss]'); if (!b) return;
  var bar = b.closest('.m-announce'); if (bar) bar.hidden = true;
});

(function () {
  function run(f) {
    var fn = window[f.getAttribute('data-m-calc')], out = f.querySelector('[data-m-calc-out]'); if (typeof fn !== 'function' || !out) return;
    var v = {}; Array.prototype.forEach.call(f.elements, function (e) { if (!e.name) return; var n = parseFloat(e.value); v[e.name] = isNaN(n) ? e.value : n; });
    var r = fn(v); if (r != null) out.textContent = r;
  }
  function start() { document.querySelectorAll('form[data-m-calc]').forEach(function (f) { f.addEventListener('input', function () { run(f); }); f.addEventListener('change', function () { run(f); }); run(f); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
