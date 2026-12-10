

(function () {
  var K = window.K = window.K || {};
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  K.reduced = reduced;
  function ms(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var n = parseFloat(v); if (isNaN(n)) return fallback;
    return /ms/.test(v) || /calc/.test(v) ? n : n * 1000;
  }
  K.ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

  function indexReveal(root) {
    var els = Array.prototype.slice.call(root.querySelectorAll('[data-reveal]'));
    var r = els.map(function (el) { var b = el.getBoundingClientRect(); return { el: el, t: b.top, l: b.left }; });
    r.sort(function (a, b) { return Math.abs(a.t - b.t) > 8 ? a.t - b.t : a.l - b.l; });
    r.forEach(function (x, i) { x.el.style.setProperty('--i', i); });
  }
  K.enter = function (root, replay) {
    var plays = [root].concat(Array.prototype.slice.call(root.querySelectorAll('[data-k-play]')));
    if (!replay && root.classList.contains('is-in')) return;
    if (reduced) { plays.forEach(function (p) { p.classList.add('is-in'); }); return; }
    plays.forEach(function (p) { p.classList.remove('is-in'); });
    indexReveal(root);
    void root.offsetWidth;
    requestAnimationFrame(function () { plays.forEach(function (p) { p.classList.add('is-in'); }); });
  };

  function px(name, fb) { var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)); return isNaN(v) ? fb : v; }

  function ghost(el) {
    var g = el.cloneNode(true); g.removeAttribute('id'); g.setAttribute('aria-hidden', 'true');
    g.style.cssText += ';position:absolute;margin:0;pointer-events:none;left:' + el.offsetLeft + 'px;top:' + el.offsetTop + 'px;width:' + el.offsetWidth + 'px;height:' + el.offsetHeight + 'px';
    var op = el.offsetParent; if (op && op !== document.body && getComputedStyle(op).position === 'static') op.style.position = 'relative';
    el.parentNode.insertBefore(g, el); return g;
  }
  K.swap = function (el, text, small) {
    if (reduced || !el.animate) { el.textContent = text; return Promise.resolve(); }
    var blur = (small ? px('--swap-blur-sm', 4) : px('--swap-blur', 6)) + 'px';
    var g = ghost(el);
    g.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(' + blur + ')' }], { duration: ms('--dur-swap-out', 350), easing: K.ease, fill: 'forwards' }).finished.then(function () { g.remove(); });
    el.textContent = text;
    return el.animate([{ opacity: 0, filter: 'blur(' + blur + ')' }, { opacity: 1, filter: 'blur(0px)' }], { duration: ms('--dur-swap-in', 600), delay: ms('--swap-delay', 100), easing: K.ease, fill: 'backwards' }).finished;
  };
  K.show = function (el) {
    el.hidden = false;
    if (reduced || !el.animate) return Promise.resolve();
    return el.animate([{ opacity: 0, transform: 'translateY(' + px('--stage-in-y', 10) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: ms('--dur-stage-in', 350), easing: K.ease }).finished;
  };
  K.hide = function (el) {
    if (reduced || !el.animate) { el.hidden = true; return Promise.resolve(); }
    var pos = getComputedStyle(el).position, inFlow = pos === 'static' || pos === 'relative';
    var g = inFlow ? ghost(el) : el; if (inFlow) el.hidden = true;
    var an = g.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(' + px('--stage-out-y', -6) + 'px)' }], { duration: ms('--dur-stage-out', 200), easing: K.ease, fill: 'forwards' });
    return an.finished.then(function () { if (inFlow) g.remove(); else { el.hidden = true; an.cancel(); } });
  };
  K.ms = ms;

  var vis = null;
  function upd(l) { l.classList.toggle('is-live', !!l._kVis && !l._kHov); }
  K.loop = function (l) {
    if (reduced || l._kLoop) return; l._kLoop = true;
    if (!('IntersectionObserver' in window)) { l._kVis = true; upd(l); return; }
    if (!vis) vis = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target._kVis = e.isIntersecting; upd(e.target); }); }, { threshold: 0.1 });
    vis.observe(l);
    l.addEventListener('mouseenter', function () { l._kHov = true; upd(l); });
    l.addEventListener('mouseleave', function () { l._kHov = false; upd(l); });
  };
  function init() {
    var plays = document.querySelectorAll('[data-k-play]');
    if (reduced || !('IntersectionObserver' in window)) { plays.forEach(function (p) { p.classList.add('is-in'); }); }
    else {

      var at = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--play-at')) || 0.35;
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { K.enter(e.target); io.unobserve(e.target); } }); }, { threshold: [at], rootMargin: '0px 0px -15% 0px' });
      plays.forEach(function (p) { io.observe(p); });
    }
    document.querySelectorAll('[data-k-loop], .k-art[data-art="verlauf"]').forEach(K.loop);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  var cs = document.currentScript;
  var base = (cs && cs.dataset.texBase) || (cs && cs.src ? new URL('texture/', cs.src).href : 'texture/');
  base = new URL(base, document.baseURI).href;
  function start() {
    var stages = [].slice.call(document.querySelectorAll('[data-art-tex]'));
    if (!stages.length) return;
    var order = [1, 2, 3, 4, 5, 6];
    for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
    var cache = {};
    function load(n) {
      if (!cache[n]) {
        var img = new Image(); img.src = base + 'plaster-' + n + '.webp';
        cache[n] = (img.decode ? img.decode() : Promise.resolve()).then(function () { return img.src; }, function () { return img.src; });
      }
      return cache[n];
    }
    stages.forEach(function (el, k) {
      var preset = /^[1-6]$/.test(el.getAttribute('data-art-tex')) ? el.getAttribute('data-art-tex') : '';
      el.setAttribute('data-art-tex', preset || order[k % 6]);
      el.style.setProperty('--pos', '-' + ((k * 137) % 520) + 'px -' + ((k * 89) % 520) + 'px');
    });
    function show(el) {
      load(el.getAttribute('data-art-tex')).then(function (src) {
        el.style.setProperty('--tex', 'url("' + src + '")');
        requestAnimationFrame(function () { el.classList.add('tex-on'); });
      });
    }
    if (!('IntersectionObserver' in window)) { stages.forEach(show); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); show(e.target); } });
    }, { rootMargin: '600px 0px' });
    stages.forEach(function (el) { io.observe(el); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  function zurueck(img) {
    var slot = img.parentElement;
    if (!slot) return;
    img.hidden = true;
    if (slot.classList.contains('k-art') && slot.getAttribute('data-art') === 'bild') slot.setAttribute('data-art', slot.getAttribute('data-art-grafik') || 'verlauf');
  }
  function start() {
    [].forEach.call(document.querySelectorAll('[data-slot="illustrativ"] > .k-art__img'), function (img) {
      if (img.complete && !img.naturalWidth && img.getAttribute('src')) { zurueck(img); return; }
      img.addEventListener('error', function () { zurueck(img); }, { once: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  var SEL = '.k-vig-cluster__group';
  function miss(g) {
    var w = g.offsetWidth, h = g.offsetHeight, l = 0, r = 0, t = 0, b = 0;
    [].forEach.call(g.querySelectorAll('.k-namechip, .k-sat, .k-satchip'), function (s) {
      if (s.offsetParent !== g || !s.offsetWidth) return;
      l = Math.max(l, -s.offsetLeft); t = Math.max(t, -s.offsetTop);
      r = Math.max(r, s.offsetLeft + s.offsetWidth - w); b = Math.max(b, s.offsetTop + s.offsetHeight - h);
    });
    g.style.setProperty('--hull-dx', Math.round((l - r) / 2) + 'px');
    g.style.setProperty('--hull-dy', Math.round((t - b) / 2) + 'px');
  }
  function alle() { [].forEach.call(document.querySelectorAll(SEL), miss); }
  function start() { alle(); var z; addEventListener('resize', function () { clearTimeout(z); z = setTimeout(alle, 120); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(alle); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  var K = window.K = window.K || {};
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function autoplay(root, hoverRoot, ms, next, onStart) {
    if (K.reduced || !ms) return { reset: function () {} };
    var t = null, left = ms, t0 = 0, hov = false, foc = false, vis = false;
    function running() { return vis && !hov && !foc; }
    function arm() { clearTimeout(t); t = null; if (!running()) return; t0 = Date.now(); t = setTimeout(function () { left = ms; next(); onStart && onStart(ms, true); arm(); }, left); }
    function pause() { if (t) { clearTimeout(t); t = null; left = Math.max(0, left - (Date.now() - t0)); } root.classList.add('is-paused'); }
    function upd() { if (running()) { root.classList.remove('is-paused'); arm(); } else pause(); }
    hoverRoot.addEventListener('mouseenter', function () { hov = true; upd(); });
    hoverRoot.addEventListener('mouseleave', function () { hov = false; upd(); });
    hoverRoot.addEventListener('focusin', function () { foc = true; upd(); });
    hoverRoot.addEventListener('focusout', function () { foc = false; upd(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; upd(); }, { threshold: 0.3 }).observe(hoverRoot); else { vis = true; }
    root.classList.add('is-auto');
    onStart && onStart(ms, false); upd();
    return { reset: function () { left = ms; onStart && onStart(ms, true); upd(); } };
  }
  function autoMs(el, def) {
    var a = el.getAttribute('data-autoplay'); if (a === 'aus' || a === 'off') return 0;
    if (a && !isNaN(parseFloat(a))) return parseFloat(a);
    return def ? (K.ms(def, 6500)) : 0;
  }
  function initTabs(list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    function panelOf(t) { var id = t.getAttribute('aria-controls'); return id ? document.getElementById(id) : null; }
    function select(t, focus) {
      var cur = tabs.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0];
      if (cur === t) return;
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; });
      var oldP = cur && panelOf(cur), newP = panelOf(t);
      if (newP && newP.querySelector('[data-grafik]') && oldP && oldP !== newP) stageSwap(oldP, newP);
      else { if (oldP && oldP !== newP) K.hide(oldP); if (newP) K.show(newP); }
      if (focus) t.focus();
      if (auto && !fromAuto) auto.reset();
    }

    function stageSwap(oldP, newP) {
      var host = newP.parentNode, g = null;
      if (!K.reduced && oldP.animate) {
        g = oldP.cloneNode(true); g.removeAttribute('id'); g.setAttribute('aria-hidden', 'true'); g.inert = true; g.classList.add('is-leaving');
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        g.style.cssText += ';position:absolute;left:' + oldP.offsetLeft + 'px;top:' + oldP.offsetTop + 'px;width:' + oldP.offsetWidth + 'px;pointer-events:none;z-index:2';
        host.appendChild(g);
      }
      oldP.hidden = true; newP.hidden = false;

      var play = newP.querySelector('[data-k-play]'); if (play && K.enter) K.enter(play, true); else if (play) play.classList.add('is-in');
      if (!g) return;
      g.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: K.ms('--dur-stage-out', 200), easing: K.ease, fill: 'forwards' }).finished.then(function () { g.remove(); });

      Array.prototype.filter.call(newP.querySelectorAll('.k-art__mock, .k-vig-case__group, .m-t5__caption, [data-schicht]'), function (l) { return !l.querySelector('[data-reveal]') && !l.closest('[data-reveal]'); }).forEach(function (l, j) {
        l.animate([{ opacity: 0, transform: (getComputedStyle(l).transform !== 'none' ? getComputedStyle(l).transform + ' ' : '') + 'translateY(10px)' }, { opacity: 1, transform: getComputedStyle(l).transform }], { duration: K.ms('--dur-stage-in', 350), delay: j * 60, easing: K.ease, fill: 'backwards' });
      });
    }
    var fromAuto = false, auto = null;
    function progress(ms, restart) {
      tabs.forEach(function (x) { var p = x.querySelector('.k-vtab__progress'); if (p) p.remove(); });
      var a = tabs.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0]; if (!a) return;
      var p = document.createElement('span'); p.className = 'k-vtab__progress'; p.setAttribute('aria-hidden', 'true'); p.setAttribute('data-progress', ''); p.style.animationDuration = ms + 'ms'; a.appendChild(p);
    }
    var ams = autoMs(list, list.closest('.m-t5') ? '--autoplay-tabs' : null);
    if (ams) auto = autoplay(list, list.closest('.m-t5__body, .m-object') || list.parentNode, ams, function () {
      var k = tabs.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; });
      fromAuto = true; select(tabs[(k + 1) % tabs.length]); fromAuto = false;
    }, progress);
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); if (auto) auto.reset(); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, j = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % tabs.length;
        if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        if (k === 'Home') j = 0; if (k === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
  }
  function initAccordion(acc) {
    acc.querySelectorAll('.k-accordion__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = b.closest('.k-accordion__item'), open = !item.classList.contains('is-open');
        if (acc.hasAttribute('data-einzeln')) acc.querySelectorAll('.k-accordion__item.is-open').forEach(function (o) { if (o !== item) { o.classList.remove('is-open'); o.querySelector('.k-accordion__btn').setAttribute('aria-expanded', 'false'); } });
        item.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }
  function initSlider(sl) {
    var track = sl.querySelector('.k-slider__track'); if (!track) return;
    var slides = Array.prototype.slice.call(track.children), n = slides.length;
    var i = Math.max(0, slides.findIndex(function (s) { return s.classList.contains('is-active'); }));
    var pager = sl.nextElementSibling && sl.nextElementSibling.classList.contains('k-pager') ? sl.nextElementSibling : null;
    var counter = pager && pager.querySelector('.k-counter');
    if (n < 3) return;
    sl.classList.add('is-rows');
    var stage = document.createElement('div'); stage.className = 'k-slider__stage'; sl.appendChild(stage);
    function card(j, role) { var c = slides[j].cloneNode(true); c.classList.remove('is-active'); c.classList.add(role); c.removeAttribute('id'); return c; }

    slides.forEach(function (s, j) { ['is-active', 'is-side'].forEach(function (r) { var z = card(j, r); z.className = 'k-slider__sizer ' + r; z.setAttribute('aria-hidden', 'true'); z.inert = true; stage.appendChild(z); }); });
    var row = null;
    function build(k) {
      var r = document.createElement('div'); r.className = 'k-slider__row';
      [[(k - 1 + n) % n, 'is-side', -1], [k, 'is-active', 0], [(k + 1) % n, 'is-side', 1]].forEach(function (d) {
        var c = card(d[0], d[1]);
        if (d[2]) { c.setAttribute('aria-hidden', 'true'); c.inert = true; c.addEventListener('click', function () { go(i + d[2]); }); }
        r.appendChild(c);
      });
      return r;
    }
    function go(k, first) {
      var dir = k > i ? 1 : -1; i = (k + n) % n;
      if (counter) counter.textContent = pad(i + 1) + ' / ' + pad(n);
      var old = row; row = build(i); stage.appendChild(row);
      if (first || !old) { if (old) old.remove(); return; }
      if (K.reduced || !row.animate) { old.remove(); return; }
      var d = K.ms('--dur-slide', 500), x = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slide-shift')) || 48;
      old.style.pointerEvents = 'none';
      old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + (-dir * x) + 'px)' }], { duration: d, easing: K.ease, fill: 'forwards' }).finished.then(function () { old.remove(); });
      row.animate([{ opacity: 0, transform: 'translateX(' + (dir * x) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: d, easing: K.ease, fill: 'backwards' });
    }
    if (pager) {
      var b = pager.querySelectorAll('.k-icon-btn');
      if (b[0]) b[0].addEventListener('click', function () { go(i - 1); });
      if (b[1]) b[1].addEventListener('click', function () { go(i + 1); });
    }
    sl.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); });
    go(i, true);
    var sms = autoMs(sl, sl.closest('.m-t7') ? '--autoplay-slider' : null);
    if (sms) { var sa = autoplay(sl, sl.parentNode, sms, function () { go(i + 1); });
      if (pager) pager.querySelectorAll('.k-icon-btn').forEach(function (b) { b.addEventListener('click', function () { sa.reset(); }); }); }
  }
  function init() {
    document.querySelectorAll('.k-vtabs[role="tablist"]').forEach(initTabs);
    document.querySelectorAll('.k-accordion').forEach(initAccordion);
    document.querySelectorAll('.k-slider').forEach(initSlider);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  var K = window.K = window.K || {};
  function check(f) {
    var inp = f.querySelector('.k-input, .k-textarea, .k-select'); if (!inp) return true;
    var ok = inp.checkValidity(); f.classList.toggle('is-invalid', !ok); inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }
  function init() {
    document.querySelectorAll('form.k-form').forEach(function (form) {
      form.setAttribute('novalidate', '');
      form.querySelectorAll('.k-field').forEach(function (f) { var i = f.querySelector('.k-input, .k-textarea, .k-select'); if (i) i.addEventListener('blur', function () { if (i.value) check(f); }); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true; form.querySelectorAll('.k-field').forEach(function (f) { ok = check(f) && ok; });
        if (!ok) { var bad = form.querySelector('.is-invalid .k-input, .is-invalid .k-textarea, .is-invalid .k-select'); if (bad) bad.focus(); return; }
        var done = form.querySelector('.k-form__done');
        if (done) { Array.prototype.forEach.call(form.children, function (c) { if (c !== done) K.hide(c); }); K.show(done); }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function marquee(m) {
    var t = m.querySelector('.k-marquee__track'); if (!t) return;

    if (!t.hasAttribute('data-dupliziert') && t.children.length < 5) { m.classList.add('is-static'); return; }

    var orig = Array.prototype.slice.call(t.children).filter(function (c) { return !c.hasAttribute('data-kopie'); });
    var speed = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--marquee-speed')) || 18;
    var built = 0;
    function build() {
      var need = Math.max(m.clientWidth, window.innerWidth);
      if (built && need <= built) return;
      t.querySelectorAll('[data-kopie]').forEach(function (c) { c.remove(); });
      function add() { orig.forEach(function (c) { var k = c.cloneNode(true); k.setAttribute('data-kopie', ''); k.setAttribute('inert', '');     t.appendChild(k); }); }
      var setW = function () { var last = t.children[t.children.length - 1]; return last.offsetLeft + last.offsetWidth - t.children[0].offsetLeft; };

      if (t.querySelector('.k-demo-logo') && setW() < m.clientWidth) { m.classList.add('is-static'); t.removeAttribute('data-dupliziert'); built = need; return; }
      m.classList.remove('is-static');
      var reps = 1; while (!t.querySelector('.k-demo-logo') && setW() < need && reps < 40) { add(); reps++; }
      var start = t.children.length;
      for (var r = 0; r < reps; r++) add();
      var shift = t.children[start].offsetLeft - t.children[0].offsetLeft;
      t.style.setProperty('--k-marquee-shift', shift + 'px');
      t.style.setProperty('--k-marquee-dur', (shift / speed).toFixed(1) + 's');
      t.setAttribute('data-dupliziert', reps);
      built = need;
    }
    build();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { built = 0; build(); });
    m.setAttribute('data-k-loop', ''); if (window.K && K.loop) K.loop(m);
  }
  function flow(f) {
    var hub = f.querySelector('.k-flow__tile'); if (!hub) return;
    var svg = f.querySelector('.k-flow__lines');
    if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'k-flow__lines'); svg.setAttribute('aria-hidden', 'true'); f.insertBefore(svg, f.firstChild); }

    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      f.querySelectorAll('.k-flow__dot').forEach(function (d) { d.remove(); });

      f.classList.toggle('is-kompakt', f.clientWidth > 0 && f.clientWidth < 880);
      if (!f.offsetWidth || getComputedStyle(svg).display === 'none') return;
      var fr = f.getBoundingClientRect(), hr = hub.getBoundingClientRect();
      var hx1 = hr.left - fr.left, hx2 = hr.right - fr.left, hy = hr.top - fr.top + hr.height / 2;
      var ins = f.querySelectorAll('.k-flow__in .k-lane'), k = { i: 0, o: 0 };
      f.querySelectorAll('.k-flow__in .k-lane, .k-flow__out .k-lane').forEach(function (lane) {
        var r = lane.getBoundingClientRect(), y = r.top - fr.top + r.height / 2, out = !!lane.closest('.k-flow__out');
        var x = out ? r.left - fr.left : r.right - fr.left, hx = out ? hx2 : hx1, mx = (x + hx) / 2;
        var d = out ? 'M' + hx + ' ' + hy + ' C' + mx + ' ' + hy + ' ' + mx + ' ' + y + ' ' + x + ' ' + y
                    : 'M' + x + ' ' + y + ' C' + mx + ' ' + y + ' ' + mx + ' ' + hy + ' ' + hx + ' ' + hy;
        var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); svg.appendChild(p);
        var dot = document.createElement('span'); dot.className = 'k-flow__dot' + (out ? ' is-out' : ''); dot.setAttribute('aria-hidden', 'true');
        dot.style.offsetPath = "path('" + d + "')"; dot.style.setProperty('--k', out ? k.o++ : k.i++);
        f.appendChild(dot);
      });
    }
    draw(); window.addEventListener('resize', draw);
    if (window.ResizeObserver) new ResizeObserver(function () { draw(); }).observe(f);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    f.setAttribute('data-k-loop', ''); if (window.K && K.loop) K.loop(f);
  }
  function nav(n) {
    var b = n.querySelector('.k-nav__burger');
    if (b) b.addEventListener('click', function () { var o = !n.classList.contains('is-open'); n.classList.toggle('is-open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    n.querySelectorAll('.k-nav__item > .k-nav__link').forEach(function (l) {
      l.addEventListener('click', function (e) { var it = l.parentNode; if (!it.querySelector('.k-menu')) return; e.preventDefault(); var o = !it.classList.contains('is-open'); it.classList.toggle('is-open', o); l.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { n.classList.remove('is-open'); n.querySelectorAll('.k-nav__item.is-open').forEach(function (i) { i.classList.remove('is-open'); }); } });
  }
  function init() {
    document.querySelectorAll('.k-marquee').forEach(marquee);
    document.querySelectorAll('.k-flow').forEach(flow);
    document.querySelectorAll('.k-nav').forEach(nav);
  }

  document.querySelectorAll('[data-k-draw]').forEach(function (p) { if (!p.hasAttribute('pathLength')) p.setAttribute('pathLength', '1'); });

  var EIGEN = '[data-k-loop],[data-k-breathe],.k-marquee,[data-k-cycle],[data-k-type],[data-k-walk],[data-k-tick],[data-k-marquee]';
  function idle(g) {
    if (g.matches(EIGEN) || g.querySelector(EIGEN)) return;
    if (g.querySelector('.k-dots, .k-flow__pulse, .k-bone')) { g.setAttribute('data-k-loop', ''); if (window.K && K.loop) K.loop(g); return; }
    var t = g.querySelector('.k-terminal__line:last-child'), s = g.querySelector('.k-status--accent, .k-status--warning, .k-feed__dot--accent, .k-vdot, .k-status'), o;
    if (t) { o = t; o.setAttribute('data-k-breathe', 'caret'); }
    else if (s) { o = s; o.setAttribute('data-k-breathe', 'pulse'); }
    else { o = g.querySelector('.k-mockcard, .k-window, .k-terminal, .k-panel, .k-card, .k-stattiles') || g; o.setAttribute('data-k-breathe', 'float'); }
    if (window.K && K.loop) K.loop(o);
  }
  function idleAlle() { document.querySelectorAll('[data-grafik]').forEach(function (g) { if (!g.parentElement || !g.parentElement.closest('[data-grafik]')) idle(g); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(idleAlle, 0); }); else setTimeout(idleAlle, 0);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function parse(t) { var p = String(t).trim().split(':').map(Number); return p.length === 2 && !isNaN(p[0]) && !isNaN(p[1]) ? p[0] * 60 + p[1] : NaN; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function count(el) {
    var start = parse(el.textContent), s = start;
    if (isNaN(start) || el._kCount) return; el._kCount = true;
    el.setAttribute('data-k-loop', ''); if (window.K && window.K.loop) window.K.loop(el);
    if (reduced) return;
    setInterval(function () {
      if (!el.classList.contains('is-live')) return;
      s = s > 0 ? s - 1 : start;
      el.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
    }, 1000);
  }
  function init() { document.querySelectorAll('[data-k-count]').forEach(count); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function speak(grid) {
    if (grid._kSpeak) return; grid._kSpeak = true;
    if (!grid.hasAttribute('data-k-loop')) { grid.setAttribute('data-k-loop', ''); if (window.K && window.K.loop) window.K.loop(grid); }
    var tiles = Array.prototype.slice.call(grid.querySelectorAll('.k-vtile'));
    if (reduced || tiles.length < 2) return;
    var every = parseInt(grid.getAttribute('data-k-speak'), 10) || 3200;
    setInterval(function () {
      if (!grid.classList.contains('is-live')) return;
      var i = 0; tiles.forEach(function (t, n) { if (t.classList.contains('is-speaking')) i = n; t.classList.remove('is-speaking'); });
      tiles[(i + 1) % tiles.length].classList.add('is-speaking');
    }, every);
  }
  function init() { document.querySelectorAll('[data-k-speak]').forEach(speak); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button.k-switch[role="switch"]');
    if (!b || b.disabled) return;
    var on = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', on ? 'true' : 'false');
    b.dispatchEvent(new CustomEvent('k-switch', { bubbles: true, detail: { on: on } }));
  });
})();

(function () {
  function init(p) {
    var opts = p.querySelectorAll('[data-k-takt]');
    function set(t) {
      p.setAttribute('data-takt', t);
      opts.forEach(function (o) { o.setAttribute('aria-pressed', o.getAttribute('data-k-takt') === t ? 'true' : 'false'); });
      p.querySelectorAll('[data-monat][data-jahr]').forEach(function (e) { e.textContent = e.getAttribute(t === 'jahr' ? 'data-jahr' : 'data-monat'); });
    }
    opts.forEach(function (o) { o.addEventListener('click', function () { set(o.getAttribute('data-k-takt')); }); });
  }
  function boot() { document.querySelectorAll('.k-plans').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

(function () {
  var K = window.K = window.K || {};
  var FOCUS = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var stack = [];

  function kind(el) {
    if (el.classList.contains('k-popover')) return 'popover';
    if (el.classList.contains('k-toast')) return 'toast';
    if (el.classList.contains('k-appshell')) return 'nav';
    return 'modal';
  }
  function focusables(root) {
    return Array.prototype.filter.call(root.querySelectorAll(FOCUS), function (n) { return n.offsetParent !== null || n === document.activeElement; });
  }
  function panelOf(el) { return el.querySelector('.k-dialog__panel, .k-drawer__panel, .k-appshell__side') || el; }
  function lock() { document.documentElement.classList.toggle('k-scroll-lock', stack.some(function (s) { return s.kind === 'modal'; })); }
  function next(fn) { (window.requestAnimationFrame || setTimeout)(function () { fn(); }); }
  function setExpanded(t, v) { if (t && t.hasAttribute('aria-expanded')) t.setAttribute('aria-expanded', v ? 'true' : 'false'); }

  function open(el, trigger) {
    if (!el || el.classList.contains('k-embed')) return;
    var k = kind(el);
    if (k === 'toast') return toast(el);
    if (stack.some(function (s) { return s.el === el; })) return;
    var fromPop = trigger && trigger.closest && trigger.closest('.k-popover');
    if (fromPop) stack.forEach(function (s) { if (s.el === fromPop) trigger = s.trigger; });
    closeKind('popover');
    stack.push({ el: el, trigger: trigger || document.activeElement, kind: k });
    setExpanded(trigger, true);
    if (k === 'nav') {
      el.classList.add('is-nav-open');
    } else {
      K.show(el);
      next(function () { el.classList.add('is-open'); });
    }
    lock();
    next(function () {
      var p = panelOf(el), f = p.querySelector('[autofocus]') || (k === 'popover' ? p.querySelector('.k-popover__item') : null) || focusables(p)[0];
      if (!f) { p.setAttribute('tabindex', '-1'); f = p; }
      f.focus({ preventScroll: true });
    });
  }

  function close(el, keepFocus) {
    var i = -1;
    stack.forEach(function (s, n) { if (s.el === el) i = n; });
    if (i < 0) return;
    var s = stack.splice(i, 1)[0];
    setExpanded(s.trigger, false);
    if (s.kind === 'nav') el.classList.remove('is-nav-open');
    else { el.classList.remove('is-open'); K.hide(el); }
    lock();
    if (!keepFocus && s.trigger && s.trigger.focus && document.contains(s.trigger)) s.trigger.focus({ preventScroll: true });
  }
  function closeKind(k) { stack.filter(function (s) { return s.kind === k; }).forEach(function (s) { close(s.el, true); }); }
  function top() { return stack[stack.length - 1]; }

  function toast(el) {
    clearTimeout(el._kTimer);
    var p = el.hidden ? K.show(el) : Promise.resolve();
    var t = parseInt(el.getAttribute('data-k-timeout'), 10);
    if (t > 0) {
      var arm = function () { clearTimeout(el._kTimer); el._kTimer = setTimeout(function () { if (!el.hidden) K.hide(el); }, t); };
      if (!el._kArmed) {
        el._kArmed = true;
        el.addEventListener('mouseenter', function () { clearTimeout(el._kTimer); });
        el.addEventListener('focusin', function () { clearTimeout(el._kTimer); });
        el.addEventListener('mouseleave', function () { if (!el.hidden) arm(); });
      }
      arm();
    }
    return p;
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-k-open]');
    if (opener) {
      var target = document.getElementById(opener.getAttribute('data-k-open'));
      if (target) {
        e.preventDefault();
        var already = stack.some(function (s) { return s.el === target; });
        if (already && kind(target) === 'popover') close(target); else open(target, opener);
        return;
      }
    }
    var menu = e.target.closest('[data-k-appshell-menu]');
    if (menu) {
      var shell = menu.closest('.k-appshell');
      if (shell) { if (shell.classList.contains('is-nav-open')) close(shell); else open(shell, menu); }
      return;
    }
    var closer = e.target.closest('[data-k-close], .k-dialog__backdrop, .k-drawer__backdrop, .k-appshell__scrim');
    if (closer) {
      var host = closer.closest('.k-dialog, .k-drawer, .k-toast, .k-popover, .k-appshell');
      if (host && host.classList.contains('k-toast')) { clearTimeout(host._kTimer); K.hide(host); return; }
      if (host) { close(host); return; }
    }

    var item = e.target.closest('.k-popover__item');
    if (item) { var pop = item.closest('.k-popover'); if (pop && !pop.classList.contains('k-embed')) close(pop); return; }
    stack.filter(function (s) { return s.kind === 'popover' && !s.el.contains(e.target); }).forEach(function (s) { close(s.el, true); });
  });

  document.addEventListener('keydown', function (e) {
    var s = top();
    if (!s) return;
    if (e.key === 'Escape') { e.preventDefault(); close(s.el); return; }
    if (s.kind === 'popover') {
      var items = Array.prototype.slice.call(s.el.querySelectorAll('.k-popover__item:not([disabled])'));
      var i = items.indexOf(document.activeElement), n = -1;
      if (e.key === 'ArrowDown') n = (i + 1) % items.length;
      else if (e.key === 'ArrowUp') n = (i - 1 + items.length) % items.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = items.length - 1;
      else if (e.key === 'Tab') { close(s.el, true); return; }
      if (n > -1 && items[n]) { e.preventDefault(); items[n].focus(); }
      return;
    }
    if (e.key === 'Tab') {
      var f = focusables(panelOf(s.el));
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panelOf(s.el).contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function (es) { es.forEach(function (en) { if (en.contentRect.width > 767 && en.target.classList.contains('is-nav-open')) close(en.target, true); }); });
    var watch = function () { document.querySelectorAll('.k-appshell').forEach(function (a) { ro.observe(a); }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
  }

  K.overlay = { open: open, close: close, toast: toast };
})();

(function () {
  var K = window.K = window.K || {};
  function chips(g) { return Array.prototype.slice.call(g.querySelectorAll('.k-filterchip:not([disabled])')); }
  function values(g) {
    return chips(g).filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.getAttribute('data-value') || ''; }).filter(function (v) { return v !== ''; });
  }
  function emit(g) {
    g.dispatchEvent(new CustomEvent('k-filterchange', { bubbles: true, detail: { values: values(g), key: g.getAttribute('data-k-filter-key') || 'status' } }));
  }
  function press(g, chip) {
    var multi = g.getAttribute('data-k-select') === 'multi', all = chips(g);
    var isAll = (chip.getAttribute('data-value') || '') === '';
    if (!multi || isAll) {
      all.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
    } else {
      chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      var anyOn = all.some(function (c) { return c.getAttribute('aria-pressed') === 'true' && (c.getAttribute('data-value') || '') !== ''; });
      all.forEach(function (c) { if ((c.getAttribute('data-value') || '') === '') c.setAttribute('aria-pressed', anyOn ? 'false' : 'true'); });
    }
    emit(g);
  }
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.k-filterchip');
    if (!chip || chip.tagName !== 'BUTTON') return;
    var g = chip.closest('.k-filterchips');
    if (g) press(g, chip);
  });
  document.addEventListener('keydown', function (e) {
    var chip = e.target.closest && e.target.closest('.k-filterchip');
    if (!chip) return;
    var g = chip.closest('.k-filterchips'); if (!g) return;
    var all = chips(g), i = all.indexOf(chip), n = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % all.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + all.length) % all.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = all.length - 1;
    if (n > -1) { e.preventDefault(); all[n].focus(); }
  });

  document.addEventListener('k-filterchange', function (e) {
    var root = e.target.closest && e.target.closest('[data-k-filter-list]'); if (!root) return;
    var key = e.detail.key, vals = e.detail.values || [], shown = 0;
    root.querySelectorAll('[data-' + key + ']').forEach(function (it) {
      if (it.closest('.k-filterchips')) return;
      var on = !vals.length || vals.indexOf(it.getAttribute('data-' + key)) > -1;
      it.hidden = !on; if (on) shown++;
    });
    var live = root.querySelector('[data-k-filter-status]');
    if (live) live.textContent = shown + ' ' + (live.getAttribute('data-k-filter-status') || 'items');
  });
  K.filterchip = {
    values: values,
    count: function (chip, n) { var c = chip.querySelector('.k-filterchip__count'); if (c && c.textContent !== String(n)) return K.swap(c, String(n)); return Promise.resolve(); }
  };
})();

(function () {
  var K = window.K = window.K || {};
  function num(s) {
    var t = String(s).replace(/−/g, '-').replace(/\b(EUR|USD|GBP|CHF|d|h|min)\b|[€$£%,\s]/g, '');
    return /^[-+]?\d*\.?\d+$/.test(t) ? parseFloat(t) : null;
  }
  function cellVal(tr, i) { var td = tr.cells[i]; if (!td) return ''; return td.hasAttribute('data-sort') ? td.getAttribute('data-sort') : td.textContent.trim(); }

  function init(root) {
    var table = root.querySelector('.k-dtable'); if (!table || root._kDt) return;
    root._kDt = true;
    var tbody = table.tBodies[0];
    var rows = Array.prototype.filter.call(tbody.rows, function (r) { return !r.classList.contains('k-dtable__empty') && !r.classList.contains('k-dtable__load'); });
    var fixed = Array.prototype.filter.call(tbody.rows, function (r) { return rows.indexOf(r) < 0; });
    var empty = tbody.querySelector('.k-dtable__empty');
    var size = parseInt(root.getAttribute('data-page-size'), 10) || 0;
    var st = { key: 'status', values: [], page: 1 };
    var pager = root.querySelector('.k-dtable-pager'), info = root.querySelector('.k-dtable-pager__info'), pagesBox = root.querySelector('.k-dtable-pager__pages');
    var bulk = root.querySelector('.k-dtable-bulk'), filters = root.querySelector('.k-dtable-bar .k-filterchips'), countEl = root.querySelector('.k-dtable-bulk__count');
    var all = table.querySelector('.k-dtable__all');
    var label = (bulk && bulk.getAttribute('data-k-count-label')) || '{n} selected';

    function matching() {
      return rows.filter(function (r) { return !st.values.length || st.values.indexOf(r.getAttribute('data-' + st.key)) > -1; });
    }
    function render(animate) {
      var m = matching(), pages = size ? Math.max(1, Math.ceil(m.length / size)) : 1;
      st.page = Math.min(Math.max(1, st.page), pages);
      var vis = size ? m.slice((st.page - 1) * size, st.page * size) : m;
      var hide = rows.filter(function (r) { return vis.indexOf(r) < 0 && !r.hidden; });
      var show = rows.filter(function (r) { return vis.indexOf(r) > -1 && r.hidden; });
      var wantEmpty = m.length === 0;
      if (!animate) {
        hide.forEach(function (r) { r.hidden = true; }); show.forEach(function (r) { r.hidden = false; });
        if (empty) empty.hidden = !wantEmpty;
      } else {
        var outs = hide.map(function (r) { return K.hide(r); });
        if (empty && !wantEmpty && !empty.hidden) outs.push(K.hide(empty));
        Promise.all(outs).then(function () {
          show.forEach(function (r) { K.show(r); });
          if (empty && wantEmpty && empty.hidden) K.show(empty);
        });
      }
      paging(m.length, pages, vis.length, animate);
      syncAll();
    }
    function paging(total, pages, shown, animate) {
      if (!pager) return;
      var from = total ? (st.page - 1) * (size || total) + 1 : 0, to = from ? from + shown - 1 : 0;
      var txt = (info && info.getAttribute('data-k-empty') && !total) ? info.getAttribute('data-k-empty') : from + '–' + to + ' of ' + total;
      if (info && info.textContent !== txt) { if (animate) K.swap(info, txt); else info.textContent = txt; }
      if (pagesBox && pagesBox._kPages !== pages) {
        pagesBox._kPages = pages;
        while (pagesBox.firstChild) pagesBox.removeChild(pagesBox.firstChild);
        for (var i = 1; i <= pages; i++) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'k-dtable-pager__page'; b.setAttribute('data-k-page', String(i)); b.textContent = String(i);
          b.setAttribute('aria-label', 'Page ' + i);
          pagesBox.appendChild(b);
        }
      }
      if (pagesBox) Array.prototype.forEach.call(pagesBox.children, function (b) {
        if (+b.getAttribute('data-k-page') === st.page) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      var prev = pager.querySelector('[data-k-page="prev"]'), nxt = pager.querySelector('[data-k-page="next"]');
      if (prev) prev.disabled = st.page <= 1;
      if (nxt) nxt.disabled = st.page >= pages;
    }

    function checks(list) { return list.map(function (r) { return r.querySelector('.k-dtable__check'); }).filter(Boolean); }
    function selected() { return rows.filter(function (r) { var c = r.querySelector('.k-dtable__check'); return c && c.checked; }); }
    function syncAll() {
      if (!all) return;
      var vis = checks(rows.filter(function (r) { return !r.hidden; })), on = vis.filter(function (c) { return c.checked; }).length;
      all.checked = vis.length > 0 && on === vis.length;
      all.indeterminate = on > 0 && on < vis.length;
    }
    function syncSel() {
      rows.forEach(function (r) {
        var c = r.querySelector('.k-dtable__check'); if (!c) return;
        r.classList.toggle('is-selected', c.checked);
        if (c.checked) r.setAttribute('aria-selected', 'true'); else r.removeAttribute('aria-selected');
      });
      var n = selected().length;
      syncAll();
      if (!bulk) return;
      if (countEl) { var t = label.replace('{n}', n); if (n && countEl.textContent !== t) K.swap(countEl, t); }
      if (n && bulk.hidden) { (filters && !filters.hidden ? K.hide(filters) : Promise.resolve()).then(function () { if (selected().length) K.show(bulk); }); }
      else if (!n && !bulk.hidden) { K.hide(bulk).then(function () { if (filters && filters.hidden && !selected().length) K.show(filters); }); }
    }
    root.addEventListener('change', function (e) {
      if (e.target === all) {
        var v = all.checked;
        checks(rows.filter(function (r) { return !r.hidden; })).forEach(function (c) { c.checked = v; });
        syncSel();
      } else if (e.target.classList && e.target.classList.contains('k-dtable__check')) syncSel();
    });

    root.addEventListener('click', function (e) {
      var sortBtn = e.target.closest('.k-dtable__sort');
      if (sortBtn && root.contains(sortBtn)) {
        var th = sortBtn.closest('th'), idx = th.cellIndex;
        var dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        Array.prototype.forEach.call(th.parentNode.cells, function (c) { c.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', dir);
        var sign = dir === 'ascending' ? 1 : -1;
        rows.sort(function (a, b) {
          var x = cellVal(a, idx), y = cellVal(b, idx), nx = num(x), ny = num(y);
          if (nx !== null && ny !== null) return (nx - ny) * sign;
          return x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' }) * sign;
        });
        rows.concat(fixed).forEach(function (r) { tbody.appendChild(r); });
        render(true);
        return;
      }
      var pg = e.target.closest('[data-k-page]');
      if (pg && root.contains(pg)) {
        var v = pg.getAttribute('data-k-page');
        st.page = v === 'prev' ? st.page - 1 : v === 'next' ? st.page + 1 : parseInt(v, 10);
        render(true);
        return;
      }
      if (e.target.closest('[data-k-bulk-clear]')) {
        rows.forEach(function (r) { var c = r.querySelector('.k-dtable__check'); if (c) c.checked = false; });
        syncSel();
        var first = table.querySelector('.k-dtable__all') || table.querySelector('.k-dtable__check');
        if (first) first.focus({ preventScroll: true });
      }
    });

    root.addEventListener('k-filterchange', function (e) {
      st.key = e.detail.key || 'status'; st.values = e.detail.values || []; st.page = 1;
      render(true);
    });

    render(false);
    syncSel();
  }

  function initAll() { document.querySelectorAll('[data-k-dtable]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll); else initAll();
  K.dtable = {
    init: init,
    loading: function (root, on) { var t = root.classList && root.classList.contains('k-dtable') ? root : root.querySelector('.k-dtable'); if (t) t.setAttribute('aria-busy', on ? 'true' : 'false'); }
  };
})();

(function () {
  'use strict';
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function sitzung(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  function setupDismiss(btn) {
    var bar = btn.closest('[data-k-dismissable], .k-announce-bar');
    if (!bar) return;
    var key = 'k-zu:' + (btn.getAttribute('data-k-dismiss') || bar.id || 'bar');
    if (sitzung(key) === '1') { bar.hidden = true; return; }
    btn.addEventListener('click', function () { bar.hidden = true; sitzung(key, '1'); });
  }

  function setupCtabar(bar) {
    if (bar.classList.contains('k-embed')) return;
    if (!('IntersectionObserver' in window)) { bar.classList.add('is-shown'); return; }
    var after = document.querySelector(bar.getAttribute('data-k-ctabar-after') || 'main > :first-child, body > section:first-of-type');
    var hideSel = bar.getAttribute('data-k-ctabar-hide');
    var hides = hideSel ? document.querySelectorAll(hideSel) : [];
    var past = !after, inHide = 0;
    function set() { var an = past && inHide === 0; bar.classList.toggle('is-shown', an); bar.setAttribute('aria-hidden', String(!an)); }
    if (after) new IntersectionObserver(function (en) { past = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; set(); }).observe(after);
    if (hides.length) {
      var seen = new Map();
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
        inHide = 0; seen.forEach(function (v) { if (v) inHide++; }); set();
      });
      Array.prototype.forEach.call(hides, function (h) { io.observe(h); });
    }
    set();
  }

  function setupConsent(box) {
    if (box.classList.contains('k-embed')) return;
    var KEY = 'k-consent', ver = box.getAttribute('data-k-consent-version') || '1';
    var opts = box.querySelector('.k-consent__options'), checks = box.querySelectorAll('input[type=checkbox][name]');
    function lesen() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
    function melden(v) {
      var an = Object.keys(v.choice || {}).filter(function (k) { return v.choice[k]; });
      document.documentElement.setAttribute('data-k-consent', an.length ? an.join(' ') : 'necessary');
      document.dispatchEvent(new CustomEvent('k-consent', { detail: v }));
    }
    function zeigen() {
      var v = lesen();
      Array.prototype.forEach.call(checks, function (c) { if (!c.disabled) c.checked = !!(v && v.choice && v.choice[c.name]); });
      box.hidden = false;
    }
    function speichern(art) {
      var wahl = {};
      Array.prototype.forEach.call(checks, function (c) { if (!c.disabled) wahl[c.name] = art === 'accept' ? true : art === 'reject' ? false : c.checked; });
      var v = { choice: wahl, time: new Date().toISOString(), version: ver };
      try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
      if (box.contains(document.activeElement)) document.activeElement.blur();
      box.hidden = true; if (opts) opts.hidden = true;
      melden(v);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k-consent-act]'); if (!b) return;
      var a = b.getAttribute('data-k-consent-act');
      if (a === 'settings') {
        if (!opts) return;
        opts.hidden = !opts.hidden; b.setAttribute('aria-expanded', String(!opts.hidden));
        var save = box.querySelector('[data-k-consent-act="save"]'); if (save) save.hidden = opts.hidden;
        if (!opts.hidden) { var f = opts.querySelector('input:not([disabled])'); if (f) f.focus(); }
        return;
      }
      speichern(a);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-k-consent-open]')) return;
      e.preventDefault(); zeigen(); var f = box.querySelector('button'); if (f) f.focus();
    });
    var v = lesen();
    if (v && v.version === ver) { box.hidden = true; melden(v); } else zeigen();
  }

  ready(function () {
    each('[data-k-dismiss]', setupDismiss);
    each('.k-ctabar', setupCtabar);
    each('.k-consent', setupConsent);
  });
})();

