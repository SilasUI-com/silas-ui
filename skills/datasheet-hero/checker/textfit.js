

(function (root) {
  'use strict';
  var MARGIN = 2;
  var TOL = 1;
  var MIN_R = 10;

  function cs(el, p) { return getComputedStyle(el, p || null); }
  function px(v, ref) { if (!v) return 0; v = String(v).trim(); return /%$/.test(v) ? parseFloat(v) / 100 * ref : parseFloat(v) || 0; }
  function shown(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var s = cs(e);
      if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) < 0.1) return false;
    }
    return true;
  }

  function band(s, R) {
    var b = 0, m = (s.webkitMaskImage && s.webkitMaskImage !== 'none' ? s.webkitMaskImage : s.maskImage) || '';
    var g = /radial-gradient\(([^]*)/.exec(m);
    if (g) {
      var T = '(?:transparent|rgba\\(0, 0, 0, 0\\))\\s+', s1 = g[1];
      var c = new RegExp(T + 'calc\\(\\s*100%\\s*-\\s*([\\d.]+)px\\s*\\)').exec(s1), q = new RegExp(T + '([\\d.]+)%').exec(s1), p = new RegExp(T + '([\\d.]+)px').exec(s1);
      if (c) b = parseFloat(c[1]); else if (q) b = R * (1 - parseFloat(q[1]) / 100); else if (p) b = Math.max(0, R - parseFloat(p[1]));
    }
    if (s.borderTopStyle !== 'none') b = Math.max(b, parseFloat(s.borderTopWidth) || 0);
    return b;
  }
  function round(s, w, h) {
    var r = Math.min(w, h) / 2, tl = s.borderTopLeftRadius.split(' ')[0], br = s.borderBottomRightRadius.split(' ')[0];
    return px(tl, w) >= r - 1 && px(br, w) >= r - 1;
  }

  function kreise(doc) {
    var out = [];
    Array.prototype.forEach.call(doc.querySelectorAll('body *'), function (el) {
      if (el.namespaceURI === 'http://www.w3.org/2000/svg') return;
      var r = el.getBoundingClientRect();
      if (r.width < 2 * MIN_R || Math.abs(r.width - r.height) > 2) return;
      var R = Math.min(r.width, r.height) / 2, best = null;
      [null, '::before', '::after'].forEach(function (p) {
        var s = cs(el, p);
        if (p && (s.content === 'none' || s.content === 'normal' || s.display === 'none')) return;
        if (p && (s.position !== 'absolute' || px(s.width, r.width) < r.width - 2)) return;
        var drawn = p || s.backgroundImage !== 'none' || (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || s.borderTopStyle !== 'none';
        if (!drawn || !round(s, r.width, r.height)) return;
        var b = band(s, R);
        if (!best || b > best) best = b || 0.0001;
      });
      if (best !== null) out.push({ el: el, cx: r.left + r.width / 2, cy: r.top + r.height / 2, R: R, rIn: R - (best < 0.01 ? 0 : best) });
    });
    Array.prototype.forEach.call(doc.querySelectorAll('svg circle'), function (c) {
      var r = c.getBoundingClientRect(); if (r.width < 2 * MIN_R) return;
      var s = cs(c), svg = c.ownerSVGElement, k = 1;
      try { var m = c.getScreenCTM(); k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1; } catch (x) {}
      var sw = s.stroke && s.stroke !== 'none' ? (parseFloat(s.strokeWidth) || 0) * k : 0;
      var R = r.width / 2;
      out.push({ el: svg && svg.parentElement || c, svgCircle: c, cx: r.left + r.width / 2, cy: r.top + r.height / 2, R: R + sw / 2, rIn: R - sw / 2 });
    });
    return out;
  }

  function lines(scope) {
    var res = [], w = scope.ownerDocument.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null), n, rg = scope.ownerDocument.createRange();
    while ((n = w.nextNode())) {
      if (!/\S/.test(n.nodeValue)) continue;
      var el = n.parentElement; if (!el || /^(SCRIPT|STYLE|TITLE|NOSCRIPT)$/.test(el.tagName)) continue;
      rg.selectNodeContents(n);
      Array.prototype.forEach.call(rg.getClientRects(), function (q) { if (q.width >= 1 && q.height >= 1) res.push({ el: el, r: q, t: n.nodeValue.trim().slice(0, 24) }); });
    }
    return res;
  }

  function pruefe(doc, o) {
    o = o || {}; doc = doc || document;
    var vis = o.tfVisible || function () { return true; }, out = [], seen = new Set();
    function ok(el) { return shown(el) && (el.namespaceURI === 'http://www.w3.org/2000/svg' || vis(el)); }

    kreise(doc).forEach(function (k) {
      if (k.rIn < 4) return;
      var scope = k.el, graf = k.el.closest('[data-grafik]');
      var cand = k.svgCircle ? lines(graf || scope) : lines(scope);
      cand.forEach(function (L) {
        var r = L.r, mx = r.left + r.width / 2, my = r.top + r.height / 2;
        if (Math.hypot(mx - k.cx, my - k.cy) > k.R) return;
        if (!ok(L.el)) return;
        var worst = 0;
        [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]].forEach(function (p) {
          worst = Math.max(worst, Math.hypot(p[0] - k.cx, p[1] - k.cy) - (k.rIn - MARGIN));
        });
        if (worst > 0.5) {
          var key = 'TF1|' + L.t + '|' + Math.round(k.cx) + ',' + Math.round(k.cy); if (seen.has(key)) return; seen.add(key);
          out.push({ tfRule: 'TF1', el: L.el, ist: '"' + L.t + '" reaches ' + Math.round(worst + MARGIN) + ' px into the ring (inner radius ' + Math.round(k.rIn) + ' px, line ' + Math.round(r.width) + '×' + Math.round(r.height) + ' px)',
            soll: 'every line box ≥ ' + MARGIN + ' px inside the inner circle, at every width and in every brand font',
            fix: 'size the label from the inner radius (cqi of the ring), keep only the value inside and put the second label under the ring' });
        }
      });
    });

    function paints(s) {
      return (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || s.backgroundImage !== 'none' ||
        ['Top', 'Right', 'Bottom', 'Left'].some(function (k) { return s['border' + k + 'Style'] !== 'none' && parseFloat(s['border' + k + 'Width']) > 0; });
    }
    Array.prototype.forEach.call(doc.querySelectorAll('[data-grafik]'), function (g) {
      if (g.parentElement && g.parentElement.closest('[data-grafik]')) return;
      if (!shown(g)) return;
      var gr = g.getBoundingClientRect(); if (gr.width < 8 || gr.height < 8) return;
      lines(g).forEach(function (L) {
        if (!ok(L.el)) return;
        if (L.el.closest('[data-k-loop="ticker"], [data-k-ticker], .k-ticker, [aria-hidden="true"]')) return;
        var box = null, clip = false, who = '', boxEl = null;
        for (var e = L.el; e; e = e.parentElement) {
          var s = cs(e), c = /hidden|clip|auto|scroll/.test(s.overflowX + s.overflowY);
          if (c || paints(s)) { box = e.getBoundingClientRect(); boxEl = e; clip = c; who = c ? 'clipping box' : 'box'; break; }
          if (e === g) break;
        }
        if (!box || box.width < 4 || box.height < 4) return;
        var r = L.r, d = Math.max(box.left - r.left, r.right - box.right, box.top - r.top, r.bottom - box.bottom);
        if (d <= TOL) return;
        if (clip) {
          var inter = r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top;
          if (!inter) return;
          if (cs(boxEl).textOverflow === 'ellipsis' || cs(L.el).textOverflow === 'ellipsis') return;
        }
        var key = 'TF2|' + L.t + '|' + Math.round(r.left) + ',' + Math.round(r.top); if (seen.has(key)) return; seen.add(key);
        out.push({ tfRule: 'TF2', el: L.el, ist: '"' + L.t + '" runs ' + Math.round(d) + ' px out of its ' + who + (clip ? ' (cut)' : ''),
          soll: 'every text line inside the box it is drawn in (≤ ' + TOL + ' px)',
          fix: 'let the label wrap or shrink with the graphic (cqi), shorten it, or move it outside the shape' });
      });
    });
    return out;
  }

  root.__TEXTFIT = { tfCheck: pruefe, circles: kreise };
})(typeof window !== 'undefined' ? window : this);
