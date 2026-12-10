

(function () {
  var K = window.K = window.K || {};
  function mehr(box) {
    var n = parseInt(box.getAttribute('data-mehr'), 10), kids = Array.prototype.slice.call(box.children);
    if (!(n > 0) || kids.length < n + 2) return;
    kids.slice(n).forEach(function (k) { k.classList.add('is-mehr-weg'); });
    box.classList.add('is-gekuerzt');
    var wrap = document.createElement('div'); wrap.className = 'm-mehr';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'k-btn k-btn--secondary';
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = (box.getAttribute('data-mehr-text') || 'Show more') + ' (' + (kids.length - n) + ')' +
      ' <svg class="k-icon k-btn__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    wrap.appendChild(b);

    var anchor = box.tagName === 'TBODY' ? box.closest('table') : box;
    anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    b.addEventListener('click', function () {
      box.classList.remove('is-gekuerzt');
      kids.slice(n).forEach(function (k) { k.classList.remove('is-mehr-weg'); if (K.show && k.hasAttribute('hidden')) K.show(k); });
      b.setAttribute('aria-expanded', 'true');
      if (K.hide) K.hide(wrap); else wrap.hidden = true;
    });
  }
  function init() { document.querySelectorAll('[data-mehr]').forEach(mehr); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-k-periode]');
    if (p) {
      var sec = p.closest('[data-periode]'); if (!sec) return;
      sec.setAttribute('data-periode', p.dataset.kPeriode);
      p.parentNode.querySelectorAll('[data-k-periode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === p)); });
      return;
    }
    var w = e.target.closest('[data-k-weg]');
    if (w) { var bar = w.closest('.m-s1__bar'); if (bar) { bar.hidden = true; try { sessionStorage.setItem('k-s1-' + (bar.id || ''), '1'); } catch (x) {} } return; }
    var n = e.target.closest('[data-k-schritt]');
    if (n) {
      var box = n.closest('[data-k-karussell]'); var track = box && box.querySelector('.m-s11__spur'); if (!track) return;
      var item = track.firstElementChild; var step = item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
      track.scrollBy({ left: (n.dataset.kSchritt === 'vor' ? 1 : -1) * step, behavior: reduce ? 'auto' : 'smooth' });
    }
  });

  function karussell(box) {
    var track = box.querySelector('.m-s11__spur'), zahl = box.querySelector('.m-s11__zahl');
    var prev = box.querySelector('[data-k-schritt="zurueck"]'), next = box.querySelector('[data-k-schritt="vor"]');
    var items = Array.prototype.slice.call(track.children);
    function upd() {
      var x = track.scrollLeft, i = 0, best = Infinity;
      items.forEach(function (it, k) { var d = Math.abs(it.offsetLeft - track.offsetLeft - x); if (d < best) { best = d; i = k; } });
      var max = track.scrollWidth - track.clientWidth;
      if (zahl) zahl.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
      if (prev) prev.disabled = x <= 2;
      if (next) next.disabled = x >= max - 2;
    }
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(upd, 60); }, { passive: true });
    addEventListener('resize', upd); upd();
  }

  function kapitel(box) {
    var kaps = Array.prototype.slice.call(box.querySelectorAll('[data-k-kapitel]'));
    var bilder = Array.prototype.slice.call(box.querySelectorAll('[data-k-bild]'));
    if (!('IntersectionObserver' in window) || !kaps.length) return;
    function wahl(id) {
      kaps.forEach(function (k) { k.classList.toggle('is-on', k.dataset.kKapitel === id); });
      bilder.forEach(function (b) {
        var on = b.dataset.kBild === id; if (on === !b.hidden) return;
        if (on) { b.hidden = false; if (window.K && K.play && b.hasAttribute('data-k-play')) { b.removeAttribute('data-k-played'); K.play(b); } } else { b.hidden = true; }
      });
    }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) wahl(e.target.dataset.kKapitel); }); }, { rootMargin: '-45% 0px -45% 0px' });
    kaps.forEach(function (k) { io.observe(k); });
  }

  function inhalt(nav) {
    var d = nav.querySelector('details'); if (d && matchMedia('(max-width: 767px)').matches) d.open = false;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var ziele = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; links.forEach(function (a) { if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); });
    }, { rootMargin: '0px 0px -70% 0px' });
    ziele.forEach(function (z) { io.observe(z); });
  }

  function init() {
    document.querySelectorAll('.m-s1__bar[id]').forEach(function (b) { try { if (sessionStorage.getItem('k-s1-' + b.id)) b.hidden = true; } catch (x) {} });
    document.querySelectorAll('[data-k-karussell]').forEach(karussell);
    document.querySelectorAll('[data-k-kapitel-box]').forEach(kapitel);
    document.querySelectorAll('[data-k-inhalt]').forEach(inhalt);

    document.querySelectorAll('.m-s20__scroll:not([data-k-eng-zeile])').forEach(function (e) { e.setAttribute('data-k-eng-zeile', 'tbody td, tbody th'); if (window.K && K.eng) K.eng(e); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
