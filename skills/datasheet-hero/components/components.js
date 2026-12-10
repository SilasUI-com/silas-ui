

(function () {
  var root = document.documentElement;
  try { var m = localStorage.getItem('k-modus'); if (m === 'hell' || m === 'dunkel') root.setAttribute('data-modus', m); } catch (e) {}
  function sync() { var cur = root.getAttribute('data-modus') || 'dunkel'; document.querySelectorAll('[data-k-modus]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kModus === cur)); }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k-modus]'); if (!b) return;
    root.setAttribute('data-modus', b.dataset.kModus); try { localStorage.setItem('k-modus', b.dataset.kModus); } catch (e2) {} sync();
  });

  function flaeche() { if (document.getElementById('k-flaeche')) return; var d = document.createElement('div'); d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg width="0" height="0" style="position:absolute" focusable="false"><defs><linearGradient id="k-flaeche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent-surface)"/><stop offset="1" style="stop-color:var(--accent-surface);stop-opacity:.45"/></linearGradient></defs></svg>';
    document.body.appendChild(d.firstChild); }
  function start() { sync(); flaeche(); }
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
    var a = el.getAttribute('data-k-eng'), z = el.getAttribute('data-k-eng-zeile'), ts, i;
    if (a) { ts = el.querySelectorAll(a); for (i = 0; i < ts.length; i++) if (ts[i].offsetParent && zuBreit(ts[i])) return false; }
    if (z) { ts = el.querySelectorAll(z); for (i = 0; i < ts.length; i++) if (ts[i].offsetParent && zeilen(ts[i]) > 1) return false; }
    return true;
  }
  function pruef(el) {
    var w = el.clientWidth; if (!w) return;
    if (el.classList.contains('is-eng')) {
      if (w < (el._kBreit || Infinity)) return;
      el.classList.remove('is-eng');
      if (passt(el)) return;
      el.classList.add('is-eng'); el._kBreit = w + 1; return;
    }
    if (!passt(el)) { el._kBreit = w + 1; el.classList.add('is-eng'); }
  }
  K.eng = function (el) {
    if (el._kEng) return; el._kEng = true; pruef(el);
    if ('ResizeObserver' in window) new ResizeObserver(function () { pruef(el); }).observe(el);
  };
  function init() {
    document.querySelectorAll('.k-ticket__steps:not([data-k-eng])').forEach(function (e) { e.setAttribute('data-k-eng', '.k-ticket__step'); });
    document.querySelectorAll('.k-bars__xs:not([data-k-eng])').forEach(function (e) { e.setAttribute('data-k-eng', '.k-bars__x'); });
    document.querySelectorAll('.k-header__inner, .k-mega, [data-k-eng], [data-k-eng-zeile]').forEach(K.eng);
  }
  function nochmal() { document.querySelectorAll('.k-header__inner, .k-mega, [data-k-eng], [data-k-eng-zeile]').forEach(function (el) { if (!el.classList.contains('is-eng')) pruef(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(nochmal);
})();

(function () {
  var K = window.K = window.K || {};
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  function ms(name, fb) { var v = getComputedStyle(root).getPropertyValue(name).trim(), n = parseFloat(v); if (isNaN(n)) return fb; return /ms$/.test(v) ? n : (/s$/.test(v) ? n * 1000 : n); }
  function hash(i) { return ((i + 1) * 2654435761 >>> 0) % 1000 / 1000; }
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

  var POOL = '░▒▓█/\\|+*#=<>:.0123456789ABCDEFGHJKLMNPRSTUVXYZ';
  var H_SEL = 'main :is(h1, h2, h3, h4)';
  function woerter(h) {
    var w = [], walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), n, tn = [];
    while ((n = walk.nextNode())) tn.push(n);
    tn.forEach(function (t) {
      if (!t.nodeValue.trim()) return;
      var frag = document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var s = document.createElement('span'); s.className = 'k-gw'; s.textContent = part; frag.appendChild(s); w.push(s);
      });
      t.parentNode.replaceChild(frag, t);
    });
    return w;
  }
  function ausrollen(ws) {
    var hs = [];
    ws.forEach(function (w) { var p = w.parentNode; if (!p) return; if (hs.indexOf(p) < 0) hs.push(p); p.replaceChild(document.createTextNode(w.textContent), w); });
    hs.forEach(function (p) { p.normalize(); });
  }
  var STOP = false;
  document.addEventListener('k-endzustand', function () { STOP = true; ausrollen(Array.prototype.slice.call(document.querySelectorAll('.k-gw'))); });
  function aufbauStart(h) {
    if (STOP) { h.classList.add('is-in'); return; }
    var ws = woerter(h);
    if (!ws.length) { h.classList.add('is-in'); return; }
    var TICK = ms('--art-step-d2', 80), MAX = ms('--dur-aufbau', 600);
    var chars = [], i = 0;
    ws.forEach(function (w) { w.style.setProperty('--gw-c', getComputedStyle(w).color); w.setAttribute('data-g', ''); w.__z = w.textContent.split('').map(function (c) { return { c: c, i: i++ }; }); w.__z.forEach(function (z) { chars.push(z); }); });
    var n = chars.length, ticksMax = Math.max(3, Math.floor(MAX / TICK)), spreadT = Math.max(1, ticksMax - 3);
    chars.forEach(function (z) {
      var base = z.i / Math.max(1, n - 1) * spreadT;
      z.s = Math.min(spreadT, Math.max(0, Math.round(base + (hash(z.i) - 0.5) * 1.6)));
      z.l = z.s + 1 + Math.floor(hash(z.i + 97) * 3); z.g = '';
    });
    h.classList.add('is-in');
    var t = 0;
    function frame() {
      var offen = 0;
      if (STOP) { ausrollen(ws); return; }
      ws.forEach(function (w) {
        if (!w.hasAttribute('data-g')) return;
        var s = '', fertig = true;
        w.__z.forEach(function (z) {
          if (t >= z.l) { s += z.c; return; }
          fertig = false;
          if (t >= z.s) { var g; do { g = POOL.charAt(Math.floor(Math.random() * POOL.length)); } while (g === z.g); z.g = g; s += g; }
          else s += ' ';
        });
        if (fertig) w.removeAttribute('data-g'); else { w.setAttribute('data-g', s); offen++; }
      });
      t++;
      if (offen && t <= ticksMax + 3 && !STOP) setTimeout(frame, TICK); else ausrollen(ws);
    }
    frame();
  }
  K.aufbau = function () {
    var hs = Array.prototype.slice.call(document.querySelectorAll(H_SEL)).filter(function (h) { return !h.closest('[data-grafik], [data-katalog~="beschriftung"]'); });
    if (!root.classList.contains('k-js') || reduce || !('IntersectionObserver' in window)) { hs.forEach(function (h) { h.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.filter(function (e) { return e.isIntersecting; }).forEach(function (e) { io.unobserve(e.target); aufbauStart(e.target); });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    hs.forEach(function (h) { h.setAttribute('data-reveal', ''); io.observe(h); });
  };

  var C30 = Math.cos(Math.PI / 6), S30 = 0.5, U = 20;
  function P(x, y, z) { return [(x - y) * C30 * U, ((x + y) * S30 - z) * U]; }
  function poly(pts, cls, g) { return el('polygon', { points: pts.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '), 'class': cls }, g); }
  function line(pts, cls, g) { return el('path', { d: pts.map(function (p, i) { var q = P(p[0], p[1], p[2]); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(''), 'class': cls }, g); }
  function box(g, x, y, z, w, d, h, ohneDetail) {
    poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], 'iso-links', g);
    poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], 'iso-rechts', g);
    poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], 'iso-oben', g);
    if (!ohneDetail) detail(g, x, y, z, w, d, h);
  }

  function detail(g, x, y, z, w, d, h, ohneFugen) {
    var zt = z + h, i = Math.min(0.25, w / 8, d / 8), zs = zt - Math.min(0.35, h * 0.18), k, n, t;
    if (w >= 1.2 && d >= 1.2) line([[x + i, y + i, zt], [x + w - i, y + i, zt], [x + w - i, y + d - i, zt], [x + i, y + d - i, zt], [x + i, y + i, zt]], 'iso-detail', g);
    if (h < 0.8) return;
    line([[x, y + d, zs], [x + w, y + d, zs], [x + w, y, zs]], 'iso-detail', g);
    n = ohneFugen ? 0 : Math.floor(w / 2); for (k = 1; k < n; k++) { t = x + w * k / n; line([[t, y + d, z], [t, y + d, zs]], 'iso-detail', g); }
    for (t = y + 0.45; t < y + d - 0.2; t += 0.45) line([[x + w, t, z + 0.12], [x + w, t, zs - 0.12]], 'iso-schraffur', g);
  }
  var TEIL = {
    board: function (g, o) { var x = o.x, y = o.y, w = o.w, d = o.d, zt = (o.z || 0) + (o.h || 0.15), i = 0.5;
      box(g, x, y, o.z || 0, w, d, o.h || 0.15, true); g.querySelectorAll('polygon').forEach(function (p) { p.classList.add('iso-platte'); });
      line([[x + i, y + i, zt], [x + w - i, y + i, zt], [x + w - i, y + d - i, zt], [x + i, y + d - i, zt], [x + i, y + i, zt]], 'iso-detail iso-strich', g);
      [[x, y], [x + w, y], [x + w, y + d], [x, y + d]].forEach(function (c) { var sx = c[0] === x ? 1 : -1, sy = c[1] === y ? 1 : -1;
        line([[c[0] + sx * 0.15, c[1] + sy * 0.15, zt], [c[0] + sx * 0.15, c[1] + sy * 0.6, zt]], 'iso-detail', g); line([[c[0] + sx * 0.15, c[1] + sy * 0.15, zt], [c[0] + sx * 0.6, c[1] + sy * 0.15, zt]], 'iso-detail', g); }); },
    box: function (g, o) { box(g, o.x, o.y, o.z || 0, o.w, o.d, o.h || 1); },
    part: function (g, o) { box(g, o.x, o.y, o.z || 0, o.w || 0.6, o.d || 0.4, o.h || 0.3); },
    dach: function (g, o) {
      var z = o.z || 0, h = o.h || 1.2, x = o.x, y = o.y, w = o.w, d = o.d, m = y + d / 2;
      poly([[x, y + d, z], [x + w, y + d, z], [x + w, m, z + h], [x, m, z + h]], 'iso-oben', g);
      poly([[x + w, y, z], [x + w, y + d, z], [x + w, m, z + h]], 'iso-rechts', g);
      for (var q = 1; q < 4; q++) { var f = q / 4; line([[x, y + d - f * d / 2, z + f * h], [x + w, y + d - f * d / 2, z + f * h]], 'iso-detail', g); }
      for (var c = 1, nc = Math.max(1, Math.floor(w / 1.5)); c < nc; c++) line([[x + w * c / nc, y + d, z], [x + w * c / nc, m, z + h]], 'iso-detail', g);
      for (var t = y + 0.45; t < y + d - 0.2; t += 0.45) { var zz = h * (1 - Math.abs(t - m) / (d / 2)); if (zz > 0.3) line([[x + w, t, z + 0.1], [x + w, t, z + zz - 0.15]], 'iso-schraffur', g); }
    },
    zylinder: function (g, o) {
      var r = o.r || 1, z = o.z || 0, h = o.h || 2, cx = o.x + r, cy = o.y + r, N = 28, ring = function (zz) { var p = []; for (var k = 0; k < N; k++) { var t = k / N * Math.PI * 2; p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), zz]); } return p; };
      var unten = ring(z), oben = ring(z + h), front = [], back = [];
      for (var k = 0; k < N; k++) { var t = k / N * Math.PI * 2; (Math.cos(t) + Math.sin(t) > -0.01 ? front : back).push(k); }
      var a = Math.round(N * 7 / 8) % N, seite = [];
      for (var q = 0; q <= N / 2; q++) seite.push(unten[(a + q) % N]);
      for (var q2 = N / 2; q2 >= 0; q2--) seite.push(oben[(a + q2) % N]);
      poly(seite, 'iso-links', g); poly(oben, 'iso-oben', g);
      [h / 3, h * 2 / 3].forEach(function (hz) { if (h < 1) return; var b = []; for (var q3 = 0; q3 <= N / 2; q3++) { var t3 = (a + q3) % N / N * Math.PI * 2; b.push([cx + r * Math.cos(t3), cy + r * Math.sin(t3), z + hz]); } line(b, 'iso-detail', g); });
      if (r >= 0.6) { var lid = []; for (var q4 = 0; q4 <= N; q4++) { var t4 = q4 / N * Math.PI * 2; lid.push([cx + r * 0.72 * Math.cos(t4), cy + r * 0.72 * Math.sin(t4), z + h]); } line(lid, 'iso-detail', g); }
      for (var q5 = 2; q5 < N / 2; q5 += 3) { var t5 = (a + q5) % N / N * Math.PI * 2; if (Math.cos(t5) - Math.sin(t5) < 0.2) continue; line([[cx + r * Math.cos(t5), cy + r * Math.sin(t5), z + 0.1], [cx + r * Math.cos(t5), cy + r * Math.sin(t5), z + h - 0.1]], 'iso-schraffur', g); }
    },
    rack: function (g, o) {
      var z = o.z || 0, h = o.h || 4, n = o.n || 8;
      box(g, o.x, o.y, z, o.w, o.d, h, true); detail(g, o.x, o.y, z, o.w, o.d, h, true);
      for (var i = 1; i < n; i++) { var zz = z + h * i / n; line([[o.x + 0.15, o.y + o.d, zz], [o.x + o.w - 0.15, o.y + o.d, zz]], 'iso-schlitz', g); }
      for (var j = 0; j < n; j++) { var zu = z + h * (j + 0.5) / n; line([[o.x + 0.35, o.y + o.d, zu], [o.x + 0.75, o.y + o.d, zu]], 'iso-detail', g); line([[o.x + o.w - 0.5, o.y + o.d, zu], [o.x + o.w - 0.35, o.y + o.d, zu]], 'iso-detail iso-led', g); }
    },
    cable: function (g, o) { line(o.pfad || [], 'iso-linie', g); }
  };
  K.iso = function (fig) {
    var list; try { list = JSON.parse(fig.getAttribute('data-k-iso')); } catch (e) { return; }
    var svg = el('svg', { 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMid meet' });
    var rang = function (o) { return o.t === 'board' ? -1e3 : (o.t === 'cable' ? 1e3 : ((o.z > 0 ? 500 + o.z * 10 : 0) + o.x + (o.w || 0) + o.y + (o.d || 0))); };
    list.slice().sort(function (a, b) { return rang(a) - rang(b); }).forEach(function (o) {
      var g = el('g', { 'data-iso-teil': o.t, 'data-k-part': '' }, svg);
      if (o.fokus) g.setAttribute('data-fokus', ''); if (o.ton) g.setAttribute('data-ton', o.ton); if (o.zustand) g.setAttribute('data-zustand', o.zustand);
      (TEIL[o.t] || TEIL.box)(g, o);
    });
    fig.insertBefore(svg, fig.firstChild);
    var b = svg.getBBox ? null : null;
    try { b = svg.getBBox(); } catch (e) {}
    if (!b || !b.width) { var xs = [], ys = []; svg.querySelectorAll('polygon').forEach(function (p) { p.getAttribute('points').split(' ').forEach(function (q) { var a = q.split(','); xs.push(+a[0]); ys.push(+a[1]); }); });
      b = { x: Math.min.apply(0, xs), y: Math.min.apply(0, ys), width: Math.max.apply(0, xs) - Math.min.apply(0, xs), height: Math.max.apply(0, ys) - Math.min.apply(0, ys) }; }
    var pad = 6; svg.setAttribute('viewBox', [b.x - pad, b.y - pad, b.width + 2 * pad, b.height + 2 * pad].map(function (v) { return v.toFixed(1); }).join(' '));
  };

  K.textur = function (host) {

    var art = host.getAttribute('data-textur'); if (!art || art === 'ohne') return;
    var band = host.querySelector('.m-band') || host;
    var rows = Math.max(12, Math.ceil(band.getBoundingClientRect().height / 15) + 2);
    ['links', 'rechts'].forEach(function (seite, si) {
      var z = [];
      for (var r = 0; r < rows; r++) {
        var n = si ? rows - r : r, s;
        if (n % 10 === 0) s = '\u2500\u2500\u2500\u2500\u2500 ' + String(n * 2).padStart(3, '0');
        else if (n % 5 === 0) s = '\u2500\u2500\u2500';
        else s = '\u2500';
        z.push(si ? s.split('').reverse().join('').replace(/(\d+)/, function (d) { return d.split('').reverse().join(''); }) : s);
      }
      var pre = document.createElement('pre'); pre.className = 'k-textur k-textur--' + seite; pre.setAttribute('aria-hidden', 'true'); pre.textContent = z.join('\n');
      band.insertBefore(pre, band.firstChild);
    });
  };

  K.stapel = function (box) {
    var reihen = (box.getAttribute('data-k-reihen') || '').split('|').map(function (r) { return r.split(',').map(Number); }).filter(function (r) { return r.length > 1; });
    if (!reihen.length) return;
    var n = reihen[0].length, W = 600, H = 240, sum = [], max = 0;
    for (var i = 0; i < n; i++) { var s = 0; reihen.forEach(function (r) { s += r[i] || 0; }); max = Math.max(max, s); }
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    for (var k = 1; k <= 4; k++) el('path', { d: 'M0 ' + (H - H * k / 4) + 'H' + W, 'class': 's-raster' }, svg);
    var unten = new Array(n).fill(0);
    reihen.forEach(function (r, ri) {
      var oben = unten.map(function (u, i) { return u + (r[i] || 0); });
      var x = function (i) { return (i / (n - 1) * W).toFixed(1); }, y = function (v) { return (H - v / max * H * 0.94).toFixed(1); };
      var d = 'M' + x(0) + ' ' + y(oben[0]);
      for (var i = 1; i < n; i++) d += 'L' + x(i) + ' ' + y(oben[i]);
      for (var j = n - 1; j >= 0; j--) d += 'L' + x(j) + ' ' + y(unten[j]);
      el('path', { d: d + 'Z', 'class': 's-' + (ri + 1), 'data-k-part': '' }, svg);
      unten = oben;
    });
    box.insertBefore(svg, box.firstChild);
  };

  K.pfad = function (pre) {

    var list = document.querySelector(pre.getAttribute('data-k-pfad') || ''); if (!list) return;
    var steps = Array.prototype.slice.call(list.children), cs = getComputedStyle(pre), lh = parseFloat(cs.lineHeight) || 16;
    function zeichnen() {
      var top = pre.getBoundingClientRect().top, last = steps[steps.length - 1].getBoundingClientRect();
      var rows = Math.max(4, Math.round((last.bottom - top) / lh) + 1);
      var at = steps.map(function (s) { var t = s.querySelector('h3, h4, .k-card__title') || s; var b = t.getBoundingClientRect(); return Math.max(0, Math.round((b.top - top + b.height / 2) / lh - 0.5)); });
      var cols = 24, x = 2, grid = []; for (var r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '));
      var put = function (r, c, ch) { if (r >= 0 && r < rows && c >= 0 && c < cols) grid[r][c] = ch; };
      for (var r1 = at[0]; r1 < rows; r1++) put(r1, x, '\u250a');
      at.forEach(function (r, i) {
        put(r, x, i === steps.length - 1 ? '\u25c6' : '\u25c7');
        for (var c = x + 2; c < cols; c++) put(r, c, c % 2 ? '\u2500' : ' ');
        put(r, cols - 1, '\u2524');
      });
      pre.textContent = grid.map(function (g) { return g.join('').replace(/\s+$/, ''); }).join('\n');
    }
    zeichnen();
    var breite = 0; if ('ResizeObserver' in window) new ResizeObserver(function (e) { var w = Math.round(e[0].contentRect.width); if (w !== breite) { breite = w; zeichnen(); } }).observe(list);
  };

  K.filter = function (box) {
    var list = document.querySelector(box.getAttribute('data-k-filter') || ''); if (!list) return;
    var felder = box.querySelectorAll('[data-k-filter-feld]'), flags = box.querySelectorAll('[data-k-filter-flag]'),
        chips = box.querySelectorAll('.k-filterchips[data-key]');
    function anwenden() {
      Array.prototype.forEach.call(list.children, function (row) {
        var ok = true;
        felder.forEach(function (f) { var v = f.value, k = f.getAttribute('data-k-filter-feld'); if (v && (row.getAttribute('data-' + k) || '') !== v) ok = false; });
        flags.forEach(function (f) { if (f.checked && !row.hasAttribute('data-' + f.getAttribute('data-k-filter-flag'))) ok = false; });
        chips.forEach(function (g) {
          var k = g.getAttribute('data-key'), vals = Array.prototype.map.call(g.querySelectorAll('.k-filterchip[aria-pressed="true"]'), function (c) { return c.getAttribute('data-value') || ''; }).filter(Boolean);
          if (vals.length && vals.indexOf(row.getAttribute('data-' + k) || '') < 0) ok = false;
        });
        row.hidden = !ok;
      });
    }
    box.addEventListener('change', anwenden);
    box.addEventListener('k-filterchange', anwenden);
  };

  function init() {
    document.querySelectorAll('[data-k-filter]').forEach(K.filter);
    document.querySelectorAll('[data-k-iso]').forEach(K.iso);
    document.querySelectorAll('[data-textur]').forEach(K.textur);
    document.querySelectorAll('.k-stapel[data-k-reihen]').forEach(K.stapel);
    document.querySelectorAll('pre[data-k-pfad]').forEach(K.pfad);
    K.aufbau();
  }
  init();
})();

(function () {
  var K = window.K = window.K || {};
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var probe = null;
  function ms(name, fb) {
    var v = getComputedStyle(root).getPropertyValue(name).trim(), n = parseFloat(v);
    if (isNaN(n) || /calc|var\(/.test(v)) {
      if (!probe) { probe = document.createElement('i'); probe.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden'; (document.body || root).appendChild(probe); }
      probe.style.transitionDuration = 'var(' + name + ')';
      var t = getComputedStyle(probe).transitionDuration; n = parseFloat(t); if (!isNaN(n)) n = /ms$/.test(t) ? n : n * 1000;
    } else if (/s$/.test(v) && !/ms$/.test(v)) n = n * 1000;
    return isNaN(n) ? fb : n;
  }
  K.ms = ms;
  function order(nodes) {
    return nodes.map(function (n) { var r = n.getBoundingClientRect(); return { n: n, t: Math.round(r.top / 8), l: r.left }; })
      .sort(function (a, b) { return a.t - b.t || a.l - b.l; }).map(function (x) { return x.n; });
  }
  function parts(el) {
    var p = el.querySelectorAll('[data-k-part], [data-reveal]');
    if (!p.length) { var box = el.querySelector('[data-k-parts]') || el; p = box.children; }
    return order(Array.prototype.slice.call(p));
  }

  var VORRAT = '░▒▓█▀▄▌▐─│┼╱╲/\\|+*#=<>:.0123456789ABCDEFGHJKLMNPRSTUVWXYZ';
  function hash(i) { return ((i + 1) * 2654435761 >>> 0) % 1000 / 1000; }
  var accentRGB = null;
  function istAkzent(e) {
    if (!accentRGB) { var p = document.createElement('i'); p.style.color = 'var(--accent)'; root.appendChild(p); accentRGB = getComputedStyle(p).color; p.remove(); }
    return getComputedStyle(e).color === accentRGB;
  }

  var SENK = '│┃║█▇▆▅▄▃▂▁▌▐▀▓▒░|';
  function textObjekte(zellen) {
    var at = {}, obj = [];
    zellen.forEach(function (z) { at[z.r + ':' + z.c] = z; z.o = null; });
    zellen.forEach(function (z) {
      if (z.o) return;
      var l = at[z.r + ':' + (z.c - 1)], r = at[z.r + ':' + (z.c + 1)];
      if ((l && l.k === z.k) || (r && r.k === z.k)) {
        var a = z; while (at[a.r + ':' + (a.c - 1)] && at[a.r + ':' + (a.c - 1)].k === z.k) a = at[a.r + ':' + (a.c - 1)];
        var o = []; for (var b = a; b && b.k === z.k; b = at[b.r + ':' + (b.c + 1)]) { if (!b.o) { b.o = o; o.push(b); } }
        if (o.length) obj.push(o);
      }
    });
    zellen.forEach(function (z) {
      if (z.o) return;
      var o = [z]; z.o = o;
      if (SENK.indexOf(z.ch) >= 0) [-1, 1].forEach(function (d) {
        for (var b = at[(z.r + d) + ':' + z.c]; b && !b.o && b.k === z.k && SENK.indexOf(b.ch) >= 0; b = at[(b.r + d) + ':' + b.c]) { b.o = o; o.push(b); }
      });
      obj.push(o);
    });
    return obj;
  }
  function textKunst(pre) {
    var orig = pre.innerHTML, zellen = [], row = 0, col = 0, walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT), tn = [], t;
    while ((t = walker.nextNode())) tn.push(t);
    tn.forEach(function (node) {
      var f = document.createDocumentFragment(), txt = node.nodeValue, buf = '';
      for (var i = 0; i < txt.length; i++) {
        var ch = txt[i];
        if (ch === '\n') { buf += ch; row++; col = 0; continue; }
        if (/\s/.test(ch)) { buf += ch; col++; continue; }
        if (buf) { f.appendChild(document.createTextNode(buf)); buf = ''; }
        var sp = document.createElement('span'); sp.textContent = ch; f.appendChild(sp);
        zellen.push({ el: sp, ch: ch, r: row, c: col, k: node.parentNode === pre ? '' : node.parentNode.className }); col++;
      }
      if (buf) f.appendChild(document.createTextNode(buf));
      node.parentNode.replaceChild(f, node);
    });
    var obj = textObjekte(zellen).map(function (zs) {
      var o = { zellen: zs, r: zs[0].r, c: zs[0].c };
      zs.forEach(function (x) { if (x.r < o.r || (x.r === o.r && x.c < o.c)) { o.r = x.r; o.c = x.c; } });
      o.akzent = zs.some(function (x) { return x.el.parentNode !== pre && istAkzent(x.el); });
      return o;
    });
    return { orig: orig, obj: obj };
  }
  function farbe(e) {
    var s = getComputedStyle(e), leer = /rgba\(0, 0, 0, 0\)|transparent|none/;
    if (e instanceof SVGElement) { if (s.fill && !leer.test(s.fill)) return s.fill; if (s.stroke && !leer.test(s.stroke)) return s.stroke; }
    if (!leer.test(s.backgroundColor)) return s.backgroundColor;
    return s.color;
  }
  function zufall(alt, ziel) { var c; do { c = VORRAT[Math.floor(Math.random() * VORRAT.length)]; } while (c === alt || c === ziel); return c; }
  function schleier(o) {
    var r = o.el.getBoundingClientRect(), fs = Math.max(8, Math.min(12, r.height, r.width * 1.6));
    var cols = Math.max(1, Math.round(r.width / (fs * 0.6))), rows = Math.max(1, Math.round(r.height / fs));
    if (cols * rows > 160) { o.ohne = true; return; }
    var d = document.createElement('div');
    d.setAttribute('aria-hidden', 'true'); d.setAttribute('data-katalog', 'beschriftung');
    d.style.cssText = 'position:absolute;z-index:20;pointer-events:none;overflow:hidden;white-space:pre;margin:0;left:' + (r.left + scrollX) + 'px;top:' + (r.top + scrollY) + 'px;width:' + r.width + 'px;height:' + r.height + 'px;font:400 ' + fs + 'px/' + (r.height / rows) + 'px var(--font-mono,monospace);letter-spacing:0;text-align:center;color:' + farbe(o.el);
    document.body.appendChild(d);
    o.schleier = d; o.raster = [rows, cols]; o.alt = [];
  }
  function schleierTakt(o) {
    var z = '', n = 0;
    for (var r = 0; r < o.raster[0]; r++) { for (var c = 0; c < o.raster[1]; c++, n++) { var ch = Math.random() < 0.4 ? zufall(o.alt[n]) : ' ';     o.alt[n] = ch; z += ch; } if (r < o.raster[0] - 1) z += '\n'; }
    if (!z.trim()) z = zufall() + z.slice(1);
    o.schleier.textContent = z;
  }
  function einzeln(graf, list) {
    var dauer = ms('--dur-enter-art', 600), takt = ms('--art-step-d2', 80), objekte = [], kunst = [];
    list.forEach(function (part) {
      var r0 = part.getBoundingClientRect();
      if (part.children.length && part.tagName !== 'PRE') objekte.push({ el: part, y: r0.top, x: r0.left, rahmen: true });
      [part].concat(Array.prototype.slice.call(part.querySelectorAll('*'))).forEach(function (e) {
        if (e.tagName !== 'PRE' && e.closest('pre')) return;
        if (e.tagName === 'PRE' && e.textContent.trim()) {
          var k = textKunst(e); k.pre = e; e._kIn = true; e._kOrig = k.orig; kunst.push(k);
          var rp = e.getBoundingClientRect(), lh = parseFloat(getComputedStyle(e).lineHeight) || 16;
          k.obj.forEach(function (o) { o.y = rp.top + o.r * lh; o.x = rp.left + o.c * 8; o.kunst = true; objekte.push(o); });
          return;
        }
        if (e.children.length) return;
        var r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
        var cs = getComputedStyle(e);
        objekte.push({ el: e, y: r.top, x: r.left, akzent: istAkzent(e) || cs.backgroundColor === accentRGB || cs.fill === accentRGB });
      });
    });

    objekte.sort(function (a, b) { return (b.rahmen ? 1 : 0) - (a.rahmen ? 1 : 0) || (a.akzent ? 1 : 0) - (b.akzent ? 1 : 0) || Math.round(a.y / 8) - Math.round(b.y / 8) || a.x - b.x; });
    var n = objekte.length, von = 2 * takt, spanne = Math.max(0, dauer - von);
    objekte.forEach(function (o, i) {

      var slot = n > 1 ? spanne / (n - 1) : 0;
      o.t = o.rahmen ? 0 : von + Math.max(0, Math.min(spanne, i * slot + (hash(i) - 0.5) * 1.2 * slot));
      o.takte = o.rahmen ? 0 : (hash(i + 13) < 0.5 ? 1 : 2);
      o.t0 = o.t - o.takte * takt;
      if (o.kunst) {
        o.zellen.forEach(function (z, j) { z.el.style.visibility = 'hidden'; z.flackert = hash(i * 31 + j) < 0.4; });
        if (!o.zellen.some(function (z) { return z.flackert; })) o.zellen[0].flackert = true;
      } else if (!o.rahmen) o.el.style.visibility = 'hidden';
    });
    list.forEach(function (p) { p.classList.add('is-in'); });
    var start = performance.now();
    function tick() {
      var t = window.__kEnde ? 1e9 : performance.now() - start, offen = false;
      objekte.forEach(function (o) {
        if (o.fertig || o.rahmen) return;
        if (t >= o.t) {
          o.fertig = true;
          if (o.kunst) o.zellen.forEach(function (z) { z.el.textContent = z.ch; z.el.style.visibility = ''; });
          else { o.el.style.visibility = ''; if (o.schleier) o.schleier.remove(); }
          return;
        }
        offen = true;
        if (t < o.t0) return;
        var k = Math.floor((t - o.t0) / takt); if (o.k === k) return; o.k = k;
        if (o.kunst) o.zellen.forEach(function (z) { z.el.style.visibility = ''; if (z.flackert) z.el.textContent = zufall(z.el.textContent, z.ch); });
        else { if (!o.schleier && !o.ohne) schleier(o); if (o.schleier) schleierTakt(o); }
      });
      if (offen) requestAnimationFrame(tick);
      else kunst.forEach(function (k) { k.pre.innerHTML = k.orig; k.pre._kIn = false; });
    }
    requestAnimationFrame(tick);
  }
  function grafikTeil(n) { return !n.matches('[role="tabpanel"]') && (n.matches('[data-grafik]') || !!n.closest('[data-grafik]') || !!n.querySelector('[data-grafik]')); }
  K.play = function (el) {
    var list = parts(el), step = ms('--enter-stagger', 150);
    list.forEach(function (n) { n.classList.add('k-part'); n.classList.remove('is-in'); });
    void el.offsetWidth;
    var graf = reduce ? [] : list.filter(grafikTeil), text = list.filter(function (n) { return graf.indexOf(n) < 0; });
    graf.forEach(function (n) { n.setAttribute('data-k-einzeln', ''); });
    requestAnimationFrame(function () { text.forEach(function (n, i) { n.style.setProperty('--k-i', i); n.style.transitionDelay = reduce ? '0ms' : (i * step) + 'ms'; n.classList.add('is-in'); }); });
    if (graf.length) einzeln(el, graf);
    el.setAttribute('data-k-played', '');
  };
  K.swap = function (el, html) {
    if (reduce) { el.innerHTML = html; return; }
    var out = ms('--dur-swap', 300);
    el.classList.add('k-swap-out');
    setTimeout(function () { el.innerHTML = html; el.classList.remove('k-swap-out'); el.classList.add('k-swap-in'); void el.offsetWidth; el.classList.remove('k-swap-in'); }, out);
  };
  K.show = function (el) { el.hidden = false; void el.offsetWidth; el.classList.remove('k-hide'); };
  K.hide = function (el) { el.classList.add('k-hide'); setTimeout(function () { if (el.classList.contains('k-hide')) el.hidden = true; }, ms('--dur-base', 150)); };

  K.selectTab = function (t, user) {
    var list = t.closest('[role="tablist"]'); if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var cur = tabs.filter(function (x) { return x.getAttribute('aria-selected') === 'true'; })[0];
    if (cur === t) return;
    var oldP = cur && document.getElementById(cur.getAttribute('aria-controls'));
    var newP = document.getElementById(t.getAttribute('aria-controls'));
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
    var d = reduce ? 0 : ms('--dur-base', 150);
    if (oldP) { oldP.classList.add('k-tab-out'); }
    setTimeout(function () {
      if (oldP) { oldP.hidden = true; oldP.classList.remove('k-tab-out'); }
      if (newP) { newP.classList.add('k-tab-in'); newP.hidden = false; void newP.offsetWidth; newP.classList.remove('k-tab-in'); if (newP.hasAttribute('data-k-play') || newP.querySelector('[data-k-play]')) K.play(newP.hasAttribute('data-k-play') ? newP : newP.querySelector('[data-k-play]')); }
      if (t.scrollIntoView && t.closest('.k-tabs-scroll')) { var s = t.closest('.k-tabs-scroll'); s.scrollTo({ left: t.offsetLeft - s.clientWidth / 2 + t.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); }
    }, d);
    if (user) { var auto = list.closest('[data-k-autoplay]'); if (auto) auto.setAttribute('data-k-user', ''); }
  };
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[role="tab"]'); if (t && t.closest('[role="tablist"]')) { K.selectTab(t, true); return; }
    var a = e.target.closest('.k-accordion__trigger'); if (a) a.setAttribute('aria-expanded', String(a.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target.closest && e.target.closest('[role="tab"]'); if (!t || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    var tabs = Array.prototype.slice.call(t.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
    var n = tabs[(tabs.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; K.selectTab(n, true); n.focus(); e.preventDefault();
  });

  K.art = function (el, frames, step) {
    var i = 0, gen = typeof frames === 'function';
    el._kArt = function () { el.textContent = gen ? frames(i++) : frames[i++ % frames.length]; };
    el._kStep = step || ms('--art-step-cell', 240);
  };
  K.type = function (el) {
    var lines = Array.prototype.slice.call(el.querySelectorAll('[data-k-line]'));
    lines.forEach(function (l) { l.dataset.kFull = l.dataset.kFull || l.textContent; });
    var li = 0, ci = 0;
    el._kStep = ms('--art-step-type', 600) / 6;
    el._kArt = function () {
      if (li >= lines.length) { if (++ci > 30) { li = 0; ci = 0; lines.forEach(function (l) { l.textContent = ''; }); } return; }
      var l = lines[li], full = l.dataset.kFull; l.textContent = full.slice(0, ++ci);
      if (ci >= full.length) { li++; ci = 0; }
    };
    el._kFirst = function () { lines.forEach(function (l) { l.textContent = ''; }); };
  };

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var el = e.target; el._kVis = e.isIntersecting && e.intersectionRatio >= 0.3;
      if (el.hasAttribute('data-k-play') && el._kVis && !el.hasAttribute('data-k-played')) K.play(el);
      live(el);
    });
  }, { threshold: [0, 0.3] }) : null;
  function live(el) {
    var on = !!el._kVis && !el._kHover && !reduce && !document.hidden;
    el.classList.toggle('is-live', on);
    clearInterval(el._kTimer);
    if (on && el._kFirst) { el._kFirst(); el._kFirst = null; }
    if (on && el._kArt) el._kTimer = setInterval(function () { if (!el._kIn) el._kArt(); }, Math.max(50, +el._kStep || 240));
  }

  document.addEventListener('visibilitychange', function () { document.querySelectorAll('[data-k-play], [data-k-loop], [data-k-autoplay]').forEach(function (el) { if ('_kVis' in el) live(el); }); });
  K.watch = function (el) {
    if (!io) { if (el.hasAttribute('data-k-play')) K.play(el); return; }
    io.observe(el);
    el.addEventListener('mouseenter', function () { el._kHover = true; live(el); });
    el.addEventListener('mouseleave', function () { el._kHover = false; live(el); });
  };

  K.marquee = function (strip) {
    var track = strip.querySelector('.k-marquee__track'); if (!track) return;
    var set = Array.prototype.slice.call(track.children).filter(function (c) { return !c.hasAttribute('data-k-clone'); });
    function build() {
      track.querySelectorAll('[data-k-clone]').forEach(function (c) { c.remove(); });
      var need = Math.max(strip.clientWidth, 1440), w = track.scrollWidth, guard = 0;

      var logos = !!track.querySelector('.k-demo-logo');
      strip.classList.toggle('is-static', logos && w < strip.clientWidth);
      if (logos && w < strip.clientWidth) return;
      while (!logos && w < need && guard++ < 20) { set.forEach(function (c) { var k = c.cloneNode(true); k.setAttribute('data-k-clone', ''); k.setAttribute('inert', ''); k.setAttribute('aria-hidden', 'true'); track.appendChild(k); }); w = track.scrollWidth; }
      var copy = Array.prototype.slice.call(track.children);
      copy.forEach(function (c) { var k = c.cloneNode(true); k.setAttribute('data-k-clone', ''); k.setAttribute('inert', ''); k.setAttribute('aria-hidden', 'true'); track.appendChild(k); });
      var first2 = track.children[copy.length];
      var dist = first2.offsetLeft - track.children[0].offsetLeft;
      track.style.setProperty('--k-marquee-dist', -dist + 'px');
      track.style.setProperty('--k-marquee-dur', (dist / (parseFloat(getComputedStyle(root).getPropertyValue('--marquee-speed')) || 20)) + 's');
    }
    build(); var rw; addEventListener('resize', function () { clearTimeout(rw); rw = setTimeout(build, 200); });
  };

  function autoplay(box) {
    var iv = ms('--dur-autoplay', 4000);
    setInterval(function () {
      if (reduce || box.hasAttribute('data-k-user') || !box.classList.contains('is-live') || box.matches(':hover, :focus-within')) return;
      var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]')); if (!tabs.length) return;
      var i = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; });
      K.selectTab(tabs[(i + 1) % tabs.length], false);
    }, iv);
  }

  function overlapWipe(ps) {
    var r = ps.map(function (n) { return n.getBoundingClientRect(); });
    ps.forEach(function (n, i) {
      if (n.hasAttribute('data-k-wipe') || !r[i].width) return;
      for (var j = 0; j < ps.length; j++) {
        if (j === i || !r[j].width || ps[j].contains(n) || n.contains(ps[j])) continue;
        var w = Math.min(r[i].right, r[j].right) - Math.max(r[i].left, r[j].left), h = Math.min(r[i].bottom, r[j].bottom) - Math.max(r[i].top, r[j].top);
        if (w > 4 && h > 4) { n.setAttribute('data-k-wipe', ''); return; }
      }
    });
  }

  var LOOPS = {
    ereignis: function (el) {
      var cards = el.querySelectorAll('.k-ereignis'), n = 0; if (!cards.length) return null;
      return [function () { n++; cards.forEach(function (c) { c.classList.toggle('is-weg', n % 2 === 1); }); }, ms('--takt-ereignis', 3200)];
    },
    zeiger: function (el) {
      var zs = Array.prototype.slice.call(el.querySelectorAll('.k-zeiger[data-punkte]')); if (!zs.length) return null;
      var n = 0;
      return [function () { n++; zs.forEach(function (z) { var p = z.getAttribute('data-punkte').trim().split(/\s+/), xy = p[n % p.length].split(','); z.style.setProperty('--x', xy[0] + '%'); z.style.setProperty('--y', xy[1] + '%'); }); }, ms('--takt-zeiger', 2400)];
    },
    lesen: function (el) {
      var box = el.querySelector('.k-chart__lesen[data-punkte]'); if (!box) return null;
      var pts = box.getAttribute('data-punkte').split('|').map(function (t) { return t.split(',').map(function (x) { return x.trim(); }); }), n = 0;
      var tip = box.querySelector('.k-chart__tip'), time = tip && tip.querySelector('time'), val = tip && tip.querySelector('b');
      return [function () { n++; var p = pts[n % pts.length]; box.style.setProperty('--x', p[0] + '%'); box.style.setProperty('--y', p[1] + '%');
        box.style.setProperty('--tip-zug', Math.max(8, Math.min(92, +p[0])) + '%');
        if (time && p[2]) time.textContent = p[2]; if (val && p[3]) val.textContent = p[3]; }, ms('--takt-lesen', 2000)];
    },
    fuell: function (el) {
      var bs = Array.prototype.slice.call(el.querySelectorAll('.k-fuell[data-ziel]')); if (!bs.length) return null;
      var n = 0;
      return [function () { n = (n + 1) % 6; bs.forEach(function (b) { var z = +b.getAttribute('data-ziel'), g = b.getAttribute('data-grenze'), v = Math.min(z, z * (0.55 + 0.15 * Math.min(n, 3)));
        b.style.setProperty('--v', v); b.classList.toggle('is-grenze', g != null && v >= +g); }); }, ms('--takt-fuell', 1600)];
    }
  };
  function loops(el) {
    var want = (el.getAttribute('data-k-loop') || '').split(/\s+/), steps = [];
    want.forEach(function (k) { if (LOOPS[k]) { var r = LOOPS[k](el); if (r) steps.push(r); } });
    if (!steps.length || el._kArt) return;
    el._kArt = function () { steps.forEach(function (s) { s[0](); }); };
    el._kStep = steps[0][1];
  }

  var gid = 0;
  function verlauf(path) {
    var svg = path.ownerSVGElement; if (!svg || path.hasAttribute('fill') && /url/.test(path.getAttribute('fill'))) return;
    var id = 'k-verlauf-' + (++gid), ns = 'http://www.w3.org/2000/svg';
    var defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(ns, 'defs'), svg.firstChild);
    var g = document.createElementNS(ns, 'linearGradient'); g.setAttribute('id', id); g.setAttribute('x1', '0'); g.setAttribute('y1', '0'); g.setAttribute('x2', '0'); g.setAttribute('y2', '1');
    [['0', '.34'], ['1', '.04']].forEach(function (st) { var e = document.createElementNS(ns, 'stop'); e.setAttribute('offset', st[0]);
      e.setAttribute('style', 'stop-color:' + (path.closest('[data-ton="2"]') ? 'var(--alt)' : 'var(--accent)') + ';stop-opacity:' + st[1]); g.appendChild(e); });
    defs.appendChild(g); path.style.fill = 'url(#' + id + ')';
  }

  function reveal() {
    if (!root.classList.contains('k-js')) return;
    var heads = Array.prototype.slice.call(document.querySelectorAll('.m-section .m-head, [data-k-reveal]'));
    var step = ms('--reveal-stagger', 80);
    function go(h) { var kids = h.matches('.m-head') ? Array.prototype.slice.call(h.children) : [h];
      kids = kids.filter(function (k) { return reduce || !/^H[1-4]$/.test(k.tagName); });
      kids.forEach(function (k, i) { k.style.transitionDelay = reduce ? '0ms' : (i * step) + 'ms'; k.classList.add('is-in'); }); }
    if (reduce || !('IntersectionObserver' in window)) { heads.forEach(go); document.querySelectorAll(TITEL_SEL).forEach(function (t) { t.classList.add('is-in'); }); return; }
    var ro = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { go(e.target); ro.unobserve(e.target); } }); }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    heads.forEach(function (h) { ro.observe(h); });

    var kurz = Math.round(step / 2), titel = Array.prototype.slice.call(document.querySelectorAll(TITEL_SEL));
    var to = new IntersectionObserver(function (es) {
      es.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; })
        .sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; })
        .forEach(function (t, i) { t.style.transitionDelay = (i * kurz) + 'ms'; t.classList.add('is-in'); to.unobserve(t); });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    titel.forEach(function (t) { t.setAttribute('data-reveal', ''); to.observe(t); });
  }
  var TITEL_SEL = 'main .k-card__title:not(h1, h2, h3, h4):not(.m-head > *):not(.m-head *):not([data-grafik] *):not([data-katalog~="beschriftung"] *)';
  K.reveal = reveal;
  function init() {

    if (!reduce) document.querySelectorAll('[data-k-play]').forEach(function (el) { var ps = parts(el); ps.forEach(function (n) { n.classList.add('k-part'); n.setAttribute('data-reveal', ''); if (grafikTeil(n)) n.setAttribute('data-k-einzeln', ''); }); overlapWipe(ps); });
    document.querySelectorAll('[data-k-loop="type"]').forEach(K.type);
    document.querySelectorAll('[data-k-loop]').forEach(loops);
    document.querySelectorAll('.k-chart__area').forEach(verlauf);
    reveal();
    document.querySelectorAll('[data-k-play], [data-k-loop], [data-k-autoplay]').forEach(K.watch);
    document.querySelectorAll('.k-marquee').forEach(K.marquee);
    document.querySelectorAll('[data-k-autoplay]').forEach(autoplay);
    if (reduce) document.querySelectorAll('[data-k-play]').forEach(function (el) { parts(el).forEach(function (n) { n.classList.add('k-part', 'is-in'); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () {
  var K = window.K = window.K || {};
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ms(n, fb) { return K.ms ? K.ms(n, fb) : fb; }
  function arr(x) { return Array.prototype.slice.call(x); }
  function num(s) { var t = String(s).replace(/−/g, '-').replace(/[€$£%\s,]|\b(kg|t|h|min|d)\b/g, ''); return /^[-+]?\d*\.?\d+$/.test(t) ? parseFloat(t) : null; }
  function morph(el, fn) {
    if (reduce || !el) { fn(); return; }
    el.setAttribute('data-k-swap', '');
    el.classList.add('k-swap-out');
    setTimeout(function () { fn(); el.classList.remove('k-swap-out'); el.classList.add('k-swap-in'); void el.offsetWidth; el.classList.remove('k-swap-in'); }, ms('--dur-swap', 300));
  }
  function say(el, text) { if (el && el.textContent.trim() !== text) (K.swap ? K.swap(el, text) : null); }

  function init(root) {
    if (root._kDt) return; root._kDt = true;
    var table = root.querySelector('.k-datatable__table'); if (!table) return;
    var body = table.tBodies[0], box = root.querySelector('.k-datatable__scroll') || table;
    var rows = function () { return arr(body.rows).filter(function (r) { return r.classList.contains('k-datatable__row'); }); };
    var empty = body.querySelector('.k-datatable__empty');
    var size = parseInt(root.getAttribute('data-page-size'), 10) || 0;
    var st = { key: 'status', values: [], page: 1 };
    var info = root.querySelector('.k-datatable__pager-info');
    var prev = root.querySelector('[data-k-page="prev"]'), next = root.querySelector('[data-k-page="next"]');
    var bulk = root.querySelector('.k-datatable__bulk'), bulkCount = bulk && bulk.querySelector('.k-datatable__bulk-count');
    var chips = root.querySelector('.k-datatable__bar .k-filterchips');
    var all = root.querySelector('.k-datatable__all');

    function matches(r) { return !st.values.length || st.values.indexOf(r.getAttribute('data-' + st.key)) > -1; }
    function apply() {
      var hit = rows().filter(matches), pages = size ? Math.max(1, Math.ceil(hit.length / size)) : 1;
      st.page = Math.min(st.page, pages);
      rows().forEach(function (r) { r.hidden = true; });
      hit.forEach(function (r, i) { r.hidden = size ? (i < (st.page - 1) * size || i >= st.page * size) : false; });
      if (empty) empty.hidden = hit.length > 0;
      if (info) { var a = hit.length ? (st.page - 1) * size + 1 : 0, b = size ? Math.min(st.page * size, hit.length) : hit.length; say(info, a + '–' + b + ' of ' + hit.length); }
      if (prev) prev.disabled = st.page <= 1;
      if (next) next.disabled = st.page >= pages;
      syncAll();
    }
    function visible() { return rows().filter(function (r) { return !r.hidden; }); }
    function syncAll() {
      if (!all) return;
      var v = visible(), on = v.filter(function (r) { var c = r.querySelector('.k-datatable__check'); return c && c.checked; }).length;
      all.checked = v.length > 0 && on === v.length; all.indeterminate = on > 0 && on < v.length;
    }
    function selection() {
      var n = rows().filter(function (r) { var c = r.querySelector('.k-datatable__check'); return c && c.checked; }).length;
      if (bulk) {
        var label = (bulk.getAttribute('data-k-count-label') || '{n} selected').replace('{n}', n);
        if (n && bulk.hidden) { if (chips && K.hide) K.hide(chips); setTimeout(function () { if (K.show) K.show(bulk); }, chips ? ms('--dur-base', 150) : 0); }
        if (!n && !bulk.hidden) { if (K.hide) K.hide(bulk); setTimeout(function () { if (chips && K.show) K.show(chips); }, ms('--dur-base', 150)); }
        say(bulkCount, label);
      }
      syncAll();
    }

    root.addEventListener('click', function (e) {
      var s = e.target.closest('.k-datatable__sort');
      if (s && root.contains(s)) {
        var th = s.closest('th'), idx = arr(th.parentNode.cells).indexOf(th);
        var dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        arr(table.tHead.rows[0].cells).forEach(function (c) { c.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', dir);
        morph(box, function () {
          var list = rows(), f = dir === 'ascending' ? 1 : -1;
          list.sort(function (a, b) {
            var x = a.cells[idx], y = b.cells[idx];
            x = x ? (x.getAttribute('data-sort') || x.textContent.trim()) : ''; y = y ? (y.getAttribute('data-sort') || y.textContent.trim()) : '';
            var nx = num(x), ny = num(y);
            return f * (nx !== null && ny !== null ? nx - ny : x.localeCompare(y));
          });
          list.forEach(function (r) { body.insertBefore(r, empty || null); });
          apply();
        });
        return;
      }
      var p = e.target.closest('[data-k-page]');
      if (p && root.contains(p) && !p.disabled) { st.page += p.getAttribute('data-k-page') === 'next' ? 1 : -1; morph(box, apply); return; }
      var clear = e.target.closest('[data-k-bulk-clear]');
      if (clear && root.contains(clear)) { rows().forEach(function (r) { var c = r.querySelector('.k-datatable__check'); if (c) c.checked = false; r.classList.remove('is-selected'); }); selection(); }
    });
    root.addEventListener('change', function (e) {
      var c = e.target;
      if (c === all) { visible().forEach(function (r) { var k = r.querySelector('.k-datatable__check'); if (k) { k.checked = all.checked; r.classList.toggle('is-selected', all.checked); } }); selection(); return; }
      if (c.classList && c.classList.contains('k-datatable__check')) { var r = c.closest('tr'); if (r) r.classList.toggle('is-selected', c.checked); selection(); }
    });
    root.addEventListener('k-filterchange', function (e) {
      st.key = (e.detail && e.detail.key) || 'status'; st.values = (e.detail && e.detail.values) || []; st.page = 1;
      morph(box, apply);
    });
    if (size || empty) apply();
  }

  function labels(table) {
    var heads = table.tHead && table.tHead.rows[0] ? arr(table.tHead.rows[0].cells) : []; if (!heads.length) return;
    arr(table.tBodies).forEach(function (tb) { arr(tb.rows).forEach(function (tr) {
      if (!tr.classList.contains('k-datatable__row')) return;
      arr(tr.cells).forEach(function (td, i) {
        if (td.hasAttribute('data-label') || td.matches('.k-datatable__primary, .k-datatable__sel, .k-datatable__kebab') || !heads[i]) return;
        var t = (heads[i].querySelector('.k-appshell__vh') ? '' : heads[i].textContent || '').trim(); if (t) td.setAttribute('data-label', t);
      });
    }); });
  }

  function live(root) {
    if (root._kLive) return; root._kLive = true;
    var list = root.querySelector('[data-k-live-list]') || root.querySelector('tbody'); if (!list) return;
    var tpl = root.querySelector('template[data-k-queue]'); if (!tpl) return;
    var queue = arr(tpl.content.children), i = 0;
    var isItem = function (n) { return n.nodeType === 1 && !n.classList.contains('k-datatable__empty') && !n.classList.contains('k-datatable__load'); };
    var items = function () { return arr(list.children).filter(isItem); };
    var max = parseInt(root.getAttribute('data-k-max'), 10) || items().length || 6;
    setInterval(function () {
      if (reduce || document.hidden || !queue.length) return;
      if (!root.closest('.is-live') || !root.getClientRects().length) return;
      if (root.matches(':focus-within')) return;
      list.querySelectorAll('[data-k-live-ping]').forEach(function (p) { p.classList.remove('k-ping'); p.removeAttribute('data-k-live-ping'); });
      var item = queue[i++ % queue.length].cloneNode(true);
      item.classList.add('k-part');
      list.insertBefore(item, items()[0] || list.firstChild);
      var tbl = list.closest('table'); if (tbl) labels(tbl);
      void item.offsetWidth;
      requestAnimationFrame(function () { item.classList.add('is-in'); });
      var ping = item.querySelector('[data-k-ping]'); if (ping) { ping.classList.add('k-ping'); ping.setAttribute('data-k-live-ping', ''); }
      var now = items();
      if (now.length > max) { var last = now[now.length - 1]; last.classList.add('k-swap-out'); setTimeout(function () { last.remove(); }, ms('--dur-swap', 300)); }
      var tid = root.getAttribute('data-k-toast'), t = tid && document.getElementById(tid);
      if (t && K.overlay) K.overlay.toast(t, item.getAttribute('data-k-toast-text'));
    }, parseInt(root.getAttribute('data-k-live'), 10) || 6000);
  }

  K.datatable = {
    init: init, live: live, labels: labels,
    loading: function (root, on) { if (on) root.setAttribute('aria-busy', 'true'); else morph(root.querySelector('.k-datatable__scroll'), function () { root.removeAttribute('aria-busy'); }); }
  };
  function boot() {
    document.querySelectorAll('.k-datatable__table').forEach(labels);
    document.querySelectorAll('[data-k-datatable]').forEach(init);
    document.querySelectorAll('[data-k-live]').forEach(live);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

(function () {
  var K = window.K = window.K || {};
  function arr(x) { return Array.prototype.slice.call(x); }
  function fire(group) {
    var vals = arr(group.querySelectorAll('.k-filterchip[aria-pressed="true"], .k-filterchip--token:not(.k-hide)'))
      .map(function (c) { return c.getAttribute('data-value') || ''; }).filter(Boolean);
    group.dispatchEvent(new CustomEvent('k-filterchange', { bubbles: true, detail: { key: group.getAttribute('data-key') || 'status', values: vals } }));
  }
  function drop(chip, group) {
    if (K.hide) K.hide(chip); else chip.hidden = true;
    setTimeout(function () { chip.remove(); }, (K.ms ? K.ms('--dur-base', 150) : 150) + 20);
    fire(group);
  }
  document.addEventListener('click', function (e) {
    var x = e.target.closest('.k-filterchip__x');
    if (x) { var tok = x.closest('.k-filterchip--token'), g = x.closest('.k-filterchips'); if (tok && g) drop(tok, g); return; }
    var clr = e.target.closest('.k-filterchips__clear');
    if (clr) {
      var g2 = clr.closest('.k-filterchips'); if (!g2) return;
      arr(g2.querySelectorAll('.k-filterchip--token')).forEach(function (t) { drop(t, g2); });
      var chips = arr(g2.querySelectorAll('.k-filterchip[aria-pressed]'));
      if (chips.length) { chips.forEach(function (c) { c.setAttribute('aria-pressed', String(g2.getAttribute('data-k-select') === 'single' && !c.getAttribute('data-value'))); }); fire(g2); }
      return;
    }
    var chip = e.target.closest('.k-filterchip[aria-pressed]'); if (!chip) return;
    var group = chip.closest('.k-filterchips[data-k-select]'); if (!group) return;
    if (group.getAttribute('data-k-select') === 'single') {
      if (chip.getAttribute('aria-pressed') === 'true') return;
      arr(group.querySelectorAll('.k-filterchip[aria-pressed]')).forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
    } else {
      chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
    }
    fire(group);
  });
})();

(function () {
  var K = window.K = window.K || {};
  var FOCUS = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var stack = [];
  function ms(n, fb) { return K.ms ? K.ms(n, fb) : fb; }
  function show(el) { if (K.show) K.show(el); else el.hidden = false; }
  function hide(el) { if (K.hide) K.hide(el); else el.hidden = true; }
  function raf(fn) { requestAnimationFrame(function () { requestAnimationFrame(fn); }); }
  function kind(el) { return el.classList.contains('k-toast') ? 'toast' : (el.classList.contains('k-menu') || el.classList.contains('k-popover')) ? 'menu' : 'modal'; }
  function focusables(root) { return Array.prototype.filter.call(root.querySelectorAll(FOCUS), function (n) { return n.getClientRects().length; }); }
  function lock() { document.documentElement.classList.toggle('k-scroll-lock', stack.some(function (s) { return s.kind === 'modal' && !s.el.classList.contains('k-overlay--inset'); })); }
  function expanded(t, v) { if (t && t.hasAttribute && t.hasAttribute('aria-expanded')) t.setAttribute('aria-expanded', String(v)); }

  function open(el, trigger) {
    if (!el) return;
    var k = kind(el);
    if (k === 'toast') return toast(el);
    if (stack.some(function (s) { return s.el === el; })) return;
    var fromMenu = trigger && trigger.closest && trigger.closest('.k-menu, .k-popover');
    if (fromMenu) stack.forEach(function (s) { if (s.el === fromMenu) trigger = s.trigger; });
    stack.filter(function (s) { return s.kind === 'menu'; }).forEach(function (s) { close(s.el, true); });
    stack.push({ el: el, trigger: trigger || document.activeElement, kind: k });
    if (!fromMenu) expanded(trigger, true);
    show(el); raf(function () { el.classList.add('is-open'); });
    lock();
    raf(function () {
      var p = el.querySelector('.k-dialog__panel, .k-drawer__panel') || el;
      var f = p.querySelector('[autofocus]') || (k === 'menu' ? p.querySelector('.k-menu__item') : null) || focusables(p)[0];
      if (!f) { p.setAttribute('tabindex', '-1'); f = p; }
      f.focus({ preventScroll: true });
    });
  }
  function close(el, keepFocus) {
    var i = -1; stack.forEach(function (s, n) { if (s.el === el) i = n; }); if (i < 0) return;
    var s = stack.splice(i, 1)[0];
    expanded(s.trigger, false);
    el.classList.remove('is-open'); hide(el);
    lock();
    if (!keepFocus && s.trigger && s.trigger.focus) s.trigger.focus({ preventScroll: true });
  }

  function toast(el, text) {
    if (!el) return;
    var t = el.querySelector('.k-toast__text'), wait = 0;
    if (text && t && t.textContent.trim() !== text) { if (!el.hidden && K.swap) K.swap(t, text); else if (K.swap) { K.swap(t, text); wait = ms('--dur-swap', 300); } }
    clearTimeout(el._kT);
    setTimeout(function () { show(el); arm(); }, wait);
    function arm() {
      var to = el.hasAttribute('data-k-timeout') ? parseInt(el.getAttribute('data-k-timeout'), 10) : 4000;
      if (!to) return;
      clearTimeout(el._kT);
      el._kT = setTimeout(function tick() { if (el.matches(':hover, :focus-within')) { el._kT = setTimeout(tick, 1000); return; } hide(el); }, to);
    }
  }

  document.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-k-nav]');
    if (nav) { var sh = nav.closest('.k-appshell'); if (sh) { var on = !sh.classList.contains('is-nav-open'); sh.classList.toggle('is-nav-open', on); nav.setAttribute('aria-expanded', String(on)); } return; }
    var shell = e.target.closest('.k-appshell.is-nav-open');
    if (shell && !e.target.closest('.k-appshell__side')) { shell.classList.remove('is-nav-open'); var b = shell.querySelector('[data-k-nav]'); if (b) b.setAttribute('aria-expanded', 'false'); }

    var opener = e.target.closest('[data-k-open]');
    if (opener) {
      var target = document.getElementById(opener.getAttribute('data-k-open'));
      if (target && kind(target) === 'menu' && stack.some(function (s) { return s.el === target; })) { close(target); return; }
      open(target, opener); e.preventDefault(); return;
    }
    var closer = e.target.closest('[data-k-close]');
    if (closer) { var layer = closer.closest('.k-dialog, .k-drawer, .k-menu, .k-popover, .k-toast'); if (layer) { if (kind(layer) === 'toast') hide(layer); else close(layer); } return; }
    var top = stack[stack.length - 1]; if (!top) return;
    if (top.kind === 'modal' && e.target === top.el) { close(top.el); return; }
    if (top.kind === 'menu' && !top.el.contains(e.target)) close(top.el, true);
    if (top.kind === 'menu' && e.target.closest('.k-menu__item')) close(top.el);
  });
  document.addEventListener('keydown', function (e) {
    var top = stack[stack.length - 1];
    if (e.key === 'Escape') {
      if (top) { close(top.el); e.preventDefault(); return; }
      var sh = document.querySelector('.k-appshell.is-nav-open'); if (sh) { sh.classList.remove('is-nav-open'); var b = sh.querySelector('[data-k-nav]'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } }
      return;
    }
    if (!top) return;
    if (top.kind === 'menu' && /^(ArrowDown|ArrowUp|Home|End)$/.test(e.key)) {
      var items = Array.prototype.filter.call(top.el.querySelectorAll('.k-menu__item'), function (n) { return n.getAttribute('aria-disabled') !== 'true'; });
      var i = items.indexOf(document.activeElement);
      var n = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      if (items[n]) items[n].focus(); e.preventDefault(); return;
    }
    if (top.kind === 'modal' && e.key === 'Tab') {
      var f = focusables(top.el.querySelector('.k-dialog__panel, .k-drawer__panel') || top.el); if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function (es) {
      es.forEach(function (en) {
        var sh = en.target; if (!sh.classList.contains('is-nav-open') || !sh.getClientRects().length) return;
        var btn = sh.querySelector('[data-k-nav]');
        if (!btn || !btn.getClientRects().length) { sh.classList.remove('is-nav-open'); if (btn) btn.setAttribute('aria-expanded', 'false'); }
      });
    });
    var boot = function () { document.querySelectorAll('.k-appshell').forEach(function (s) { ro.observe(s); }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  }

  K.overlay = { open: open, close: close, toast: toast };
})();

(function () {
  var K = window.K = window.K || {};
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ms(n, fb) { return K.ms ? K.ms(n, fb) : fb; }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(c) { return c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c; }
  function stepOf(el, tok, fb) { var s = el.getAttribute('data-k-step'); if (!s) return ms(tok, fb); return /^--/.test(s) ? ms(s, fb) : parseFloat(s) || fb; }

  K.hook = function (el, fn, step) {
    el._kArt = fn; el._kStep = step;
    if (el.classList.contains('is-live')) { clearInterval(el._kTimer); el._kTimer = setInterval(function () { if (!el._kIn) fn(); }, step); }
  };
  K.artHTML = function (el, fn, step) { var i = 0; el.innerHTML = fn(i++); K.hook(el, function () { el.innerHTML = fn(i++); }, step || ms('--art-step-cell', 240)); };

  K.artNoise = function (cols, rows, seed, o) {
    o = o || {}; var ramp = o.ramp || ' .,-~:;=', s = seed || 1, top = ramp.length - 1;
    return function (i) {
      var t = i * 0.35, out = [];
      for (var r = 0; r < rows; r++) {
        var line = '';
        for (var c = 0; c < cols; c++) {
          var v = (Math.sin(c * 0.31 + s + t) + Math.sin(r * 0.57 - t * 0.8 + c * 0.07) + Math.sin((c + r) * 0.13 + s * 2 + t * 0.5) + 3) / 6;
          var k = Math.max(0, Math.min(top, Math.floor(v * ramp.length))), ch = esc(ramp.charAt(k));
          line += (o.html && k === top) ? '<span class="hi">' + ch + '</span>' : ch;
        }
        out.push(line);
      }
      return out.join('\n');
    };
  };
  var BLK = ' ▁▂▃▄▅▆▇█';
  K.artBars = function (values, o) {
    o = o || {}; var rows = o.rows || 6, gap = o.gap == null ? ' ' : o.gap, mode = o.mode || 'static', n = values.length;
    function isHi(j) { var h = o.hi; return h == null ? false : (typeof h === 'number' ? j === h : j >= h[0] && j <= h[1]); }
    return function (i) {
      var vals = values.map(function (v, j) {
        if (mode === 'scroll') return values[(j + i) % n];
        if (mode === 'breathe') return Math.max(0, Math.min(1, v * (0.82 + 0.18 * Math.sin(i * 1.3 + j * 0.9))));
        return v;
      });
      var out = [];
      for (var r = rows - 1; r >= 0; r--) {
        var line = '';
        vals.forEach(function (v, j) {
          var lvl = Math.max(0, Math.min(8, Math.round(v * rows * 8 - r * 8))), ch = BLK.charAt(lvl);
          line += (o.html && isHi(j) && lvl) ? '<span class="hi">' + ch + '</span>' : ch;
          if (j < n - 1) line += gap;
        });
        out.push(line);
      }
      return out.join('\n');
    };
  };
  K.artTrace = function (pattern, o) {
    o = o || {}; var p = String(pattern || '10'), len = p.length, cols = o.cols || len * 2, rows = Math.max(2, o.rows || 2);
    var shift = o.shift || Math.max(1, Math.round(len * 0.4));
    return function (i) {
      var off = i * shift, top = '', bot = '', mid = '';
      for (var j = 0; j < cols; j++) {
        var b = p.charAt((j + off) % len), a = p.charAt((j + off - 1 + len * 4) % len);
        if (b === a) { top += b === '1' ? '─' : ' '; bot += b === '1' ? ' ' : '─'; mid += ' '; }
        else if (b === '1') { top += '┌'; bot += '┘'; mid += '│'; }
        else { top += '┐'; bot += '└'; mid += '│'; }
      }
      var out = [top]; for (var r = 2; r < rows; r++) out.push(mid); out.push(bot);
      return out.join('\n');
    };
  };
  K.artGrid = function (cells, cols, o) {
    o = o || {}; var c = typeof cells === 'string' ? cells.replace(/[^012]/g, '').split('') : cells.map(String);
    var on = o.on || '■', off = o.off || '·';
    return function (i) {
      var out = [], line = '';
      c.forEach(function (v, j) {
        var lit = v === '1' || (v === '2' && i % 2 === 0);
        line += lit ? (o.html ? '<span class="hi">' + on + '</span>' : on) : off;
        if ((j + 1) % cols === 0) { out.push(line); line = ''; } else line += ' ';
      });
      if (line) out.push(line);
      return out.join('\n');
    };
  };

  function charW(el) {
    var probe = document.createElement('span'); probe.textContent = '0000000000'; probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
    el.appendChild(probe); var w = probe.getBoundingClientRect().width / 10; probe.remove(); return w || 7.2;
  }
  function artAuto(el) {
    var kind = el.getAttribute('data-k-art'), d = el.dataset, html = d.kHtml !== 'false';
    var tok = { noise: '--art-step-noise', bars: '--art-step-noise', trace: '--art-step-trace', grid: '--art-step-cell' }[kind] || '--art-step-cell';
    function rowsOf(def) {
      if (d.kRows !== 'fill') return parseInt(d.kRows, 10) || def;
      var lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) || 16;
      return Math.max(parseInt(d.kRowsMin, 10) || def, Math.floor(el.clientHeight / lh));
    }
    function build(cMax) {
      var w = el.clientWidth; if (!w) return;
      var fixed = parseInt(d.kCols, 10), cols = fixed || cMax || Math.max(4, Math.floor(w / charW(el))), fn;
      if (kind === 'noise') fn = K.artNoise(cols, rowsOf(6), parseFloat(d.kSeed) || 1, { html: html });
      else if (kind === 'bars') {
        var v = (d.kValues || '').split(',').map(parseFloat).filter(function (x) { return !isNaN(x); });
        var g = d.kGap == null ? 1 : parseInt(d.kGap, 10), per = 1 + g;
        var hi = d.kHi ? d.kHi.split('-').map(Number) : null, n0 = v.length;

        if (!fixed && d.kFit !== 'false') {
          var need = Math.max(1, Math.floor((cols + g) / per)), vv = [], streck = (d.kMode || 'scroll') !== 'scroll' && n0 > 1;
          for (var k = 0; k < need; k++) {
            if (!streck) { vv.push(v[k % n0]); continue; }
            var x = need > 1 ? k * (n0 - 1) / (need - 1) : 0, x0 = Math.floor(x), x1 = Math.min(n0 - 1, x0 + 1);
            vv.push(v[x0] + (v[x1] - v[x0]) * (x - x0));
          }
          if (streck && hi) hi = hi.map(function (h) { return Math.round(h * (need - 1) / Math.max(1, n0 - 1)); });
          v = vv;
        }
        fn = K.artBars(v, { rows: rowsOf(4), mode: d.kMode || 'scroll', gap: g ? ' ' : '', html: html,
          hi: hi ? (hi.length > 1 ? hi : hi[0]) : (d.kHiFrac ? [0, Math.round(v.length * parseFloat(d.kHiFrac)) - 1] : null) });
      }
      else if (kind === 'trace') fn = K.artTrace(d.kPattern || '1101001110', { cols: cols, rows: rowsOf(2) });
      else if (kind === 'grid') fn = K.artGrid(d.kCells || '', parseInt(d.kGridCols, 10) || 8, { html: html });
      if (fn) K.artHTML(el, fn, stepOf(el, tok, 240));

      if (fn && !fixed && !cMax && el.scrollWidth > w + 0.5) build(Math.max(4, Math.floor(cols * w / el.scrollWidth)));
    }
    build();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { build(); });
    if ('ResizeObserver' in window) { var last = el.clientWidth, lastH = el.clientHeight; new ResizeObserver(function () { if (el.clientWidth !== last || (d.kRows === 'fill' && el.clientHeight !== lastH)) { last = el.clientWidth; lastH = el.clientHeight; build(); } }).observe(el); }
  }

  K.cycle = function (el) {
    var sel = el.getAttribute('data-k-sel') || '[data-k-item]', cls = el.getAttribute('data-k-cls') || 'is-on';
    var cap = el.querySelector('[data-k-caption]');
    K.hook(el, function () {
      var items = $$(sel, el).filter(function (x) { return x.offsetParent !== null || x === document.body; }); if (items.length < 2) return;
      var cur = items.findIndex(function (x) { return x.classList.contains(cls); }), nx = items[(cur + 1) % items.length];
      if (cur > -1) items[cur].classList.remove(cls); nx.classList.add(cls);
      if (nx.dataset.kAt) el.style.setProperty('--kn-at', nx.dataset.kAt);
      if (cap && nx.dataset.kSay != null) {
        var who = document.createElement('span'); who.className = 'k-call__who'; who.textContent = nx.dataset.kWho || '';
        var say = document.createElement('span'); say.textContent = nx.dataset.kSay;
        var box = document.createElement('div'); box.appendChild(who); box.appendChild(document.createTextNode(' ')); box.appendChild(say);
        K.swap ? K.swap(cap, box.innerHTML) : (cap.innerHTML = box.innerHTML);
      }
    }, stepOf(el, '--dur-autoplay', 4000));
  };

  K.tick = function (el) {
    var out = el.querySelector('[data-k-time]') || el, from = (el.getAttribute('data-k-from') || out.textContent || '01:00').split(':');
    var start = (parseInt(from[0], 10) || 0) * 60 + (parseInt(from[1], 10) || 0), left = start;
    function show() { var m = Math.floor(left / 60), s = left % 60; out.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; el.style.setProperty('--p', s === 0 && left ? 60 : s); }
    show();
    K.hook(el, function () { left = left > 0 ? left - 1 : start; show(); }, stepOf(el, '--kn-tick', 1000));
  };

  K.count = function (el) {
    var to = parseInt(el.getAttribute('data-k-to'), 10) || 0, num = el.querySelector('[data-k-num]'), target = num ? parseFloat(num.getAttribute('data-k-num')) : 0;
    var p = to, hold = 0, HOLD = 12;
    function show() { el.style.setProperty('--p', p); if (num) num.textContent = Math.round(target * p / (to || 1)); }
    show();
    K.hook(el, function () { if (p >= to) { if (++hold > HOLD) { hold = 0; p = 0; } } else p++; show(); }, stepOf(el, '--art-step-cell', 240));
  };

  K.route = function (el) {
    var path = el.querySelector('[data-k-path]'), dot = el.querySelector('.k-map__dot'); if (!path || !dot || !path.getTotalLength) return;
    var svg = path.ownerSVGElement, hops = parseInt(el.getAttribute('data-k-hops'), 10) || 32, i = 0, HOLD = 4;
    function place() {
      var w = el.clientWidth, h = el.clientHeight; if (!w || !h) { dot.classList.remove('is-placed'); return; }
      var vb = svg.viewBox.baseVal, len = path.getTotalLength(), pt = path.getPointAtLength(len * Math.min(i, hops) / hops);
      dot.style.transform = 'translate(' + (pt.x / vb.width * w).toFixed(1) + 'px,' + (pt.y / vb.height * h).toFixed(1) + 'px)';
      dot.classList.add('is-placed');
    }
    i = reduce ? hops : 0; place();
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(el);
    K.hook(el, function () { i = (i + 1) % (hops + HOLD + 1); place(); }, stepOf(el, '--art-step-cell', 240));
  };

  function init() {
    $$('[data-k-art]').forEach(artAuto);
    $$('[data-k-loop="cycle"]').forEach(K.cycle);
    $$('[data-k-loop="tick"]').forEach(K.tick);
    $$('[data-k-loop="count"]').forEach(K.count);
    $$('[data-k-loop="route"]').forEach(K.route);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () { function cal() { document.querySelectorAll('.k-cal__week').forEach(function (w) { if (!w.querySelector(':scope > .k-cal__corner')) { var c = document.createElement('span'); c.className = 'k-cal__corner'; c.setAttribute('aria-hidden', 'true'); w.insertBefore(c, w.firstChild); } w.setAttribute('data-ungleich', ''); }); document.querySelectorAll('.k-cal__month').forEach(function (m) { m.setAttribute('data-ungleich', ''); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cal); else cal(); })();

(function () {
  function fit(el) {
    var p = el.parentElement; if (!p || !el.offsetParent) return;
    el.style.fontSize = ''; el.style.lineHeight = '';

    var avail = Infinity, innen = 0, w = el.scrollWidth;
    for (var a = p, k0 = 0; a && k0 < 6; a = a.parentElement, k0++) {
      var as = getComputedStyle(a), pad = parseFloat(as.paddingLeft) + parseFloat(as.paddingRight);
      avail = Math.min(avail, a.clientWidth - pad - innen);
      innen += pad + parseFloat(as.borderLeftWidth) + parseFloat(as.borderRightWidth);
      if (a.hasAttribute('data-grafik') || a.matches('section, .k-scene, .k-figure__stage')) break;
    }
    if (!avail || avail === Infinity || !w || w <= avail + 1) return;
    var s = getComputedStyle(el), fs = parseFloat(s.fontSize), lh = parseFloat(s.lineHeight) || fs * 1.2, k = Math.max(7 / fs, avail / w);
    el.style.fontSize = (fs * k).toFixed(2) + 'px'; el.style.lineHeight = (lh * k).toFixed(2) + 'px';
  }
  function init() {
    document.querySelectorAll('pre.k-ascii:not(.k-ascii--fill):not([data-k-art]):not([data-k-crop] pre), pre.k-ascii[data-k-art="grid"]').forEach(function (el) {
      fit(el); if ('ResizeObserver' in window && el.parentElement) new ResizeObserver(function () { fit(el); }).observe(el.parentElement);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
})();

(function () {
  var fein = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches, offen = null, tZu = null, tAuf = null;
  function panel(b) { return document.getElementById(b.getAttribute('aria-controls')); }
  function zu(b, fokus) {
    if (!b) return; var p = panel(b); b.setAttribute('aria-expanded', 'false'); if (p) { p.hidden = true; p.classList.remove('is-open'); }
    if (offen === b) offen = null; if (fokus) b.focus();
  }
  function auf(b) {
    if (offen && offen !== b) zu(offen);
    var p = panel(b); if (!p) return; b.setAttribute('aria-expanded', 'true'); p.hidden = false;
    p.classList.remove('is-open'); void p.offsetWidth; p.classList.add('is-open'); offen = b;
  }
  document.querySelectorAll('.k-header__nav [aria-controls]').forEach(function (b) {
    var p = panel(b); if (!p || p.classList.contains('k-mega--demo')) return;
    b.addEventListener('click', function () { b.getAttribute('aria-expanded') === 'true' ? zu(b) : auf(b); });
    if (fein) {
      [b, p].forEach(function (el) {
        el.addEventListener('mouseenter', function () { clearTimeout(tZu); clearTimeout(tAuf); tAuf = setTimeout(function () { auf(b); }, el === b ? 80 : 0); });
        el.addEventListener('mouseleave', function () { clearTimeout(tAuf); tZu = setTimeout(function () { zu(b); }, 150); });
      });
    }
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(b, true); });
    b.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(b, true); if (e.key === 'ArrowDown') { auf(b); var f = p.querySelector('a,button'); if (f) { e.preventDefault(); f.focus(); } } });
  });
  document.addEventListener('click', function (e) { if (offen && !offen.contains(e.target) && !panel(offen).contains(e.target)) zu(offen); });

  document.querySelectorAll('.k-header__menu[aria-controls]').forEach(function (b) {
    var s = panel(b); if (!s) return;
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () { var o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); s.hidden = o; document.documentElement.style.overflow = o ? '' : 'hidden'; });
    s.addEventListener('keydown', function (e) { if (e.key === 'Escape') { b.click(); b.focus(); } });
  });
  document.addEventListener('click', function (e) {
    var r = e.target.closest('[data-k-sub]'), z = e.target.closest('[data-k-zurueck]');
    if (r) { var sheet = r.closest('.k-mnav'), sub = document.getElementById(r.getAttribute('data-k-sub')); if (!sub) return;
      sheet.querySelector('.k-mnav__main').hidden = true; sub.hidden = false; var f = sub.querySelector('[data-k-zurueck]'); if (f) f.focus(); }
    if (z) { var sh = z.closest('.k-mnav'), su = z.closest('.k-mnav__sub'); su.hidden = true; sh.querySelector('.k-mnav__main').hidden = false;
      var back = sh.querySelector('[data-k-sub="' + su.id + '"]'); if (back) back.focus(); }
  });
})();

