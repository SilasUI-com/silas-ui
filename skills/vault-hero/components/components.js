

(function () {
  var root = document.documentElement;
  try {
    var q = new URLSearchParams(location.search).get('modus');
    var m = q || localStorage.getItem('k-modus');
    if ((m === 'hell' || m === 'dunkel') && !root.hasAttribute('data-modus-fest')) root.setAttribute('data-modus', m);
  } catch (e) {}
  function sync() {
    var cur = root.getAttribute('data-modus') || 'hell';
    document.querySelectorAll('[data-k-modus]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kModus === cur)); });
  }
  function closeMega(except) {
    document.querySelectorAll('[data-k-mega][aria-expanded="true"]').forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      var p = document.getElementById(t.dataset.kMega); if (p) p.removeAttribute('data-offen');
      var h = t.closest('.k-header'); if (h) h.removeAttribute('data-offen');
      var s = (h && h.parentElement.querySelector('.k-scrim')); if (s) s.removeAttribute('data-offen');
    });
  }

  function menue(bu, auf) {
    var sh = document.getElementById(bu.dataset.kMenue); if (!sh) return;
    bu.setAttribute('aria-expanded', String(auf)); bu.setAttribute('aria-label', auf ? 'Close menu' : 'Open menu');
    sh.toggleAttribute('data-offen', auf); var h = bu.closest('.k-header'); if (h) h.toggleAttribute('data-offen', auf);
    root.style.overflow = auf ? 'hidden' : '';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k-modus]');
    if (b) { root.setAttribute('data-modus', b.dataset.kModus); try { localStorage.setItem('k-modus', b.dataset.kModus); } catch (e2) {} sync(); return; }
    var t = e.target.closest('[data-k-mega]');
    if (t) {
      var open = t.getAttribute('aria-expanded') !== 'true'; closeMega(t);
      t.setAttribute('aria-expanded', String(open));
      var p = document.getElementById(t.dataset.kMega);
      if (p) { p.querySelectorAll('.k-mega__links > *, .k-mega__feature').forEach(function (el, i) { el.style.setProperty('--i', i); }); p.toggleAttribute('data-offen', open); }
      var h = t.closest('.k-header'); if (h) h.toggleAttribute('data-offen', open);
      var s = h && h.parentElement.querySelector('.k-scrim'); if (s) s.toggleAttribute('data-offen', open);
      return;
    }
    if (e.target.closest('.k-scrim')) { closeMega(); return; }
    var sw = e.target.closest('.k-schalter[role="switch"]');
    if (sw && !sw.disabled) { sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true')); return; }
    var bu = e.target.closest('[data-k-menue]');
    if (bu) { menue(bu, bu.getAttribute('aria-expanded') !== 'true'); return; }
    if (e.target.closest('.k-sheet--seite a')) { document.querySelectorAll('[data-k-menue][aria-expanded="true"]').forEach(function (x) { menue(x, false); }); }
    var d = e.target.closest('[data-k-drop]');
    document.querySelectorAll('.k-drop[data-offen]').forEach(function (x) { if (!d || x !== d.closest('.k-drop')) { x.removeAttribute('data-offen'); var b = x.querySelector('[data-k-drop]'); if (b) b.setAttribute('aria-expanded', 'false'); } });
    if (d) { var w = d.closest('.k-drop'), o2 = !w.hasAttribute('data-offen'); w.toggleAttribute('data-offen', o2); d.setAttribute('aria-expanded', String(o2)); return; }
    var r = e.target.closest('[data-k-sub]');
    if (r) { var o = r.getAttribute('aria-expanded') !== 'true'; r.setAttribute('aria-expanded', String(o));
      var sub = document.getElementById(r.dataset.kSub); if (sub) sub.toggleAttribute('data-offen', o); }
  });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; closeMega();
    document.querySelectorAll('[data-k-menue][aria-expanded="true"]').forEach(function (x) { menue(x, false); x.focus(); });
    document.querySelectorAll('.k-drop[data-offen]').forEach(function (x) { x.removeAttribute('data-offen'); var b = x.querySelector('[data-k-drop]'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } }); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync); else sync();
})();

(function () {
  function setze(el, text) {
    var teile = String(text).split(/(\d[.,\u202f\u00a0](?=\d))/), f = document.createDocumentFragment();
    teile.forEach(function (t) {
      if (/^\d[.,\u202f\u00a0]$/.test(t)) { f.appendChild(document.createTextNode(t[0])); var s = document.createElement('span'); s.className = 'k-ziffern__trenner'; s.textContent = t[1]; f.appendChild(s); }
      else if (t) f.appendChild(document.createTextNode(t));
    });
    el.textContent = ''; el.appendChild(f);
  }
  window.kZiffern = setze;
  function alle() { document.querySelectorAll('.k-ziffern').forEach(function (el) { if (!el.children.length && /\d[.,\u202f\u00a0]\d/.test(el.textContent)) setze(el, el.textContent); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alle); else alle();
})();

(function () {
  function fit(svg) {
    var t = svg.querySelector('text'); if (!t) return;
    var st = getComputedStyle(t), name = t.textContent.trim(); if (!name) return;
    var fs = parseFloat(st.fontSize) || 200, ls = parseFloat(st.letterSpacing) || 0;
    var c = document.createElement('canvas').getContext('2d');
    c.font = st.fontStyle + ' ' + st.fontWeight + ' ' + fs + 'px ' + st.fontFamily;
    if ('fontKerning' in c) c.fontKerning = 'normal';
    var m = c.measureText(name), n = Array.from(name).length;
    var L = -m.actualBoundingBoxLeft, R = m.actualBoundingBoxRight + (n - 1) * ls;
    if (!(R > L)) return;
    var asc = fs * 0.825, h = fs;
    t.setAttribute('x', '0'); t.setAttribute('y', '0'); t.setAttribute('text-anchor', 'start');
    svg.setAttribute('viewBox', L.toFixed(2) + ' ' + (-asc).toFixed(2) + ' ' + (R - L).toFixed(2) + ' ' + h.toFixed(2));
    svg.style.setProperty('--mark-w', ((R - L) / 1000).toFixed(4));
    svg.setAttribute('data-k-fit', '');
  }
  function alle() { document.querySelectorAll('.k-footer__mark').forEach(fit); }
  window.kWortmarke = alle;
  function start() {
    alle();
    if (document.fonts) {
      document.fonts.ready.then(alle);
      document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', alle);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  var zeit = 0, offen = null;
  function zu() { if (offen) { offen.hidden = true; offen = null; } clearTimeout(zeit); }
  function auf(t) { zu(); t.hidden = false; offen = t; zeit = setTimeout(zu, 6000); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k-toast]'); if (b) { var t = document.querySelector(b.getAttribute('data-k-toast')); if (t) auf(t); return; }
    if (e.target.closest('.k-toast__close, .k-toast .k-btn')) zu();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(); });
  ['mouseover', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (offen && offen.contains(e.target)) clearTimeout(zeit); }); });
  ['mouseout', 'focusout'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (offen && offen.contains(e.target) && !offen.contains(e.relatedTarget)) { clearTimeout(zeit); zeit = setTimeout(zu, 6000); } }); });
})();

(function () {
  var root = document.documentElement; root.classList.add('k-js');
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
  function woerter(el) {
    if (el.dataset.kGeteilt || el.getAttribute('data-k-woerter') === 'aus') return; el.dataset.kGeteilt = '1';
    var n = 0, walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return; if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var s = document.createElement('span'); s.className = 'k-wort'; s.style.setProperty('--i', n++); s.textContent = w; frag.appendChild(s);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.classList.contains('k-wort')) walk(c);
      });
    };
    walk(el); el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  }
  function zeiten(play) {
    var objs = Array.prototype.slice.call(play.querySelectorAll('[data-k-obj]'));
    var r0 = play.getBoundingClientRect();
    objs.sort(function (a, b) {
      if (a.hasAttribute('data-k-akzent') !== b.hasAttribute('data-k-akzent')) return a.hasAttribute('data-k-akzent') ? 1 : -1;
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
    });
    var span = parseFloat(getComputedStyle(root).getPropertyValue('--g-span')) || 360, slot = span / Math.max(objs.length, 1);
    objs.forEach(function (o, i) {
      var r = o.getBoundingClientRect(), key = (play.id || '') + i + ':' + Math.round(r.left - r0.left) + ',' + Math.round(r.top - r0.top);
      var t = Math.max(0, Math.min(span, (i + .5) * slot + (hash(key) - .5) * 1.2 * slot));
      o.style.setProperty('--t', Math.round(t) + 'ms');
    });
  }

  var TEIL = { achse: '.k-balken__skala, .k-balken__achse, .k-legende', kontext: '.k-fenster[data-rolle="kontext"]',
    haupt: '.k-fenster:not([data-rolle="kontext"]), .k-feed', reihe: '.k-termin, .k-pop__eintrag, .k-nachricht, .k-einstellung, .k-allok__zeile',
    serie: '.k-balken__stapel > i, .k-balken__b', ziel: '.k-ziel', schwebe: '.k-schwebe' };
  function szeneZeiten(sz) {
    var schritt = parseFloat(getComputedStyle(root).getPropertyValue('--g-step')) || 80, ende = 0;
    function q(sel) { return Array.prototype.slice.call(sz.querySelectorAll(sel)); }
    var plan = [];
    function setze(el, t) { plan.push([el, t]); ende = Math.max(ende, t); }
    q(TEIL.achse).forEach(function (el) { setze(el, 0); });
    q(TEIL.kontext).forEach(function (el, i) { setze(el, schritt * (1 + i)); });
    var t = schritt * 2; q(TEIL.haupt).forEach(function (el) { if (el.matches('.k-schwebe *')) return; setze(el, t); t += schritt; });
    q(TEIL.reihe).forEach(function (el) { if (el.closest('.k-schwebe')) return; t += schritt; setze(el, t); });
    var serien = q(TEIL.serie), t0 = t;
    serien.forEach(function (el) {
      var stapel = el.parentElement.classList.contains('k-balken__stapel'), lage = stapel ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      var saeule = stapel ? Array.prototype.indexOf.call(q('.k-balken__stapel'), el.parentElement) : serien.indexOf(el);
      setze(el, t0 + schritt + lage * 3 * schritt + saeule * 50);
    });
    t = Math.max(t, ende); q(TEIL.ziel).forEach(function (el) { t += schritt; setze(el, t); });
    q(TEIL.schwebe).forEach(function (el) { t += 3 * schritt; setze(el, t); el.querySelectorAll(TEIL.reihe).forEach(function (r) { t += schritt; setze(r, t); }); });

    var max = parseFloat(getComputedStyle(root).getPropertyValue('--g-max-start')) || 450, f = ende > max ? max / ende : 1;
    plan.forEach(function (p) { p[0].style.setProperty('--t', Math.round(p[1] * f) + 'ms'); });
    return ende * f + (parseFloat(getComputedStyle(root).getPropertyValue('--dur-g-in')) || 700);
  }
  var still = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function leben(sz, nach) {
    clearTimeout(sz._kLeben); sz.classList.remove('lebt');
    sz._kLeben = setTimeout(function () {
      sz.classList.add('lebt');
      if (sz.getAttribute('data-k-leben') === 'wechsel' && !sz._kTakt && !still.matches) {
        var alle = parseFloat(getComputedStyle(root).getPropertyValue('--g-swap-every')) || 6000;
        sz._kTakt = setInterval(function () { if (sz.classList.contains('is-shown') && !document.hidden) sz.classList.toggle('is-b'); }, alle);
      }

      if (sz.getAttribute('data-k-leben') === 'zaehler' && !sz._kTakt && !still.matches) {
        var z = sz.querySelector('.k-leben'), roh = z ? z.textContent : '', m = roh.match(/\d[\d.,\u202f\u00a0 ]*\d|\d/);
        if (z && m) {
          var sep = (m[0].match(/[.,\u202f\u00a0 ](?=\d{3}(\D|$))/) || [''])[0], start = parseInt(m[0].replace(/\D/g, ''), 10), schritt = parseFloat(z.getAttribute('data-k-schritt')) || 1, n = 0;
          var fmt = function (v) { var t = String(v); return sep ? t.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : t; };
          var takt = parseFloat(getComputedStyle(root).getPropertyValue('--dur-g-loop')) || 3000;
          sz._kTakt = setInterval(function () {
            if (!sz.classList.contains('is-shown') || document.hidden) return;
            n = (n + 1) % 6; var neu = roh.replace(m[0], fmt(start + n * schritt)); if (window.kZiffern && z.classList.contains('k-ziffern')) window.kZiffern(z, neu); else z.textContent = neu;
            z.classList.remove('is-new'); void z.offsetWidth; z.classList.add('is-new');
          }, takt);
        }
      }
    }, still.matches ? 0 : nach);
  }
  function spiele(play) {
    if (play.hasAttribute('data-k-szene')) { var dauer = szeneZeiten(play); play.classList.remove('is-in'); void play.offsetWidth;
      requestAnimationFrame(function () { play.classList.add('is-in'); leben(play, dauer); }); return; }
    zeiten(play); play.classList.remove('is-in'); void play.offsetWidth; requestAnimationFrame(function () { play.classList.add('is-in'); }); }
  var einmal = null, warten = [];

  function beobachte(el) { if (el.closest('.k-schritte__buehne, [data-k-gesteuert]')) return; if (einmal) einmal.observe(el); else warten.push(el); }

  var ZIEL = 'h1, h2, h3, h4, p, ul, ol, dl, blockquote, figure, table, .k-stage, .k-tile, .k-card, .k-link-card, .k-story, .k-preis, .k-fenster, .k-doc, .k-form, .k-cluster, .k-stat, .k-kunstflaeche';
  var AUS = '.k-header, .k-footer, .k-sheet, .k-mega, .k-drop, .k-zitat, .k-karussell, .k-schritte, .k-rad, [data-k-gesteuert], [data-k-statisch], [data-k-play], [data-k-szene], [data-k-reveal], [data-k-woerter], [data-k-folge], [data-k-kopf] [data-k-woerter] ~ *';

  var KOPF_AUS = '.k-header, .k-footer, .k-sheet, .k-mega, .k-drop, .k-fenster, .k-zitat, .k-karussell, [role="tabpanel"], [data-k-gesteuert], [data-k-statisch], [data-k-play], [data-k-szene], [data-katalog-aus]';
  function koepfe(sec, gemalt, h) {
    sec.querySelectorAll('h1, h2, h3, h4').forEach(function (k) {
      if (k.hasAttribute('data-k-woerter') || k.closest(KOPF_AUS) || k.querySelector('img, svg, input, button')) return;
      if (gemalt && k.getBoundingClientRect().top < h) return;
      k.removeAttribute('data-k-reveal');
      var n = (k.textContent.trim().match(/\S+/g) || []).length;
      k.setAttribute('data-k-woerter', (/^H[34]$/.test(k.tagName) || n <= 3) ? 'kurz' : '');
      var f = k.nextElementSibling, i = 1;
      while (f && i <= 2 && !f.matches('h1, h2, h3, h4, [data-k-woerter], [data-k-folge], [data-k-reveal], [data-k-play], [data-k-szene], .k-kachel, .k-stage')) {
        if (f.matches('p, ul, ol, dl, .k-cta, .k-stack, .k-cluster, .k-chip, .k-preis__betrag, div:not([class])') || f.classList.length) f.setAttribute('data-k-folge', String(i++)); else break;
        f = f.nextElementSibling;
      }
    });
  }
  function automatik() {
    var gemalt = !!(performance.getEntriesByType && performance.getEntriesByType('paint').length), h = window.innerHeight;
    document.querySelectorAll('.k-section').forEach(function (sec) {
      if (sec.closest('[data-k-statisch]')) return;
      koepfe(sec, gemalt, h);
      sec.querySelectorAll(ZIEL).forEach(function (el) {
        if (el.closest(AUS)) return;
        for (var p = el.parentElement; p && p !== sec; p = p.parentElement) if (p.matches(ZIEL)) return;
        if (gemalt && el.getBoundingClientRect().top < h) return;
        el.setAttribute('data-k-reveal', '');
      });
    });
  }
  function start() {
    automatik();
    document.querySelectorAll('[data-k-woerter]').forEach(woerter);
    var gruppen = new Map();
    document.querySelectorAll('[data-k-reveal]').forEach(function (el) {
      var p = el.parentElement, n = gruppen.get(p) || 0; el.style.setProperty('--i', n); gruppen.set(p, n + 1);
    });
    einmal = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; var el = e.target; einmal.unobserve(el);
        if (el.hasAttribute('data-k-play') || el.hasAttribute('data-k-szene')) spiele(el); else el.classList.add('is-in');
        if (el.hasAttribute('data-k-woerter')) { var box = el.closest('[data-k-kopf]') || el.parentElement; box.querySelectorAll('[data-k-folge]').forEach(function (f) { f.classList.add('is-in'); }); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    document.querySelectorAll('[data-k-woerter], [data-k-reveal], [data-k-play], [data-k-szene]').forEach(beobachte); warten.forEach(beobachte); warten = [];
    document.querySelectorAll('[data-k-folge]').forEach(function (f) {
      var box = f.closest('[data-k-kopf]') || f.parentElement; if (!box.querySelector('[data-k-woerter]')) einmal.observe(f);
    });
    sicht = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('is-shown', e.isIntersecting); }); });
    document.querySelectorAll('.k-stage, .k-kunstflaeche, [data-k-play], [data-k-szene]').forEach(function (el) { sicht.observe(el); });
  }
  var sicht = null;
  window.kBewegung = { spiele: spiele, woerter: woerter, beobachte: function (el) { beobachte(el); if (sicht && el.matches('[data-k-szene], [data-k-play]')) sicht.observe(el); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  function zitat(z) {
    var tabs = z.querySelectorAll('.k-zitat__logo'), eintr = z.querySelectorAll('.k-zitat__eintrag');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x, j) { x.setAttribute('aria-current', String(i === j)); });
        eintr.forEach(function (e, j) { e.toggleAttribute('data-aktiv', i === j); e.setAttribute('aria-hidden', String(i !== j)); });
      });
    });
  }
  function karussell(k) {
    var spur = k.querySelector('.k-karussell__spur'), zur = k.querySelector('[data-richtung="zurueck"]'), vor = k.querySelector('[data-richtung="vor"]'), i = 0;
    function schritt() { var a = spur.children[0], b = spur.children[1]; return a ? (b ? b.offsetLeft - a.offsetLeft : a.offsetWidth) : 0; }
    function max() { var w = k.querySelector('.k-karussell__fenster').clientWidth, n = spur.children.length; return Math.max(0, Math.ceil((n * schritt() - w) / schritt() - .05)); }
    function gehe(n) { i = Math.max(0, Math.min(max(), n)); spur.style.translate = (-i * schritt()) + 'px 0';
      if (zur) zur.disabled = i === 0; if (vor) vor.disabled = i >= max();
      Array.prototype.forEach.call(spur.children, function (c, j) { c.toggleAttribute('inert', j < i || j > i + 1); }); }
    if (zur) zur.addEventListener('click', function () { gehe(i - 1); });
    if (vor) vor.addEventListener('click', function () { gehe(i + 1); });
    var x0 = null; spur.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    spur.addEventListener('pointerup', function (e) { if (x0 === null) return; var d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) gehe(i + (d < 0 ? 1 : -1)); });
    k.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') gehe(i + 1); if (e.key === 'ArrowLeft') gehe(i - 1); });
    window.addEventListener('resize', function () { gehe(i); }); gehe(0);
  }

  function schritte(s) {
    var items = Array.prototype.slice.call(s.querySelectorAll('.k-schritt')), bilder = s.querySelectorAll('.k-schritte__buehne > *');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    items.forEach(function (it, j) { var b = it.querySelector('.k-schritt__bild'); if (b && bilder[j] && !b.children.length) { var c = bilder[j].cloneNode(true); c.removeAttribute('data-aktiv'); c.classList.remove('is-in', 'is-shown', 'lebt', 'is-b'); c.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); }); c.querySelectorAll('.is-in').forEach(function (x) { x.classList.remove('is-in'); }); b.replaceWith(c); c.classList.add('k-schritt__bild');
      if (window.kBewegung) { if (c.matches('[data-k-play], [data-k-szene]')) window.kBewegung.beobachte(c); c.querySelectorAll('[data-k-play], [data-k-szene]').forEach(window.kBewegung.beobachte); } } });
    var jetzt = -1, sichtbar = false, ziel = -1, sperre = 0;
    function spieleEinmal(b) {
      var p = b.matches('[data-k-play], [data-k-szene]') ? b : b.querySelector('[data-k-play], [data-k-szene]');
      if (!p || p.hasAttribute('data-k-gespielt') || !window.kBewegung) return; p.setAttribute('data-k-gespielt', ''); window.kBewegung.spiele(p);
    }
    function aktiv(n) {
      if (n !== jetzt) {
        jetzt = n;
        items.forEach(function (it, j) { it.toggleAttribute('data-aktiv', j === n); if (j === n) it.setAttribute('aria-current', 'step'); else it.removeAttribute('aria-current'); });
        bilder.forEach(function (b, j) { b.toggleAttribute('data-aktiv', j === n); });
      }
      if (sichtbar && bilder[n]) spieleEinmal(bilder[n]);
    }

    var buehne = s.querySelector('.k-schritte__buehne');
    function messen() {
      if (ziel >= 0) return;
      var br = buehne && buehne.offsetParent ? buehne.getBoundingClientRect() : null;
      var mitte = br ? br.top + br.height / 2 : window.innerHeight / 2, best = 0, abst = Infinity;
      items.forEach(function (it, j) { var r = it.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mitte); if (d < abst) { abst = d; best = j; } });
      aktiv(best);
    }
    var raf = 0; function bald() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; messen(); }); }
    window.addEventListener('scroll', bald, { passive: true });
    window.addEventListener('resize', bald);
    window.addEventListener('pageshow', bald);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) bald(); });
    items.forEach(function (it, j) {
      it.addEventListener('click', function () {
        ziel = j; aktiv(j); clearTimeout(sperre);
        it.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
        var los = function () { ziel = -1; window.removeEventListener('scrollend', los); bald(); };
        window.addEventListener('scrollend', los); sperre = setTimeout(los, 900);
      });
    });

    new IntersectionObserver(function (es) { es.forEach(function (e) { sichtbar = e.isIntersecting; if (sichtbar) messen(); }); },
      { rootMargin: '0px 0px 35% 0px' }).observe(s);
    aktiv(0); messen();
  }

  function rad(r) {
    var ring = r.querySelector('.k-rad__ring'), tiles = ring ? Array.prototype.slice.call(ring.children) : [], n = tiles.length;
    if (!n) return;
    var name = r.querySelector('.k-rad__name');
    if (!name) { name = document.createElement('p'); name.className = 'k-rad__name'; name.setAttribute('aria-hidden', 'true'); r.appendChild(name); }
    var namen = tiles.map(function (t, i) { t.style.setProperty('--i', i); t.style.setProperty('--rad-t', Math.round((1 - i / n) * 100) + '%'); var sp = document.createElement('span'); sp.textContent = t.getAttribute('aria-label') || ''; name.appendChild(sp); return sp; });
    r.style.setProperty('--n', n);
    var schritt = 0, uhr = null, ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function zeige() {
      var cur = ((schritt % n) + n) % n;
      ring.style.setProperty('--rad-dreh', (-schritt * 360 / n) + 'deg');
      tiles.forEach(function (t, i) { var k = ((i - cur) % n + n) % n; t.style.setProperty('--rad-o', k === 0 || k > 8 ? 1 : (0.1 + 0.1 * k).toFixed(2)); });
      namen.forEach(function (sp, i) { sp.toggleAttribute('data-aktiv', i === cur); });
    }
    zeige();
    if (ruhig) return;
    new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (e.isIntersecting && !uhr) uhr = setInterval(function () { if (!document.hidden) { schritt++; zeige(); } }, 2200);
      if (!e.isIntersecting && uhr) { clearInterval(uhr); uhr = null; }
    }); }).observe(r);
  }
  function start() {
    document.querySelectorAll('.k-rad').forEach(rad);
    document.querySelectorAll('.k-zitat').forEach(zitat);
    document.querySelectorAll('.k-karussell').forEach(karussell);
    document.querySelectorAll('.k-schritte').forEach(schritte);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function () {
  var K = window.K = window.K || {};
  function zeilen(e) {
    var r = document.createRange(); r.selectNodeContents(e);
    var rs = r.getClientRects(), tops = [], i, t;
    for (i = 0; i < rs.length; i++) { if (rs[i].width < 1) continue; t = Math.round(rs[i].top); if (tops.indexOf(t) < 0 && !tops.some(function (x) { return Math.abs(x - t) < 3; })) tops.push(t); }
    return tops.length;
  }
  function zuBreit(e) {
    if (e.scrollWidth > e.clientWidth + 1) return true;
    var s = getComputedStyle(e), frei = e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
    var r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width > frei + 1;
  }
  function passt(el) {
    if (el.scrollWidth > el.clientWidth + 1) return false;

    if (el.classList.contains('k-header__inner')) { var nv = el.querySelector('.k-nav'); if (nv && nv.offsetParent) { var a = nv.getBoundingClientRect(), b = el.getBoundingClientRect(); if (Math.abs((a.left + a.right) / 2 - (b.left + b.right) / 2) > 2) return false; } }
    var a = el.getAttribute('data-k-eng'), z = el.getAttribute('data-k-eng-zeile'), ts, i;
    if (a) { ts = el.querySelectorAll(a); for (i = 0; i < ts.length; i++) if (ts[i].offsetParent && zuBreit(ts[i])) return false; }
    if (z) { ts = el.querySelectorAll(z); for (i = 0; i < ts.length; i++) if (ts[i].offsetParent && zeilen(ts[i]) > 1) return false; }
    return true;
  }
  function stufe(el, kl, merk, w) {
    if (el.classList.contains(kl)) {
      if (w < (el[merk] || Infinity)) return;
      el.classList.remove(kl);
      if (passt(el)) return;
      el.classList.add(kl); el[merk] = w + 1; return;
    }
    if (!passt(el)) { el[merk] = w + 1; el.classList.add(kl); }
  }
  function pruef(el) {
    var w = el.clientWidth; if (!w) return;
    if (el.classList.contains('is-enger')) { stufe(el, 'is-enger', '_kBreit2', w); if (el.classList.contains('is-enger')) return; }
    stufe(el, 'is-eng', '_kBreit', w);
    if (el.classList.contains('is-eng')) stufe(el, 'is-enger', '_kBreit2', w);
  }
  K.eng = function (el) {
    if (el._kEng) return; el._kEng = true; pruef(el);
    if ('ResizeObserver' in window) new ResizeObserver(function () { pruef(el); }).observe(el);
  };
  function init() {

    document.querySelectorAll('.k-mtab').forEach(function (t) {
      var n = parseInt(getComputedStyle(t).getPropertyValue('--spalten'), 10) || 2;
      if (!/(^|\s)k-mtab--s\d/.test(t.className)) t.classList.add('k-mtab--s' + n); else n = +t.className.match(/k-mtab--s(\d)/)[1];
      if (n > 1 && !t.hasAttribute('data-k-eng')) t.setAttribute('data-k-eng', '.k-mtab > *');
    });
    document.querySelectorAll('.k-balken__achse:not([data-k-eng])').forEach(function (t) { t.setAttribute('data-k-eng', '.k-balken__achse > *'); });
    document.querySelectorAll('.k-header__inner, .k-mega, [data-k-eng], [data-k-eng-zeile]').forEach(K.eng);
  }
  function nochmal() { document.querySelectorAll('.k-header__inner, .k-mega, [data-k-eng], [data-k-eng-zeile]').forEach(function (el) { if (!el.classList.contains('is-enger')) pruef(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(nochmal);
})();

(function () {
  'use strict';
  var BANDS = '.k-section--band, [data-k-bandlicht], .k-stage, .k-kunstflaeche';
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HOVER = matchMedia('(hover: hover)').matches;
  var T0 = 100;

  var FRAG = [
    'precision highp float;',
    'uniform vec2 uRes; uniform float uU; uniform float uPr; uniform float uT; uniform vec3 uM; uniform float uPale; uniform vec3 uCut;',
    'uniform vec3 cDeep; uniform vec3 cBase; uniform vec3 cLit; uniform vec3 cHi;',
    'vec2 hash2(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return -1.+2.*fract((p3.xx+p3.yz)*p3.zy);}',
    'float hash1(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}',
    'float gn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.);',
    ' return mix(mix(dot(hash2(i),f),dot(hash2(i+vec2(1.,0.)),f-vec2(1.,0.)),u.x),mix(dot(hash2(i+vec2(0.,1.)),f-vec2(0.,1.)),dot(hash2(i+vec2(1.,1.)),f-vec2(1.,1.)),u.x),u.y);}',
    'const mat2 RT=mat2(.8,.6,-.6,.8);',
    'float fbm3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*gn(p);p=RT*p*2.03+vec2(1.7,9.2);a*=.5;}return s;}',

    'float paper(vec2 pp){vec2 f=pp*1.25;',
    ' float c=.055*fbm3(pp*1.25+vec2(4.,1.))+.014*fbm3(pp*3.4-2.);',
    ' float floc=fbm3(f*24.+fbm3(f*6.)*1.5);float tooth=fbm3(f*130.);',
    ' return c+.0026*floc+.00078*tooth;}',
    'float glass(vec2 q,float t){vec2 w=vec2(fbm3(q*.6),fbm3(q*.6+vec2(4.7,0.)));return fbm3(q+.7*w+vec2(t*.0004,t*.00025));}',
    'void main(){',
    ' vec2 fc=gl_FragCoord.xy;',
    ' vec2 p=vec2(fc.x/uU,1.-(uRes.y-fc.y)/uU)*uCut.z+uCut.xy;',
    ' vec2 uv=fc/uRes;float t=uT;',
    ' float e=1./(uPr*900.);vec2 pp=fc*e;',
    ' float h=paper(pp),hx=paper(pp+vec2(e,0.)),hy=paper(pp+vec2(0.,e));',
    ' vec3 N=normalize(vec3(-(hx-h)/e,-(hy-h)/e,1.));',

    ' float cn=gn(vec2(p.x*.32+p.y*.12-t*.011,t*.0047+3.))+.5*gn(vec2(p.x*.6-p.y*.2-t*.019,t*.0081+9.));',
    ' float clear=smoothstep(-.5,.15,cn);',

    ' vec3 L1=normalize(vec3(-1.,.34,.26));',
    ' vec2 o=vec2(-.35,1.3);vec2 dir=normalize(vec2(1.,-.58));vec2 per=vec2(-dir.y,dir.x);',
    ' vec2 rel=p-o;float along=dot(rel,dir),across=dot(rel,per);',
    ' float pen=(.05+.26*max(along,0.))*(1.+1.3*(1.-clear));',
    ' float halfW=.36+.12*along+.08*fbm3(p*1.5);',
    ' float shaft=smoothstep(halfW+pen,halfW-pen,abs(across+.04*sin(along*1.7)));',
    ' shaft*=exp(-.5*max(along,0.))*(.85+.3*fbm3(p*.8));',

    ' vec2 q=vec2(along*.3,across*1.3)*1.1+N.xy*.035;',
    ' float c0=glass(q,t);float es=.05,eh=.02;',
    ' float lapS=(glass(q+vec2(es,0.),t)+glass(q-vec2(es,0.),t)+glass(q+vec2(0.,es),t)+glass(q-vec2(0.,es),t)-4.*c0)/(es*es);',
    ' float lapH=(glass(q+vec2(eh,0.),t)+glass(q-vec2(eh,0.),t)+glass(q+vec2(0.,eh),t)+glass(q-vec2(0.,eh),t)-4.*c0)/(eh*eh);',
    ' float Is=1./max(.5,1.+.065*lapS),Ih=1./max(.33,1.+.06*lapH);',
    ' float core=pow(max(Ih-1.,0.),1.7)*smoothstep(.9,1.25,Is);',
    ' float caus=.58*Is+.42*Ih+.85*core;',
    ' float ripple=smoothstep(-.28,.3,fbm3(q*vec2(.9,.3)+vec2(7.1,2.3)));',
    ' caus=mix(1.05,caus,(.4+.6*ripple)*(.3+.7*clear));',
    ' float direct=shaft*caus*mix(.38,1.22,clear);',

    ' float sky=.55+.45*smoothstep(-.1,1.1,uv.y+.25*fbm3(p*.7+2.));',
    ' float d1=max(dot(N,L1),0.),f1=L1.z;',
    ' vec3 lp=vec3(uM.x*uRes.x/uU,1.-(1.-uM.y)*uRes.y/uU,.24);vec3 Lv=lp-vec3(p,0.);vec3 L3=normalize(Lv);',
    ' float att=exp(-length(Lv.xy)*2.4)*uM.z;float d3=max(dot(N,L3),0.);',
    ' vec3 alb=mix(cDeep,cBase,.45+.55*sky);',
    ' alb*=1.+.05*fbm3(pp*6.)+.03*gn(pp*40.);',
    ' alb*=mix(vec3(1.),vec3(.92,1.02,1.06),smoothstep(-.3,.4,fbm3(p*.5+7.))*(1.-.8*uPale));',
    ' vec3 Lr=normalize(vec3(-.6,.5,.62));float relief=dot(N,Lr)-Lr.z;',
    ' vec3 cool=vec3(.95,1.,1.05),warm=vec3(1.05,1.,.92);',
    ' vec3 M=cool*(.74+.18*sky+.35*relief)+warm*direct*(1.75+3.6*clamp(d1-f1,-.25,.25))+vec3(att*(.2+2.6*clamp(d3-L3.z,-.2,.2)));',
    ' vec3 col;',
    ' if(uPale<.5){',
    '  col=alb*M+mix(cLit,cHi,.2)*warm*direct*.06*smoothstep(0.,.4,d1-f1);',
    '  float Lu=dot(col,vec3(.2126,.7152,.0722));float k=.06,Lx=.13;',
    '  float Lm=Lu<k?Lu:k+(Lx-k)*(1.-exp(-(Lu-k)/(Lx-k)));col*=Lm/max(Lu,1e-6);',
    ' } else {',
    '  float m=dot(M,vec3(.2126,.7152,.0722));',
    '  col=alb*(.975+(m-.95)*.055);',
    ' }',
    ' col=clamp(col,0.,1.);',
    ' col=mix(col*12.92,1.055*pow(col,vec3(1./2.4))-.055,step(.0031308,col));',
    ' col+=(hash1(fc)+hash1(fc+vec2(17.31,4.7))-1.)/255.;',
    ' gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  var SCHNITTE = [[0, 0, 1], [-0.22, 0.2, 1.3], [0.62, -0.42, 0.9], [-0.42, -0.12, 1.1]];
  var gl = null, glc = null, prog = null, U = {}, bands = [], raf = 0, pruefer = null;

  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function farbe(el, name, probe) {
    probe.style.color = 'var(' + name + ')';
    var s = getComputedStyle(probe).color, m = s.match(/[\d.]+/g).map(Number);
    var rgb = s.indexOf('color(') === 0 ? m.slice(0, 3).map(function (x) { return x * 255; }) : m.slice(0, 3);
    return rgb.map(lin);
  }
  function palette(b) {
    var probe = document.createElement('i'); probe.style.display = 'none'; b.el.appendChild(probe);
    var deep = farbe(b.el, '--band-deep, var(--dark-deep)', probe), base = farbe(b.el, '--band-base, var(--dark)', probe), lit = farbe(b.el, '--band-lit, var(--accent)', probe), on = farbe(b.el, '--band-on, var(--on-dark)', probe);
    probe.remove();
    b.pal = { cDeep: deep, cBase: base, cLit: lit, cHi: lit.map(function (x, i) { return x * 0.7 + on[i] * 0.105; }) };
    b.pale = (0.2126 * base[0] + 0.7152 * base[1] + 0.0722 * base[2]) > 0.3 ? 1 : 0;
  }

  function startGL() {
    glc = document.createElement('canvas');
    gl = glc.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
    if (!gl) return false;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var v = sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'), f = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!v || !f) { gl = null; return false; }
    prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return false; }
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['uRes', 'uU', 'uPr', 'uT', 'uM', 'uPale', 'uCut', 'cDeep', 'cBase', 'cLit', 'cHi'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    glc.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; bands.forEach(function (b) { b.cv.style.opacity = 0; }); });
    return true;
  }

  function groesse(b) {
    var r = b.el.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    var cap = 2.0e6; if (w * h > cap) { var k = Math.sqrt(cap / (w * h)); w = Math.round(w * k); h = Math.round(h * k); }
    if (b.cv.width === w && b.cv.height === h) return;
    b.cv.width = w; b.cv.height = h; b.pr = w / Math.max(1, r.width);
    b.dirty = true; if (gl && b.shown) zeichne(b, zeit());
  }

  function zeichne(b, t) {
    var w = b.cv.width, h = b.cv.height;
    if (glc.width < w || glc.height < h) { glc.width = Math.max(glc.width, w); glc.height = Math.max(glc.height, h); }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U.uRes, w, h); gl.uniform1f(U.uU, Math.max(h, w / 1.6)); gl.uniform1f(U.uPr, b.pr);
    gl.uniform1f(U.uT, t); gl.uniform3f(U.uM, b.pos[0], b.pos[1], b.on); gl.uniform1f(U.uPale, b.pale); gl.uniform3f(U.uCut, b.cut[0], b.cut[1], b.cut[2]);
    for (var k in b.pal) gl.uniform3fv(U[k], b.pal[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    b.ctx.drawImage(glc, 0, glc.height - h, w, h, 0, 0, w, h);
    if (!b.shown) { b.shown = true; b.cv.style.opacity = 1; }
    b.dirty = false;
  }

  function zeit() { return REDUCED ? T0 : T0 + performance.now() / 1000; }

  function tick(now) {
    raf = 0; if (!gl || document.hidden) return;
    var weiter = false, t = zeit();
    bands.forEach(function (b) {
      if (!b.sicht) return;
      var dt = Math.min(0.05, (now - (b.last || now)) / 1000); b.last = now;
      var kk = 22, c = 2 * Math.sqrt(kk), bewegt = false;
      for (var i = 0; i < 2; i++) { var a = kk * (b.tgt[i] - b.pos[i]) - c * b.vel[i]; b.vel[i] += a * dt; b.pos[i] += b.vel[i] * dt; if (Math.abs(b.vel[i]) > 1e-4 || Math.abs(b.tgt[i] - b.pos[i]) > 1e-4) bewegt = true; }
      var on0 = b.on; b.on += (b.onT - b.on) * (1 - Math.exp(-dt * (b.onT ? 2.2 : 1.1))); if (Math.abs(b.on - on0) > 1e-4) bewegt = true;
      var faellig = b.dirty || (bewegt && now - (b.drawn || 0) > 33) || now - (b.drawn || 0) > 500;
      if (faellig) { zeichne(b, t); b.drawn = now; }
      weiter = true;
    });
    if (weiter && !REDUCED) raf = requestAnimationFrame(tick);
  }
  function wecken() {
    if (!gl) return;
    if (REDUCED) { bands.forEach(function (b) { if (b.sicht && b.dirty) zeichne(b, T0); }); return; }
    if (!raf && !document.hidden) raf = requestAnimationFrame(tick);
  }

  function anmelden(el) {
    if (el._kBandlicht) return; el._kBandlicht = true;
    var cv = document.createElement('canvas'); cv.className = 'k-bandlicht'; cv.setAttribute('aria-hidden', 'true');
    el.insertBefore(cv, el.firstChild);
    var b = { el: el, cv: cv, ctx: cv.getContext('2d', { alpha: false }), pos: [0.7, 0.6], vel: [0, 0], tgt: [0.7, 0.6], on: 0, onT: 0, sicht: false, cut: SCHNITTE[+el.getAttribute('data-k-schnitt') || 0] || SCHNITTE[0] };
    palette(b); groesse(b); bands.push(b);
    if (HOVER && !REDUCED) {
      el.addEventListener('pointermove', function (ev) { var r = el.getBoundingClientRect(); b.tgt = [(ev.clientX - r.left) / r.width, 1 - (ev.clientY - r.top) / r.height]; b.onT = 1; wecken(); });
      el.addEventListener('pointerleave', function () { b.onT = 0; wecken(); });
    }
    new ResizeObserver(function () { groesse(b); wecken(); }).observe(el);
    pruefer.observe(el);
  }

  function start() {
    var els = document.querySelectorAll(BANDS);
    if (!els.length || !startGL()) return;
    pruefer = new IntersectionObserver(function (es) {
      es.forEach(function (e) { bands.forEach(function (b) { if (b.el === e.target) { b.sicht = e.isIntersecting; if (b.sicht) b.dirty = true; } }); });
      wecken();
    }, { rootMargin: '100px 0px' });
    els.forEach(anmelden);
    document.addEventListener('visibilitychange', wecken);

    new MutationObserver(function () { bands.forEach(function (b) { palette(b); b.dirty = true; }); wecken(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-modus', 'data-band', 'class', 'style'] });
  }

  window.kBandlicht = { neu: function (el) { if (gl && pruefer) { anmelden(el); wecken(); } },
    jetzt: function () { if (gl) bands.forEach(function (b) { zeichne(b, zeit()); }); } };

  function spaet() {
    var los = false;
    function go() { if (los) return; los = true; (window.requestIdleCallback || function (f) { setTimeout(f, 1); })(start, { timeout: 600 }); }
    try { new PerformanceObserver(function (l) { if (l.getEntries().some(function (e) { return e.name === 'first-contentful-paint'; })) go(); }).observe({ type: 'paint', buffered: true }); } catch (e) {}
    setTimeout(go, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', spaet); else spaet();
})();

(function () {
  var SEL = 'img.k-foto, .k-person__ava > img, .k-nachricht__ava > img, .a-ava > img';
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)');
  function zeigen(img, sofort) {
    img.setAttribute('data-foto', 'da');
    if (!sofort && !ruhig.matches && img.animate) img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.22, .61, .36, 1)' });
  }
  function fertig(img) {
    var d = img.decode ? img.decode() : Promise.resolve();
    d.then(function () { zeigen(img, false); }, function () { if (img.naturalWidth) zeigen(img, false); else img.setAttribute('data-foto', 'fehler'); });
  }
  function anmelden(img) {
    if (img.hasAttribute('data-foto')) return;
    if (img.complete && img.naturalWidth) { zeigen(img, true); return; }
    if (img.complete && img.currentSrc) { img.setAttribute('data-foto', 'fehler'); return; }
    img.setAttribute('data-foto', 'laedt');
    img.addEventListener('load', function () { fertig(img); }, { once: true });
    img.addEventListener('error', function () { img.setAttribute('data-foto', 'fehler'); }, { once: true });
  }
  document.querySelectorAll(SEL).forEach(anmelden);
})();

document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-k-medien]'); if (!b) return;
  var v = b.getAttribute('data-k-medien'), h = document.documentElement;
  if (v) h.setAttribute('data-medien', v); else h.removeAttribute('data-medien');
  document.querySelectorAll('[data-k-medien]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
});

