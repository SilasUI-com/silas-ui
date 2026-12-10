

(function () {
  var root = document.documentElement; root.classList.add('k-js');

  document.querySelectorAll('img[data-k-laden]').forEach(function (img) { var da = function () { img.classList.add('is-da'); }; if (img.complete && img.naturalWidth) da(); else { img.addEventListener('load', da, { once: true }); img.addEventListener('error', da, { once: true }); } });
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var q = null; try { q = new URLSearchParams(location.search).get('modus'); } catch (e) {}
  var m = (q === 'hell' || q === 'dunkel') ? q : null;
  if (!m) { try { m = localStorage.getItem('k-modus'); } catch (e) {} }
  if (m !== 'hell' && m !== 'dunkel') m = root.getAttribute('data-modus');
  if (m !== 'hell' && m !== 'dunkel') m = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dunkel' : 'hell';
  root.setAttribute('data-modus', m);
  function sync() { var cur = root.getAttribute('data-modus'); document.querySelectorAll('[data-k-modus]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kModus === cur)); }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-k-modus]'); if (!b) return;
    root.setAttribute('data-modus', b.dataset.kModus); try { localStorage.setItem('k-modus', b.dataset.kModus); } catch (e2) {} sync();
  });

  var GLYPHS = '#%&*+=-/<>01ABCDEFGHJKLMNPRSTUVXYZ';
  function scramble(el) {
    if (el.dataset.kDone) return; el.dataset.kDone = '1';
    var txt = el.textContent, dur = parseFloat(getComputedStyle(root).getPropertyValue('--dur-scramble')) || 700;
    if (still || dur <= 0) return;
    el.setAttribute('aria-label', txt); var t0 = performance.now();
    (function tick(now) {
      var p = Math.min(1, (now - t0) / dur), fixed = Math.floor(p * txt.length), out = '';
      for (var i = 0; i < txt.length; i++) out += (i < fixed || txt[i] === ' ') ? txt[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = out; if (p < 1) requestAnimationFrame(tick); else el.textContent = txt;
    })(t0);
  }

  function start() {
    sync();
    var items = document.querySelectorAll('[data-k-reveal],[data-k-scramble]');

    var plays = document.querySelectorAll('[data-k-play]');
    plays.forEach(function (p) { p.querySelectorAll('[data-reveal]').forEach(function (r, i) { if (!r.style.getPropertyValue('--k-i')) r.style.setProperty('--k-i', i); }); });
    if ('IntersectionObserver' in window) {
      var po = new IntersectionObserver(function (es) { es.forEach(function (en) { var p = en.target; p.classList.toggle('is-play', en.isIntersecting);
        if (en.isIntersecting && !p.classList.contains('is-in')) { p.classList.add('is-in'); p.querySelectorAll('[data-reveal]').forEach(function (r) { r.classList.add('is-in'); }); } }); }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
      plays.forEach(function (p) { po.observe(p); });
    } else plays.forEach(function (p) { p.classList.add('is-in', 'is-play'); p.querySelectorAll('[data-reveal]').forEach(function (r) { r.classList.add('is-in'); }); });

    document.querySelectorAll('[data-k-stagger]').forEach(function (p) { Array.prototype.forEach.call(p.children, function (c, i) { c.style.setProperty('--k-i', i); }); });
    function show(el) { if (el.hasAttribute('data-k-scramble')) scramble(el); else el.classList.add('is-in'); }
    if (!('IntersectionObserver' in window)) { items.forEach(show); }
    else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
      items.forEach(function (el) { io.observe(el); });
    }

    var zs = (still || !(window.matchMedia && matchMedia('(min-width: 1024px)').matches)) ? [] : document.querySelectorAll('.k-stage[data-k-zoom]');
    if (zs.length) { var z = function () { zs.forEach(function (st) { var r = st.getBoundingClientRect(), vh = innerHeight, p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.55))); st.style.setProperty('--k-zoom', (0.92 + 0.08 * p).toFixed(4)); }); }; z(); addEventListener('scroll', z, { passive: true }); addEventListener('resize', z); }

    var h = document.querySelector('.k-header');
    if (h) { var f = function () { h.classList.toggle('is-scrolled', window.scrollY > 8); }; f(); addEventListener('scroll', f, { passive: true }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  var open = null, timer = 0;

  function dur(p) { return Math.max.apply(null, getComputedStyle(p).transitionDuration.split(',').map(function (t) { return parseFloat(t) * (/ms/.test(t) ? 1 : 1000) || 0; })); }
  function panel(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }
  function show(btn) {
    if (open && open !== btn) hide(open);
    var p = panel(btn); if (!p) return; clearTimeout(timer);
    btn.setAttribute('aria-expanded', 'true'); p.classList.add('is-open'); requestAnimationFrame(function () { p.classList.add('is-shown'); }); open = btn;
  }
  function hide(btn) {
    var p = panel(btn); if (!p) return; btn.setAttribute('aria-expanded', 'false'); p.classList.remove('is-shown');
    setTimeout(function () { if (btn.getAttribute('aria-expanded') === 'false') p.classList.remove('is-open'); }, dur(p));
    if (open === btn) open = null;
  }
  function start() {
    var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.querySelectorAll('.k-navlink[aria-controls]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function (e) { e.preventDefault(); btn.getAttribute('aria-expanded') === 'true' ? hide(btn) : show(btn); });
      if (fine) {
        var item = btn.closest('.k-navitem') || btn.parentNode;
        item.addEventListener('mouseenter', function () { show(btn); });
        item.addEventListener('mouseleave', function () { timer = setTimeout(function () { hide(btn); }, 120); });
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { var b = open; hide(b); b.focus(); } });
    document.addEventListener('click', function (e) { if (open && !e.target.closest('.k-navitem')) hide(open); });
    document.querySelectorAll('.k-burger[aria-controls]').forEach(function (b) {
      var s = document.getElementById(b.getAttribute('aria-controls')); if (!s) return; b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(on));
        if (on) { var hd = b.closest('.k-header'); if (hd) s.style.setProperty('--sheet-top', Math.max(0, hd.getBoundingClientRect().bottom) + 'px'); s.classList.add('is-open'); requestAnimationFrame(function () { s.classList.add('is-shown'); }); document.documentElement.style.overflow = 'hidden'; }
        else { s.classList.remove('is-shown'); setTimeout(function () { s.classList.remove('is-open'); }, dur(s)); document.documentElement.style.overflow = ''; }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  function setup(box) {
    var KEY = 'k-consent', ver = box.getAttribute('data-k-consent-version') || '1';
    var opts = box.querySelector('.k-consent__options'), checks = box.querySelectorAll('input[type=checkbox][name]');
    function lesen() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
    function melden(v) {
      var an = Object.keys(v.choice || {}).filter(function (k) { return v.choice[k]; });
      document.documentElement.setAttribute('data-k-consent', an.length ? an.join(' ') : 'necessary');
      document.dispatchEvent(new CustomEvent('k-consent', { detail: v }));
    }
    function zeigen() { var v = lesen(); Array.prototype.forEach.call(checks, function (c) { c.checked = !!(v && v.choice && v.choice[c.name]); }); box.hidden = false; }
    function speichern(art) {
      var wahl = {};
      Array.prototype.forEach.call(checks, function (c) { if (!c.disabled) wahl[c.name] = art === 'accept' ? true : art === 'reject' ? false : c.checked; });
      var v = { choice: wahl, time: new Date().toISOString(), version: ver };
      try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
      if (box.contains(document.activeElement)) document.activeElement.blur();
      box.hidden = true; if (opts) opts.hidden = true; melden(v);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k-consent-act]'); if (!b) return;
      var a = b.getAttribute('data-k-consent-act');
      if (a === 'settings') { if (!opts) return; opts.hidden = !opts.hidden; b.setAttribute('aria-expanded', String(!opts.hidden)); if (!opts.hidden) { var f = opts.querySelector('input:not([disabled])'); if (f) f.focus(); } return; }
      speichern(a);
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('[data-k-consent-open]')) return; e.preventDefault(); zeigen(); var f = box.querySelector('button'); if (f) f.focus(); });
    var v = lesen(); if (v && v.version === ver) { box.hidden = true; melden(v); } else zeigen();
  }
  function start() { document.querySelectorAll('.k-consent').forEach(setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  function tabs(list) {
    var tabsEls = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')); if (!tabsEls.length) return;
    function pick(t, focus) {
      tabsEls.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (focus) t.focus();
    }
    var cur = tabsEls.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0] || tabsEls[0]; pick(cur);
    var auto = parseInt(list.dataset.kAuto || '0', 10), iv = 0;
    function stop() { clearInterval(iv); iv = 0; }
    list.addEventListener('click', function (e) { var t = e.target.closest('[role="tab"]'); if (t) { stop(); pick(t); } });
    list.addEventListener('keydown', function (e) {
      var i = tabsEls.indexOf(document.activeElement); if (i < 0) return;
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabsEls.length - 1 : null;
      if (n === null) return; e.preventDefault(); stop(); pick(tabsEls[(n + tabsEls.length) % tabsEls.length], true);
    });
    if (auto > 0 && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      iv = setInterval(function () { var i = tabsEls.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; }); pick(tabsEls[(i + 1) % tabsEls.length]); }, auto);
    }
  }
  function sw(box) {
    var slides = box.querySelectorAll('[data-k-slide]'), i = 0, wrap = box.parentNode, count = wrap.querySelector('[data-k-count]'), dots;
    function go(n) { i = (n + slides.length) % slides.length; slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
      if (dots) Array.prototype.forEach.call(dots.children, function (b, k) { b.setAttribute('aria-current', String(k === i)); });
      if (count) count.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0'); }
    dots = wrap.querySelector('.k-dots');
    if (dots) { dots.innerHTML = ''; slides.forEach(function (s, k) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show ' + (k + 1)); b.addEventListener('click', function () { go(k); }); dots.appendChild(b); }); }
    var p = wrap.querySelector('[data-k-prev]'), nx = wrap.querySelector('[data-k-next]');
    if (p) p.addEventListener('click', function () { go(i - 1); }); if (nx) nx.addEventListener('click', function () { go(i + 1); });
    go(0);
  }

  function acc(d) {
    var sum = d.querySelector('summary'), body = d.querySelector('.k-acc__body'); if (!sum || !body) return;
    sum.addEventListener('click', function (e) {
      var ms = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dur-accordion')) || 0; if (!ms || !body.animate) return;
      e.preventDefault();
      if (!d.open) { d.open = true; var h = body.offsetHeight; body.animate([{ height: '0px' }, { height: h + 'px' }], { duration: ms, easing: 'ease-in-out' }); }
      else { var h2 = body.offsetHeight; var a = body.animate([{ height: h2 + 'px' }, { height: '0px' }], { duration: ms, easing: 'ease-in-out' }); a.onfinish = function () { d.open = false; }; }
    });
  }
  function start() { document.querySelectorAll('[role="tablist"]').forEach(tabs); document.querySelectorAll('.k-switch').forEach(sw); document.querySelectorAll('details.k-acc').forEach(acc); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-k-billing] [data-k-period]'); if (!b) return;
    var scope = b.closest('[data-k-prices]') || document, p = b.getAttribute('data-k-period');
    scope.querySelectorAll('[data-month][data-year]').forEach(function (el) { el.textContent = el.getAttribute('data-' + p); });
  });
})();

(function () {
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-k-open]');
    if (o) { var d = document.getElementById(o.getAttribute('data-k-open')); if (d && d.showModal && !d.open) { e.preventDefault(); d.showModal(); } return; }
    var c = e.target.closest('[data-k-close]');
    if (c) { var dc = c.closest('dialog'); if (dc) { e.preventDefault(); dc.close(c.getAttribute('data-k-close') || ''); } return; }
    var t = e.target;
    if (t.tagName === 'DIALOG' && t.open && (t.classList.contains('k-drawer') || t.classList.contains('k-dialog'))) {
      var r = t.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) t.close('');
    }
  });
})();

