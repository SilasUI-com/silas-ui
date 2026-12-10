

(function () {
  'use strict';
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(mq && mq.matches); }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function each(sel, scope, fn) { Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn); }

  function setupReplay(root) {
    if (window.kGrafik && window.kGrafik.replay) return;
    root.addEventListener('k:change', function (e) {
      var list = e.target;
      if (!list || !list.querySelectorAll || reduced()) return;
      var tab = list.querySelectorAll('[role="tab"]')[e.detail ? e.detail.index : 0];
      var id = tab && tab.getAttribute('aria-controls');
      var scope = list.closest('section') || document;
      var panel = id ? (scope.querySelector('[id="' + id + '"]') || document.getElementById(id)) : null;
      if (!panel) return;
      var boxes = panel.matches('[data-k-play]') ? [panel] : Array.prototype.slice.call(panel.querySelectorAll('[data-k-play]'));
      if (!boxes.length) return;
      if (list._mReplay) cancelAnimationFrame(list._mReplay);
      boxes.forEach(function (box) { box.classList.remove('is-in'); });
      list._mReplay = requestAnimationFrame(function () {
        list._mReplay = requestAnimationFrame(function () {
          list._mReplay = 0;
          boxes.forEach(function (box) { box.classList.add('is-in'); });
        });
      });
    });
  }

  function setupShowcase(box) {

    var tabs = Array.prototype.slice.call(box.querySelectorAll('[data-m-target]'));
    var pool = Array.prototype.slice.call(box.querySelectorAll('[data-m-item], .m-t9__item'));
    var items = tabs.map(function (t, i) {
      var sel = t.getAttribute('data-m-target'), el = null;
      try { el = sel ? box.querySelector(sel) : null; } catch (err) { el = null; }
      return el || pool[i] || null;
    });
    items = items.map(function (el, i) { return items.indexOf(el) !== i && pool[i] ? pool[i] : el; });
    if (!tabs.length || items.some(function (x) { return !x; })) return;
    var current = -1, lock = 0, raf = 0;

    function mark(i) {
      if (i === current) return;
      current = i;
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
    }
    function measure() {
      raf = 0;
      var line = window.innerHeight * 0.4, best = 0;
      items.forEach(function (el, i) { if (el.getBoundingClientRect().top <= line) best = i; });
      var r = items[best].getBoundingClientRect();
      var next = items[best + 1] ? items[best + 1].getBoundingClientRect().top : r.bottom;
      var p = Math.max(0, Math.min(1, (line - r.top) / Math.max(1, next - r.top)));
      tabs.forEach(function (t, j) { t.style.setProperty('--m-progress', j < best ? '1' : j === best ? p.toFixed(3) : '0'); });
      if (Date.now() < lock) return;
      mark(best);
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(measure); }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        mark(i);
        lock = Date.now() + (reduced() ? 0 : 900);
        items[i].scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
      });
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    if ('onscrollend' in window) window.addEventListener('scrollend', function () { lock = 0; onScroll(); });
    measure();
  }

  ready(function () {
    setupReplay(document);
    each('[data-m-showcase]', document, setupShowcase);
  });
})();
