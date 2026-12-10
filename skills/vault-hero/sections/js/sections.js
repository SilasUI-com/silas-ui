

(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a-menue]');
    if (b) { var s = b.closest('.a-shell'); var o = s.toggleAttribute('data-a-offen'); b.setAttribute('aria-expanded', String(o)); return; }
    b = e.target.closest('[data-a-schmal-knopf]');
    if (b) { b.closest('.a-shell').toggleAttribute('data-a-schmal'); return; }
    b = e.target.closest('[role=tab]');
    if (b && b.closest('[data-s-reiter]')) { waehle(b); return; }
    b = e.target.closest('[data-s-zeitraum] button[data-zeitraum]');
    if (b) { var z = b.closest('[data-s-zeitraum]'); z.setAttribute('data-s-zeitraum', b.dataset.zeitraum);
      z.querySelectorAll('button[data-zeitraum]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target.closest && e.target.closest('[data-s-reiter] [role=tab]'); if (!t) return;
    var l = Array.prototype.slice.call(t.parentNode.querySelectorAll('[role=tab]')), i = l.indexOf(t);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = l[(i + (e.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length]; n.focus(); waehle(n); }
  });
  function waehle(tab) {
    var liste = tab.closest('[role=tablist]');
    liste.querySelectorAll('[role=tab]').forEach(function (x) { var an = x === tab; x.setAttribute('aria-selected', String(an)); x.tabIndex = an ? 0 : -1;
      var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !an; });
  }
})();

(function () {
  function rand(r) { var max = r.scrollWidth - r.clientWidth; r.toggleAttribute('data-s-mehr', max > 2 && r.scrollLeft < max - 2); r.toggleAttribute('data-s-gerollt', r.scrollLeft > 2); }
  function alle() { document.querySelectorAll('.s20-rahmen').forEach(rand); }
  document.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('s20-rahmen')) rand(e.target); }, true);
  addEventListener('resize', alle); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alle); else alle();
})();

(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-s-filter] button.k-chip[data-s-tag]'); if (!b) return;
    var g = b.closest('[data-s-filter]'), liste = document.querySelector(g.getAttribute('data-s-filter')); if (!liste) return;
    var tag = b.getAttribute('data-s-tag');
    g.querySelectorAll('button.k-chip[data-s-tag]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    Array.prototype.forEach.call(liste.children, function (el) { el.hidden = !!tag && el.getAttribute('data-s-tag') !== tag; });
  });
})();
