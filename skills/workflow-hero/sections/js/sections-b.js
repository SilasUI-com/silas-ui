

(function () {
  'use strict';
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return !!(mq && mq.matches); }
  function each(sel, fn, scope) { Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn); }
  function msVar(el, name, fallback) {
    var v = getComputedStyle(el).getPropertyValue(name).trim();
    var n = parseFloat(v);
    if (!v || isNaN(n)) return fallback;
    return /ms$/.test(v) ? n : n * 1000;
  }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  function setupCarouselExtras(c) {
    var viewport = c.querySelector('.k-carousel__viewport');
    var track = c.querySelector('.k-carousel__track');
    var prev = c.querySelector('[data-k-prev]');
    var next = c.querySelector('[data-k-next]');
    if (!viewport || !track || !prev || !next) return;
    function transformMode() { return !/auto|scroll/.test(getComputedStyle(viewport).overflowX); }
    function offset() {
      var m = /translateX\((-?[\d.]+)px\)/.exec(track.style.transform || '');
      return m ? -parseFloat(m[1]) : 0;
    }
    function inner() {
      var cs = getComputedStyle(viewport);
      return viewport.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    }
    function step() {
      var first = track.firstElementChild;
      return first ? first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0) : 0;
    }
    function press(btn, n) { for (var i = 0; i < n; i++) btn.click(); }

    c.addEventListener('keydown', function (e) {
      if (!transformMode() || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest('input, textarea, select, [role="tablist"]')) return;
      if (e.key === 'ArrowRight') { press(next, 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { press(prev, 1); e.preventDefault(); }
    });

    var lock = 0;
    viewport.addEventListener('wheel', function (e) {
      if (!transformMode() || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
      e.preventDefault();
      var now = Date.now();
      if (now < lock) return;
      lock = now + msVar(track, '--dur-roll', 500) + 150;
      press(e.deltaX > 0 ? next : prev, 1);
    }, { passive: false });

    track.addEventListener('focusin', function (e) {
      if (!transformMode()) return;
      viewport.scrollLeft = 0;
      var card = e.target.closest('.k-carousel__track > *');
      var s = step();
      if (!card || !s) return;
      var left = card.offsetLeft - track.firstElementChild.offsetLeft;
      var right = left + card.getBoundingClientRect().width;
      var from = offset(), to = from + inner();
      if (left < from) press(prev, Math.ceil((from - left) / s));
      else if (right > to + 1) press(next, Math.ceil((right - to) / s));
    });
  }

  var EASE_ENTER = 'cubic-bezier(.22,1,.36,1)', EASE_STD = 'cubic-bezier(.4,0,.2,1)', EASE_POP = 'cubic-bezier(.34,1.56,.64,1)';
  function quartOut(t) { return 1 - Math.pow(1 - t, 4); }
  function expoOut(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  function play(el, kf, dur, ease) {
    if (!el || !el.animate) return;
    var a = el.animate(kf, { duration: dur, easing: ease || 'linear', fill: 'forwards' });
    if (el._mA) el._mA.cancel();
    el._mA = a;
  }
  function setupRouter(box) {
    var wheelEls = Array.prototype.slice.call(box.querySelectorAll('.m-t13__wheel'));
    if (wheelEls.length < 2) return;
    var spring = getComputedStyle(box).getPropertyValue('--ease-spring').trim() || EASE_ENTER;
    var W = wheelEls.map(function (wh) {
      var list = wh.querySelector('.m-t13__items');
      var layer = document.createElement('div');
      layer.className = 'm-t13__layer';
      var items = Array.prototype.map.call(list.children, function (li) {
        var d = document.createElement('div');
        d.className = 'm-t13__item';
        d.innerHTML = li.innerHTML;

        Array.prototype.forEach.call(d.querySelectorAll('.m-t13__text'), function (t) { t.setAttribute('data-t', t.textContent); t.textContent = ''; });
        layer.appendChild(d);
        return d;
      });
      list.classList.add('is-sizer');
      wh.appendChild(layer);
      var out = wh.classList.contains('m-t13__wheel--out');
      return { items: items, n: items.length, pos: 0, s: out ? -1 : 1, tilt: out ? 14 : -14, raf: 0 };
    });
    var row = 48;
    function measure() { row = parseFloat(getComputedStyle(box).getPropertyValue('--m-row')) || wheelEls[0].querySelector('.m-t13__items > li').offsetHeight || 48; }
    function wrap(d, n) { var h = n / 2; return ((d + h) % n + n) % n - h; }
    function render(w) {
      for (var i = 0; i < w.n; i++) {
        var d = wrap(w.s * (i - w.pos), w.n);
        var rot = Math.max(-70, Math.min(70, w.tilt * d));
        var o = Math.max(0.22, 1 - 0.78 * Math.abs(d));
        var st = w.items[i].style;
        st.transform = 'translateY(' + (d * row).toFixed(2) + 'px) rotateX(' + rot.toFixed(2) + 'deg)';
        st.opacity = o.toFixed(3);
      }
    }
    function tween(w, to, dur, ease) {
      var from = w.pos, t0 = performance.now();
      cancelAnimationFrame(w.raf);
      (function frame(now) {
        var t = Math.min(1, (now - t0) / dur);
        w.pos = from + (to - from) * ease(t);
        render(w);
        if (t < 1) w.raf = requestAnimationFrame(frame);
        else { w.pos = to % w.n; render(w); }
      })(t0);
    }

    function fit() {
      var w = box.clientWidth;
      if (!w) return;
      box.classList.toggle('is-kompakt', w < 600);
      measure(); W.forEach(render);
    }
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(box); else window.addEventListener('resize', fit);
    if (reduced()) return;

    var q = function (s) { return box.querySelector(s); };
    var runIn = q('.m-t13__wire--in .m-t13__run'), runOut = q('.m-t13__wire--out .m-t13__run'), runCard = q('.m-t13__card .m-t13__run');
    var card = q('.m-t13__card'), check = q('.m-t13__check');
    var nameEl = q('.m-t13__name'), busyEl = q('.m-t13__busy'), icon = q('.m-t13__icon'), spin = q('.m-t13__pill .k-vspin');
    var timers = [];
    function at(ms, fn) { timers.push(window.setTimeout(fn, ms)); }
    function dotRun(run, kfDot, from, dur) {
      if (!run) return;
      var dot = run.firstElementChild;
      play(run, [{ transform: 'translateX(' + from + '%)' }, { transform: 'translateX(100%)' }], dur, EASE_STD);
      play(dot, kfDot, dur, EASE_STD);
    }
    function swap(a, b, dur, ease, blur) {
      play(a, [{ opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }, { opacity: 0, filter: 'blur(' + blur + 'px)', transform: blur > 2 ? 'scale(.25)' : 'scale(1)' }], dur, ease);
      play(b, [{ opacity: 0, filter: 'blur(' + blur + 'px)', transform: blur > 2 ? 'scale(.25)' : 'scale(1)' }, { opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }], dur, ease);
    }
    function cycle() {
      timers = [];
      var L = W[0], R = W[1];
      play(card, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.98)' }], 200, EASE_ENTER);
      play(check, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.6)' }], 150, EASE_STD);
      tween(L, Math.round(L.pos) + 1, 540, quartOut);
      at(450, function () { dotRun(runIn, [{ opacity: 1 }, { opacity: 1, offset: .75 }, { opacity: 0 }], 0, 500); });
      at(900, function () {
        box.classList.add('is-busy');
        swap(nameEl, busyEl, 200, EASE_ENTER, 2);
        swap(icon, spin, 300, spring, 4);
        tween(R, Math.round(R.pos) + R.n + 1, 1080, expoOut);
      });
      at(1680, function () { dotRun(runOut, [{ opacity: 0 }, { opacity: 1 }], 0, 300); });
      at(1980, function () {
        play(card, [{ opacity: 0, transform: 'scale(.98)' }, { opacity: 1, transform: 'scale(1)' }], 200, EASE_ENTER);
        swap(spin, icon, 300, spring, 4);
      });
      at(2160, function () {
        if (runOut) play(runOut.firstElementChild, [{ opacity: 1 }, { opacity: 0 }], 150, EASE_STD);
        dotRun(runCard, [{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0 }], 23, 500);
      });
      at(2190, function () { swap(busyEl, nameEl, 200, EASE_ENTER, 2); });
      at(2380, function () { box.classList.remove('is-busy'); });
      at(2640, function () { play(check, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], 200, EASE_POP); });
    }
    function loop() {
      var on = box.classList.contains('is-live') && box.classList.contains('is-in') && !document.hidden && !reduced();
      if (on) cycle();
      window.setTimeout(loop, on ? 3800 : 400);
    }
    window.setTimeout(loop, 1200);
  }

  function fmt(n, grp) {
    var v = Math.max(0, Math.round(n)), lang = document.documentElement.lang;
    if (lang) return new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }).format(v);
    return grp ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, grp) : String(v);
  }
  function setupCounter(el) {
    var target = parseInt(el.getAttribute('data-m-count'), 10);
    if (isNaN(target)) return;
    var grp = (String(el.textContent).match(/\d([.,'\u202f\u00a0])\d{3}/) || [])[1] || '';
    var from = parseInt(el.getAttribute('data-m-from'), 10);
    if (isNaN(from)) from = Math.round(target * 0.999);
    var tickBy = parseInt(el.getAttribute('data-m-tick'), 10) || 0;
    var every = parseInt(el.getAttribute('data-m-every'), 10) || 3000;
    var value = reduced() ? target : from;
    var sr = document.createElement('span');
    sr.className = 'k-sr-only';
    sr.textContent = fmt(target, grp);

    var roll = document.createElement('span');
    roll.className = 'm-roll';
    roll.setAttribute('aria-hidden', 'true');
    var settleTimer = 0;

    function build(str) {
      roll.textContent = '';
      for (var i = 0; i < str.length; i++) {
        var ch = str.charAt(i), cell = document.createElement('span');
        cell.textContent = ch;
        if (/\d/.test(ch)) { cell.className = 'm-roll__col'; cell.setAttribute('data-d', ch); }
        roll.appendChild(cell);
      }
    }
    function strip(col, from) {
      var s = document.createElement('span'); s.className = 'm-roll__strip';
      s.style.setProperty('--d', from);
      col.textContent = '';
      col.appendChild(s);
      return s;
    }
    function settle() {
      Array.prototype.forEach.call(roll.querySelectorAll('.m-roll__col'), function (col) { col.textContent = col.getAttribute('data-d'); });
    }
    function show(n) {
      var str = fmt(n, grp);
      if (roll.children.length !== str.length) { build(str); return; }
      var moving = [];
      for (var i = 0; i < str.length; i++) {
        var col = roll.children[i], ch = str.charAt(i);
        if (!/\d/.test(ch) || col.getAttribute('data-d') === ch) continue;
        var s = col.querySelector('.m-roll__strip') || strip(col, col.getAttribute('data-d'));
        col.setAttribute('data-d', ch);
        moving.push([s, ch]);
      }
      if (!moving.length) return;
      void roll.offsetWidth;
      moving.forEach(function (m) { m[0].style.setProperty('--d', m[1]); });
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, msVar(el, '--dur-slow', 300) + 80);
    }
    build(fmt(value, grp));
    el.textContent = '';
    el.appendChild(sr);
    el.appendChild(roll);
    if (reduced() || !('IntersectionObserver' in window)) { show(target); return; }

    var visible = false, started = false;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible && !started) {
          started = true;
          show(target); value = target;
        }
      });
    }, { threshold: 0.2 }).observe(el);
    if (tickBy) {
      window.setInterval(function () {
        if (!started || !visible || document.hidden || reduced() || el.matches(":hover")) return;
        value += tickBy;
        show(value);
        sr.textContent = fmt(value, grp);
      }, every);
    }
  }

  function setupBilling(sec) {
    var tabs = sec.querySelector('.k-tabs--segment');
    if (!tabs) return;
    tabs.addEventListener('k:change', function (e) {
      var v = e.detail && e.detail.value === 'jahr' ? 'jahr' : 'monat';
      each('[data-m-monat]', function (n) {
        var t = n.getAttribute('data-m-' + v);
        if (t !== null) { if (window.kMotion) window.kMotion.swap(n, t); else n.textContent = t; }
      }, sec);
    });
  }

  function setupGallery(box) {
    var chips = Array.prototype.slice.call(box.querySelectorAll('[data-m-filter]'));
    var items = Array.prototype.slice.call(box.querySelectorAll('[data-m-tags]'));
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-m-filter');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        var keep = function (it) { return f === 'alle' || (' ' + it.getAttribute('data-m-tags') + ' ').indexOf(' ' + f + ' ') >= 0; };
        if (window.kMotion) window.kMotion.filter(items, keep);
        else items.forEach(function (it) { it.hidden = !keep(it); });
      });
    });
  }

  var mehrNr = 0;
  function setupMehr(box) {
    var n = parseInt(box.getAttribute('data-mehr'), 10);
    var kids = Array.prototype.filter.call(box.children, function (k) { return !k.hasAttribute('data-mehr-knopf'); });
    if (!(n > 0) || kids.length < n + 2 || box.hasAttribute('data-mehr-bereit')) return;
    box.setAttribute('data-mehr-bereit', '');
    if (!box.id) box.id = 'm-mehr-' + (++mehrNr);
    var rest = kids.slice(n);
    rest.forEach(function (k) { k.hidden = true; k.setAttribute('data-mehr-rest', ''); });
    var huelle = document.createElement('div');
    huelle.className = 'm-mehr';
    huelle.setAttribute('data-mehr-knopf', '');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'k-btn k-btn--secondary m-mehr__btn';
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', box.id);
    var mehr = box.getAttribute('data-mehr-text') || 'Show more', weniger = box.getAttribute('data-weniger-text') || 'Show less';
    b.innerHTML = '<span class="k-btn__label"></span><svg class="k-icon m-mehr__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
    var label = b.firstChild;
    label.textContent = mehr + ' (' + rest.length + ')';
    huelle.appendChild(b);
    var anker = box.tagName === 'TBODY' ? (box.closest('.k-table-wrap') || box.closest('table')) : box;
    anker.parentNode.insertBefore(huelle, anker.nextSibling);
    b.addEventListener('click', function () {
      var auf = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', auf ? 'true' : 'false');
      label.textContent = auf ? weniger : mehr + ' (' + rest.length + ')';
      rest.forEach(function (k) {
        if (window.kMotion && box.tagName !== 'TBODY') (auf ? window.kMotion.show : window.kMotion.hide)(k);
        else k.hidden = !auf;
      });
      if (!auf) { var r = box.getBoundingClientRect(); if (r.top < 0) box.scrollIntoView({ block: 'start' }); }
    });
  }

  ready(function () {
    each('[data-m-gallery]', setupGallery);
    each('[data-k-carousel]', setupCarouselExtras);
    each('[data-m-router]', setupRouter);
    each('[data-m-count]', setupCounter);
    each('[data-m-billing]', setupBilling);
    each('[data-mehr]', setupMehr);
  });
})();
