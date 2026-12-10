          else { var n = { C: 6, S: 4, Q: 4, T: 2, A: 7 }[C]; if (!n) return []; for (var k = 0; k < n; k++) num(); if (C === 'A') { x = (rel ? x : 0) + parseFloat(t[i - 2]); y = (rel ? y : 0) + parseFloat(t[i - 1]); } else { x = (rel ? x : 0) + parseFloat(t[i - 2]); y = (rel ? y : 0) + parseFloat(t[i - 1]); } cur.krumm = true; cur.p.push([x, y]); }
        }
        return subs;
      }
      function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; } function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; } function mul(a, k) { return [a[0] * k, a[1] * k]; }
      function len(a) { return Math.hypot(a[0], a[1]); } function ein(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l]; } function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
      function imSegment(p, A, B, h) { var ab = sub(B, A), l = len(ab); if (!l) return false; var u = mul(ab, 1 / l), t = dot(sub(p, A), u); if (t < -0.01 || t > l + 0.01) return false; return Math.abs(u[0] * (p[1] - A[1]) - u[1] * (p[0] - A[0])) <= h + 0.02; }
      function imPoly(p, P) { var s = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (Math.abs(c) < 1e-6) continue; if (!s) s = Math.sign(c); else if (Math.sign(c) !== s) return false; } return true; }
      function inEcke(p, V, A, B, h, join, limit) {
        var u1 = ein(sub(A, V)), u2 = ein(sub(B, V)), bo = ein(mul(add(u1, u2), -1));
        if (join === 'round') return len(sub(p, V)) <= h + 0.02;
        var n1 = [-u1[1], u1[0]]; if (dot(n1, bo) < 0) n1 = mul(n1, -1); var n2 = [-u2[1], u2[0]]; if (dot(n2, bo) < 0) n2 = mul(n2, -1);
        var P1 = add(V, mul(n1, h)), P2 = add(V, mul(n2, h)), th = Math.acos(Math.max(-1, Math.min(1, dot(u1, u2)))), ratio = 1 / Math.sin(th / 2);
        if (join === 'bevel' || !(ratio <= limit)) return imPoly(p, [V, P1, P2]);
        return imPoly(p, [V, P1, add(V, mul(bo, h * ratio)), P2]);
      }
      var gesehen = {};
      Array.prototype.forEach.call(document.querySelectorAll('svg'), function (svg) {
        if ((NUR && !imBereich(svg)) || !svg.getClientRects().length) return;
        var pf = Array.prototype.filter.call(svg.querySelectorAll('path'), function (p) { var s = cs(p); return s.stroke && s.stroke !== 'none' && parseFloat(s.strokeWidth) > 0; });
        if (!pf.length) return;
        var s0 = cs(pf[0]), w = parseFloat(s0.strokeWidth), h = w / 2, cap = s0.strokeLinecap, join = s0.strokeLinejoin, limit = parseFloat(s0.strokeMiterlimit) || 4;
        var subs = []; pf.forEach(function (p) { subs = subs.concat(zerlege(p.getAttribute('d'))); });
        var key = pf.map(function (p) { return p.getAttribute('d'); }).join('|') + '|' + cap; if (gesehen[key]) return;
        var fehler = null;
        subs.forEach(function (S, si) {
          if (fehler || S.zu || S.krumm || S.p.length < 2) return;
          [[S.p[S.p.length - 1], S.p[S.p.length - 2]], [S.p[0], S.p[1]]].forEach(function (ende) {
            var E = ende[0], d = ein(sub(E, ende[1])), n = [-d[1], d[0]], ext = cap === 'square' ? h : 0, ecken;
            if (cap === 'round') { ecken = []; for (var a = -90; a <= 90; a += 30) { var r = a * Math.PI / 180; ecken.push(add(E, add(mul(d, Math.cos(r) * h), mul(n, Math.sin(r) * h)))); } }
            else ecken = [add(add(E, mul(d, ext)), mul(n, h)), add(add(E, mul(d, ext)), mul(n, -h))];
            subs.forEach(function (T, ti) {
              if (fehler || ti === si || T.krumm || T.zu) return;
              for (var k = 1; k < T.p.length - 1; k++) {
                var V = T.p[k]; if (len(sub(E, V)) > w * 0.75) continue;
                var A = T.p[k - 1], B = T.p[k + 1];
                if (dot(d, ein(mul(add(ein(sub(A, V)), ein(sub(B, V))), -1))) < 0.5) continue;
                var frei = ecken.filter(function (q) { return !(imSegment(q, A, V, h) || imSegment(q, V, B, h) || inEcke(q, V, A, B, h, join, limit)); });
                if (frei.length) fehler = 'Schaftende (' + E.map(r1).join(',') + ', Kappe ' + cap + ') sticks out past the tip (' + V.map(r1).join(',') + ')';
              }
            });
          });
        });
        if (fehler) { gesehen[key] = 1; v('PF1', svg, fehler + ' · d="' + key.slice(0, 60) + '"', 'the shaft ends cleanly in the tip', 'end the shaft half a stroke width before the tip (e.g. M5 12h13M13 6l6 6-6 6 at width 2, cap square) or match cap and corner (round/round)', 'PF1|' + key); }
      });
    })();

    (function () {
      var c2 = document.createElement('canvas').getContext('2d');
      Array.prototype.forEach.call(document.querySelectorAll('.k-footer__mark, [data-k-wortmarke]'), function (svg) {
        if ((NUR && !imBereich(svg)) || !svg.getClientRects().length) return;
        var t = svg.querySelector('text'); if (!t || !t.textContent.trim()) return;
        var st = cs(t), name = t.textContent; c2.font = st.fontStyle + ' ' + st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily;
        var ls = parseFloat(st.letterSpacing) || 0, m, n = Array.from(name).length, L0, R0;
        if ('letterSpacing' in c2) { c2.letterSpacing = st.letterSpacing; m = c2.measureText(name); L0 = -m.actualBoundingBoxLeft; R0 = m.actualBoundingBoxRight; c2.letterSpacing = '0px'; }
        else { m = c2.measureText(name); L0 = -m.actualBoundingBoxLeft; R0 = m.actualBoundingBoxRight + (n - 1) * ls; }
        var ctm = t.getScreenCTM(); if (!ctm) return;
        var p0 = t.getStartPositionOfChar(0), x0 = ctm.a * p0.x + ctm.e, L = x0 + L0 * ctm.a, R = x0 + R0 * ctm.a;
        var par = svg.parentElement, pr = par.getBoundingClientRect(), ps = cs(par), cl = pr.left + parseFloat(ps.paddingLeft), cr = pr.right - parseFloat(ps.paddingRight);
        var li = L - cl, re = cr - R;
        if (li < -0.5 || re < -0.5) v('WM1', svg, 'wordmark "' + name.trim() + '" runs over the container (left ' + r1(li) + ' px, right ' + r1(re) + ' px)', 'the name fits the container at any length', 'fit the wordmark to the width (components.js fits .k-footer__mark; own SVG wordmarks: viewBox = ink box)', 'WM1o|' + name.trim());
        else if (Math.abs(li - re) > 2) v('WM1', svg, 'wordmark "' + name.trim() + '" not centred: left ' + r1(li) + ' px, right ' + r1(re) + ' px', '|left − right| ≤ 2 px (ink, without trailing tracking and side bearing)', 'viewBox on the ink box of the name (components.js .k-footer__mark), text-anchor start, x 0 – never text-anchor middle with tracking', 'WM1m|' + name.trim());
      });
    })();

    (function () {
      function sichtbar(e) { for (var a = e; a && a.nodeType === 1; a = a.parentElement) { var st = cs(a); if (st.visibility === 'hidden' || +st.opacity === 0 || st.display === 'none') return false; } return true; }
      Array.prototype.forEach.call(document.querySelectorAll('.k-schwebe'), function (f) {
        if (NUR && !imBereich(f)) return;
        var fr = f.getBoundingClientRect(); if (fr.width < 2 || !sichtbar(f)) return;
        Array.prototype.forEach.call(f.querySelectorAll('*'), function (e) {
          var st = cs(e); if (st.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) v('SW1', e, 'sentence in the float card cut with "…": "' + kurz(e.textContent, 40) + '"', 'whole sentence (the card wraps its content up to --schwebe-w and breaks lines)', 'write a shorter sentence or let it wrap; never text-overflow: ellipsis in the focus card', 'SW1e|' + sig(e));
        });
        var par = f.parentElement; if (!par) return;
        Array.prototype.forEach.call(par.children, function (w) {
          if (w === f || !w.matches('.k-fenster, .k-stapel')) return;
          var fz = getComputedStyle(par, '::after'), fadeTop = (fz && fz.content && fz.content !== 'none' && /absolute/.test(fz.position)) ? par.getBoundingClientRect().bottom - px(fz.height) * 0.7 : Infinity;
          var tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT), n, hit = null;
          while (!hit && (n = tw.nextNode())) {
            if (!n.textContent.trim() || !sichtbar(n.parentElement)) continue;
            var rg = document.createRange(); rg.selectNodeContents(n);
            Array.prototype.some.call(rg.getClientRects(), function (r) { if ((r.top + r.bottom) / 2 > fadeTop) return false; var ox = Math.min(r.right, fr.right) - Math.max(r.left, fr.left), oy = Math.min(r.bottom, fr.bottom) - Math.max(r.top, fr.top); if (ox > 2 && oy > 2) { hit = n.parentElement; return true; } return false; });
          }
          if (hit) v('SW1', f, 'float card covers content of the main window: "' + kurz(hit.textContent, 30) + '"', 'the float card lies only over padding, empty chart area, ghost rows or a context window', 'let the window grow with its content (the tile grows), move the float card to the free corner (--unten/--oben) or mute the window as data-rolle="kontext"', 'SW1d|' + sig(f));
        });
      });
    })();

    Array.prototype.forEach.call(document.querySelectorAll('.k-schritte__liste'), function (l) {
      if (NUR && !imBereich(l)) return;
      var it = Array.prototype.filter.call(l.children, function (e) { return e.getClientRects().length; }); if (it.length < 3) return;
      var R = it.map(function (e) { return e.getBoundingClientRect(); }), zw = [], tt = [];
      for (var i = 1; i < R.length; i++) zw.push(R[i].top - R[i - 1].bottom);
      it.forEach(function (e) { var a = e.querySelector('.k-schritt__titel'), b = e.querySelector('.k-schritt__text'); if (a && b) tt.push(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom); });
      function streu(x) { return x.length ? Math.max.apply(null, x) - Math.min.apply(null, x) : 0; }
      if (streu(zw) > 2) v('G1', l, 'step → step unequal: ' + zw.map(Math.round).join(' / ') + ' px', 'equal siblings, equal gap (±2 px)', 'one gap for the whole list (gap token), no min heights or centring per step', 'G1s|abstand');
      if (streu(tt) > 2) v('G1', l, 'Titel → Text ungleich: ' + tt.map(Math.round).join(' / ') + ' px', 'the same gap in every step', 'gap inside the step instead of margins on the text', 'G1s|titel');
    });

    Array.prototype.forEach.call(document.querySelectorAll('.k-schritte'), function (k) {
      if (NUR && !imBereich(k)) return;
      var b = k.querySelector('.k-schritte__buehne'), l = k.querySelector('.k-schritte__liste'); if (!b || !l || !b.getClientRects().length) return;
      var it = Array.prototype.filter.call(l.children, function (e) { return e.getClientRects().length; }); if (it.length < 2) return;
      var kr = k.getBoundingClientRect(), br = b.getBoundingClientRect(), H = br.height;
      var mi = it.map(function (e) { var r = e.getBoundingClientRect(); return r.top + r.height / 2; }), tk = [];
      for (var i = 1; i < mi.length; i++) tk.push(mi[i] - mi[i - 1]);
      var tmin = Math.min.apply(null, tk), tmax = Math.max.apply(null, tk);
      if (cs(b).position !== 'sticky') v('SK1', b, 'stage does not stand (position ' + cs(b).position + ')', 'position: sticky, centred in the viewport', 'take .k-schritte__buehne from wechsler.css, do not override it', 'SK1|sticky');
      if (tmax - tmin > 2) v('SK1', l, 'beat unequal: ' + tk.map(Math.round).join(' / ') + ' px centre → centre', 'one beat for all steps (±2 px)', 'equal step heights (--schritt-takt); shorten a step that is too long', 'SK1|takt');
      var oben = mi[0] - kr.top - H / 2, unten = kr.bottom - mi[mi.length - 1] - H / 2;
      if (Math.abs(oben) > 40 || Math.abs(unten) > 40) v('SK1', l, 'step 1 / last step ' + Math.round(oben) + ' / ' + Math.round(unten) + ' px off the stage centre when docking / releasing', '±40 px', 'list with padding-block (stage height − beat) / 2', 'SK1|mitte');
      var steht = kr.height - H, soll = (it.length - 1) * tmin;
      if (steht + 2 < soll) v('SK1', b, 'stage stands only ' + Math.round(steht) + ' px', '≥ (steps − 1) × beat = ' + Math.round(soll) + ' px', 'one beat per step instead of squeezing the steps into the stage height', 'SK1|dauer');
    });

    (function () {
      var t3 = px(getComputedStyle(document.documentElement).getPropertyValue('--fs-t3')) || 0;
      Array.prototype.forEach.call(document.querySelectorAll('.k-preis__betrag > .k-preis__zahl, .k-preis__betrag > :first-child:not(.k-preis__vor)'), function (z) {
        if ((NUR && !imBereich(z)) || !z.getClientRects().length) return;
        var k = z.closest('.k-preis') || z.parentElement, ks = cs(k), innen = k.clientWidth - px(ks.paddingLeft) - px(ks.paddingRight);
        var r = document.createRange(); r.selectNodeContents(z); var bw = r.getBoundingClientRect().width, fs = px(cs(z).fontSize);
        if (t3 && fs > t3 + .5) v('H1', z, 'Preiszahl ' + r1(fs) + 'px larger than the h3 role (' + r1(t3) + 'px)', 'price ≤ --fs-t3', 'take the price role from card.css (.k-preis__zahl), no display class in the card', 'H1p|g');
        if (innen > 0 && bw > innen * .6 + 1 && !/[A-Za-z]{4,}/.test(z.textContent)) v('H1', z, 'price fills ' + Math.round(bw / innen * 100) + ' % of the card width', '≤ 60 % of the content width', 'smaller role or wider card; "from" and the unit as .k-preis__vor / __einheit, small, beside it', 'H1p|b');
      });
    })();

    if (document.querySelector('[data-k-woerter]') && !document.querySelector('main[data-katalog], [data-katalog="seite"]')) (function () {
      var AUSK = '.k-header, .k-footer, .k-sheet, .k-mega, .k-drop, .k-fenster, .k-zitat, .k-karussell, [role="tabpanel"], [data-k-gesteuert], [data-k-statisch], [data-k-play], [data-k-szene], [aria-hidden="true"], header, footer, nav';
      Array.prototype.forEach.call(document.querySelectorAll('.k-section h1, .k-section h2, .k-section h3, .k-section h4'), function (k) {
        if (NUR && !imBereich(k)) return;
        if (k.hasAttribute('data-k-woerter') || k.closest(AUSK) || katBlock(k) || !k.getClientRects().length || !k.textContent.trim()) return;
        v('M12', k, 'heading without word entrance: "' + kurz(k.textContent, 36) + '"', 'every heading level gets the style head entrance (data-k-woerter; bewegung.js sets it inside .k-section by itself)', 'put the heading inside a .k-section or remove data-k-statisch/own motion attributes; deliberately off only with data-k-woerter="aus"', 'M12|' + k.tagName);
      });
    })();
    if (GS.platzhalter_woerter) {
      var phRe = new RegExp('^(' + GS.platzhalter_woerter.join('|') + ')$', 'i');
      var phSek = new Map();

      TXE.forEach(function (t) { var s = sekVon(t.el), w = t.txt.trim(); if (!t.gr || !s || inhaltS.indexOf(s) < 0 || !phRe.test(w) || (t.el.closest && t.el.closest('code,kbd,samp'))) return; var m = phSek.get(s); if (!m) { m = { el: t.el, w: [] }; phSek.set(s, m); } if (m.w.indexOf(w.toLowerCase()) < 0) m.w.push(w.toLowerCase()); });

      phSek.forEach(function (m) { if (m.w.length >= (GS.platzhalter_min_verschieden || 2) || m.w.some(function (w) { return /lorem|placeholder|platzhalter/.test(w); })) v('V2', m.el, m.w.length + ' placeholder/meta words in the graphic: ' + m.w.slice(0, 6).join(', '), 'realistic content from the brief (real content instead of placeholders), no meta words', 'use real labels (names, values, status from the brief) – never "Label/Title/Text/Ink/Surface/Radius"'); });
    }

    var FR = TB.fortschritt_rolle;
    if (FR) Array.prototype.forEach.call(document.querySelectorAll('[role=tablist]'), function (tl) {
      if (kat(tl, 'beschriftung') || (NUR && !imBereich(tl))) return;
      var tabs = Array.prototype.filter.call(tl.querySelectorAll('[role=tab]'), function (t) { return t.getBoundingClientRect().width > 2; }); if (tabs.length < 2) return;
      var akt = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
      var pr = akt.querySelector('[data-progress],[role=progressbar],[class*=progress]'); if (!pr) return;
      var a = akt.getBoundingClientRect(), p = pr.getBoundingClientRect(); if (a.height < 8 || p.width < 4) return;
      var art = p.height <= (FR.linie_max_px || 4) ? 'linie' : p.height >= a.height * (FR.fuellung_min_anteil || 0.6) ? 'fuellung' : null; if (!art) return;
      var q0 = tabs[0].getBoundingClientRect(), q1 = tabs[1].getBoundingClientRect();
      var rolle;
      if (tl.getAttribute('aria-orientation') === 'vertical' || Math.abs(q1.top - q0.top) > q0.height / 2) rolle = 'liste';
      else {
        var ind = Array.prototype.find.call(tl.querySelectorAll('[class*=indicator]'), function (e) { return !akt.contains(e); }), ir = ind ? ind.getBoundingClientRect() : null;

        rolle = (px(cs(akt).borderTopLeftRadius) < 1 || (ir && ir.height > 0 && ir.height <= 4)) ? 'liste' : 'pille';
      }
      var soll = FR[rolle];
      if (soll && soll !== art) v('M8', pr, (rolle === 'pille' ? 'Pillen-/Segment-Tabs' : 'Listen-/Rail-Tabs') + ' with progress as ' + (art === 'linie' ? 'Linie (' + r1(p.height) + 'px)' : 'fill'), soll === 'fuellung' ? 'fill of the active pill (scaleX sweep)' : 'thin ink line (2 px, scaleX)' + (rolle === 'pille' ? ' under the active pill' : ''), 'progress per tabs.fortschritt_rolle: pills ' + (FR.pille === 'fuellung' ? 'fill the pill' : 'run a 2 px line under the pill') + ', lists/rail/steps ' + (FR.liste === 'fuellung' ? 'fill the entry' : 'run a 2 px line') + ' – use the components’ .k-tab__progress', 'M8|' + rolle + '|' + art);
    });

    var RA = C.rand_abstand;
    if (RA) (function () {
      var bsel = RA.behaelter || '.k-card,.k-stage,[data-grafik]', maxPx = RA.max_px != null ? RA.max_px : 8, an = RA.anschnitt_min_px || 24, om = RA.objekt_min_px || [120, 24];
      function gerahmt(e) {
        var st = cs(e), rad = px(st.borderTopLeftRadius);
        if (['Top', 'Right', 'Bottom', 'Left'].filter(function (d) { return px(st['border' + d + 'Width']) >= 1 && st['border' + d + 'Style'] !== 'none' && farbe(st['border' + d + 'Color'])[3] > 0.04; }).length >= 3) return true;
        if (st.boxShadow && st.boxShadow !== 'none') return true;
        return rad >= 4 && (farbe(st.backgroundColor)[3] > 0.04 || st.backgroundImage !== 'none');
      }
      var gesehen = {};

      function behaelter(e) { return e.matches(bsel) && !e.matches(RA.ohne || '.k-window,.k-vwin') && hatBox(e); }
      function maskiert(e, bis) { for (; e && e !== bis; e = e.parentElement) { var st = cs(e); if ((st.maskImage && st.maskImage !== 'none') || (st.webkitMaskImage && st.webkitMaskImage !== 'none')) return true; } return false; }
      Array.prototype.forEach.call(document.querySelectorAll(bsel), function (c) {
        if (!behaelter(c) || kat(c, 'beschriftung') || (NUR && !imBereich(c)) || !sichtbar(c)) return;
        var R = c.getBoundingClientRect(); if (R.width < 120 || R.height < 60) return;
        var stapel = Array.prototype.slice.call(c.children);
        while (stapel.length) {
          var e = stapel.shift();
          if (/^(svg|IMG|PICTURE|VIDEO|CANVAS|SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName) || !sichtbar(e)) continue;
          if (behaelter(e)) continue;
          if (/auto|scroll/.test(cs(e).overflowX) && e.scrollWidth > e.clientWidth + 1) continue;
          var q = e.getBoundingClientRect();
          if (q.width >= Math.min(om[0], R.width * 0.3) && q.height >= om[1] && cs(e).position !== 'absolute' && cs(e).position !== 'fixed' && gerahmt(e)) {
            var d = { links: q.left - R.left, rechts: R.right - q.right, oben: q.top - R.top };
            var band = d.links <= 1 && d.rechts <= 1 && d.oben <= 1 && d.links >= -1 && d.rechts >= -1 && d.oben >= -1;
            var mk = maskiert(e, c);
            var schlecht = band ? [] : Object.keys(d).filter(function (k) { return d[k] > -an && d[k] <= maxPx && !(mk && k === 'oben'); });
            if (schlecht.length) {
              var key = sig(c) + '|' + sig(e) + '|' + schlecht.join(',');
              if (!gesehen[key]) { gesehen[key] = 1; v('A3', e, loc(e).split(' ')[0] + ' ' + schlecht.map(function (k) { return k + ' ' + r1(d[k]) + 'px'; }).join(', ') + ' at the edge of ' + loc(c).split(' ')[0], 'gap ≥ --card-pad or a clear crop ≥ ' + an + 'px', 'container padding (padding: … var(--card-pad)), or let the object deliberately run ≥ ' + an + 'px past the edge and crop it', 'A3|' + key); }
            }
            continue;
          }
          Array.prototype.push.apply(stapel, e.children);
        }
      });
    })();

    var RG = document.createRange();
    function mockMass(e) { return !!(e.closest(SEL.mock) || inGrafik(e)); }

    function teile(root, ohne) {
      var out = [], RR = root.getBoundingClientRect();
      (function lauf(e) {
        for (var k = e.firstChild; k; k = k.nextSibling) {
          if (k.nodeType === 3) { if (!/\S/.test(k.nodeValue) || !sichtbar(e)) continue; RG.selectNodeContents(k); Array.prototype.forEach.call(RG.getClientRects(), function (q) { if (q.width >= 1 && q.height >= 4) out.push({ r: q, art: 'text', el: e }); }); continue; }
          if (k.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE)$/.test(k.tagName) || !sichtbar(k)) continue;
          if (ohne && ohne(k)) continue;
          var q = k.getBoundingClientRect(), tg = k.tagName.toLowerCase();
          if (tg === 'svg' || tg === 'img') { if (q.width <= 64 && q.height <= 64) out.push({ r: q, art: 'icon', el: k }); continue; }
          if (k !== root && hatBox(k) && q.height <= 64 && !/^(TD|TH|TR|THEAD|TBODY|TFOOT)$/.test(k.tagName) && q.width < RR.width * 0.9 && q.width < e.getBoundingClientRect().width - 2) { out.push({ r: q, art: 'objekt', el: k }); continue; }
          lauf(k);
        }
      })(root);
      return out;
    }
    function huelle(ts) { var b = null; ts.forEach(function (t) { var q = t.r; b = b ? { t: Math.min(b.t, q.top), b: Math.max(b.b, q.bottom), l: Math.min(b.l, q.left), r: Math.max(b.r, q.right) } : { t: q.top, b: q.bottom, l: q.left, r: q.right }; }); return b; }
    function zeilenZahl(ts) {
      var g = [];
      ts.slice().sort(function (a, b) { return a.r.top - b.r.top; }).forEach(function (t) {
        var q = t.r, hit = g.find(function (x) { var ov = Math.min(x.b, q.bottom) - Math.max(x.t, q.top); return ov >= 0.5 * Math.min(x.b - x.t, q.height); });
        if (hit) { hit.t = Math.min(hit.t, q.top); hit.b = Math.max(hit.b, q.bottom); } else g.push({ t: q.top, b: q.bottom });
      });
      return g.length;
    }

    var ZA = C.zeilen_abstand;
    if (ZA) (function () {
      var gesehen = {}, ZSEL = ZA.selektor || 'thead tr,tbody tr,[role=row],.k-lrow,[role=menuitem]';
      Array.prototype.forEach.call(document.querySelectorAll(ZSEL), function (z) {
        if (kat(z, 'beschriftung') || (NUR && !imBereich(z)) || !sichtbar(z)) return;
        var R = z.getBoundingClientRect(); if (R.height < 12) return;
        if (z.tagName === 'TR' && cs(z).display !== 'table-row') return;
        var thd = z.closest('thead'); if (thd && thd.getBoundingClientRect().width <= 2) return;
        var ts = teile(z, function (k) { return k.matches(ZSEL); }), box = huelle(ts); if (!box) return;
        var mehr = zeilenZahl(ts.filter(function (t) { return t.art === 'text'; })) >= 2;
        var mock = mockMass(z), min = mock ? ZA.min_mini_px : ZA.min_px; if (!min) return;
        var oben = box.t - R.top, unten = R.bottom - box.b;
        if (Math.min(oben, unten) + 0.5 < min) {
          var ob = ts.filter(function (t) { return t.art !== 'text'; }).map(function (t) { return t.r.height; }), hob = ob.length ? Math.max.apply(null, ob) : 0;
          var key = sig(z) + '|' + Math.round(oben) + '|' + Math.round(unten); if (gesehen[key]) return; gesehen[key] = 1;
          v('A4', z, (mehr ? 'multi-line' : 'single-line') + ' row ' + r1(R.height) + 'px: content ' + r1(oben) + 'px at the top / ' + r1(unten) + 'px at the bottom to the row edge' + (hob ? ' (tallest object ' + r1(hob) + 'px)' : ''), '≥ ' + min + 'px' + (mock ? ' (mock scale)' : ''), 'the row grows with its content: min-height instead of height, padding-block var(--row-pad-min) (multi-line var(--row-pad-y)); objects ≤ row − 2 × --row-pad-min or the row gets taller – never smaller, rather fewer parts', 'A4|' + key);
        }
      });
    })();

    var IA = C.innen_abstand;
    if (IA) (function () {
      var bsel = IA.behaelter || '.k-window,.k-vwin,.k-panel,.k-card,.k-popover,.k-dialog,.k-drawer,.k-toast', gesehen = {};
      function maskiert(e, bis) { for (; e; e = e.parentElement) { var st = cs(e); if ((st.maskImage && st.maskImage !== 'none') || (st.webkitMaskImage && st.webkitMaskImage !== 'none')) return true; if (e === bis) break; } for (e = bis && bis.parentElement; e && !e.matches('section,body'); e = e.parentElement) { var st2 = cs(e); if ((st2.maskImage && st2.maskImage !== 'none') || (st2.webkitMaskImage && st2.webkitMaskImage !== 'none')) return true; if (e.matches('[data-grafik],.k-stage')) break; } return false; }
      Array.prototype.forEach.call(document.querySelectorAll(bsel), function (c) {
        if (kat(c, 'beschriftung') || (NUR && !imBereich(c)) || !sichtbar(c) || !hatBox(c)) return;
        var R = c.getBoundingClientRect(); if (R.width < 120 || R.height < 40) return;
        var st = cs(c), In = { l: R.left + px(st.borderLeftWidth), r: R.right - px(st.borderRightWidth), t: R.top + px(st.borderTopWidth), b: R.bottom - px(st.borderBottomWidth) };
        var mock = mockMass(c), min = mock ? IA.min_mini_px : IA.min_px; if (!min) return;
        function band(k) {
          if (k.matches(bsel)) return true;
          var pos = cs(k).position; if (pos === 'absolute' || pos === 'fixed') return true;
          if (k.matches(IA.frei || '.k-skel,.k-window__side,.k-flow')) return true;
          var q = k.getBoundingClientRect();
          if (q.left > In.l + 1 || q.right < In.r - 1) return false;
          var s2 = cs(k);
          return hatBox(k) || px(s2.borderTopWidth) >= 1 || px(s2.borderBottomWidth) >= 1 || /^(TABLE|THEAD|TBODY|TR|IMG|PICTURE|VIDEO|CANVAS|svg|FIGURE)$/.test(k.tagName) || k.matches(IA.baender || '.k-window__bar,[class*="__bar"],.k-card__visual,.k-card__media,.k-dtable-wrap,.k-table-wrap');
        }
        var ts = teile(c, band), schlecht = {};
        ts.forEach(function (t) {
          var q = t.r, d = { links: q.left - In.l, rechts: In.r - q.right, oben: q.top - In.t, unten: In.b - q.bottom };
          var mk = maskiert(t.el, c);
          Object.keys(d).forEach(function (k) {
            if (mk && (k === 'oben' || k === 'unten')) return;
            if (d[k] < -0.5 || d[k] + 0.5 >= min) return;
            if (schlecht[k] == null || d[k] < schlecht[k].d) schlecht[k] = { d: d[k], el: t.el };
          });
        });
        var ks = Object.keys(schlecht); if (!ks.length) return;
        var key = sig(c) + '|' + ks.map(function (k) { return k + Math.round(schlecht[k].d); }).join(','); if (gesehen[key]) return; gesehen[key] = 1;
        v('A5', schlecht[ks[0]].el, ks.map(function (k) { return k + ' ' + r1(schlecht[k].d) + 'px'; }).join(', ') + ' to the inner edge of ' + loc(c).split(' ')[0], '≥ ' + min + 'px' + (mock ? ' (mock scale, --inset-min)' : ' (--inset-min)'), 'set the frame padding to --inset-min/--win-inset/--g-pad; a deliberate crop only clearly past the edge; rather drop parts than squeeze them', 'A5|' + key);
      });
    })();

    var GD = C.gedraenge;
    if (GD && GD.min_px) (function () {
      var min = GD.min_px, ZSEL = (C.zeilen_abstand || {}).selektor || 'tbody tr', gesehen = {};
      function block(e) { if (hatBox(e) || /^(UL|OL|TABLE)$/.test(e.tagName)) return true; var ts = teile(e); return ts.length >= 3 && ts.some(function (t) { return t.art !== 'text'; }); }
      var OHNE = GD.ohne || '.k-window__bar,[class*="__bar"]';
      function trenner(a, b) { return px(cs(a).borderBottomWidth) >= 1 || px(cs(b).borderTopWidth) >= 1 || a.matches(OHNE) || b.matches(OHNE); }
      function zeileMitObjekt(e) { var ts = teile(e); return ts.length >= 2 && e.getBoundingClientRect().height <= 40 && ts.some(function (t) { return t.art !== 'text'; }); }
      function kante(e) { if (hatBox(e)) { var q = e.getBoundingClientRect(); return { t: q.top, b: q.bottom }; } return huelle(teile(e)); }
      Array.prototype.forEach.call(document.querySelectorAll('[data-grafik]'), function (g) {
        if ((g.parentElement && g.parentElement.closest('[data-grafik]')) || kat(g, 'beschriftung') || (NUR && !imBereich(g)) || !sichtbar(g)) return;
        var stapel = [g];
        while (stapel.length) {
          var p = stapel.shift();
          if (p.tagName.toLowerCase() === 'svg' || p.matches(ZSEL) || /^(TABLE|THEAD|TBODY|TFOOT)$/.test(p.tagName)) continue;
          var kids = Array.prototype.filter.call(p.children, function (k) { var s = cs(k); return sichtbar(k) && s.position !== 'absolute' && s.position !== 'fixed'; });
          for (var i = 1; i < kids.length; i++) {
            var a = kids[i - 1], b = kids[i];
            if (sig(a) === sig(b) || trenner(a, b)) continue;
            var qa = a.getBoundingClientRect(), qb = b.getBoundingClientRect();
            if (qb.top < qa.bottom - 1 || Math.min(qa.right, qb.right) - Math.max(qa.left, qb.left) < 8) continue;
            var ba = block(a), bb = block(b);
            if (!(ba || bb) || !(ba || zeileMitObjekt(a)) || !(bb || zeileMitObjekt(b))) continue;
            var ka = kante(a), kb = kante(b); if (!ka || !kb) continue;
            var gap = kb.t - ka.b;
            if (gap < -0.5 || gap + 0.5 >= min) continue;
            var key = sig(a) + '|' + sig(b) + '|' + Math.round(gap); if (gesehen[key]) continue; gesehen[key] = 1;
            v('A6', b, r1(gap) + 'px zwischen ' + loc(a).split(' ')[0] + ' and ' + loc(b).split(' ')[0], '≥ ' + min + 'px (--g-stack / --stack-min im Mock)', 'set block spacing to var(--g-stack); if the graphic gets too full, drop parts instead of shrinking (GRAPHICS.md §25)', 'A6|' + key);
          }
          Array.prototype.push.apply(stapel, kids);
        }
      });
    })();

    (function () {
      var gesehen = {};
      function frei(e) { for (var x = e; x && x !== document.body; x = x.parentElement) { var st = cs(x); if ((st.maskImage && st.maskImage !== 'none') || (st.webkitMaskImage && st.webkitMaskImage !== 'none') || x.matches(SZENE) || x.matches('[data-k-crop]')) return true; } return false; }
      function melde(el, was, soll, fix) { var key = sig(el) + '|' + was.replace(/[\d.]+/g, '#'); if (gesehen[key]) return; gesehen[key] = 1; v('A7', el, was, soll, fix); }
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (c) {
        if (/^(SCRIPT|STYLE|svg|path|BR)$/.test(c.tagName) || (NUR && !imBereich(c)) || kat(c, 'beschriftung')) return;
        var st = cs(c);
        if (st.overflowY === 'hidden' || st.overflowY === 'clip' || st.overflow === 'hidden') {
          if (!sichtbar(c) || frei(c)) return; var R = c.getBoundingClientRect(); if (R.width < 40 || R.height < 24) return;
          Array.prototype.forEach.call(c.children, function kind(k) {
            if (!sichtbar(k) || cs(k).position === 'absolute' || cs(k).position === 'fixed') return;
            var q = k.getBoundingClientRect();
            if (hatBox(k) && q.height <= R.height) {
              var sh = cs(k).boxShadow, ext = 0; if (sh && sh !== 'none') sh.split(/,(?![^(]*\))/).forEach(function (one) { var n = (one.replace(/rgba?\([^)]*\)/g, '').match(/-?[\d.]+px/g) || []).map(parseFloat); if (n.length >= 3 && !/inset/.test(one)) ext = Math.max(ext, (n[1] || 0) + (n[2] || 0) / 2 + (n[3] || 0)); });
              var unten = q.bottom - R.bottom, oben = R.top - q.top, schnittS = ext > 1 && q.bottom <= R.bottom + 0.5 && R.bottom - q.bottom < ext * 0.5 - 0.5;
              if (schnittS && k.matches('.k-schwebe') && c.matches('.k-kachel')) schnittS = false;
              if ((unten > 0.5 && unten < 24) || (oben > 0.5 && oben < 24) || schnittS) melde(k, (unten > 0.5 ? 'bottom ' + r1(unten) + 'px' : oben > 0.5 ? 'top ' + r1(oben) + 'px' : 'shadow at the bottom') + ' clipped by ' + loc(c).split(' ')[0], 'fully visible or cropped ≥ 24px', 'strip padding (padding-block: var(--shadow-room)) or let the height grow');
              return;
            }
            if (q.height < R.height + 30) Array.prototype.forEach.call(k.children, kind);
          });
        }
        var randSeite = ['Top', 'Right', 'Bottom', 'Left'].some(function (k) { return px(st['border' + k + 'Width']) >= 1 && st['border' + k + 'Style'] !== 'none' && farbe(st['border' + k + 'Color'])[3] > 0.04; });
        if (!(hatBox(c) || randSeite) || !sichtbar(c) || frei(c)) return;
        var B = c.getBoundingClientRect(); if (B.width < 24 || B.height < 16) return;
        var pl = px(st.paddingLeft), pr = px(st.paddingRight), pt = px(st.paddingTop), pb = px(st.paddingBottom);
        var rund = px(st.borderTopLeftRadius) >= Math.min(B.width, B.height) / 2 - 1 && Math.abs(B.width - B.height) < 4 && B.width >= 32;
        if (pl + pr + pt + pb < 2 && !rund) return;
        var In = { l: B.left + px(st.borderLeftWidth) + pl, r: B.right - px(st.borderRightWidth) - pr, t: B.top + px(st.borderTopWidth) + pt, b: B.bottom - px(st.borderBottomWidth) - pb };
        for (var k = c.firstChild; k; k = k.nextSibling) {
          var tEl = k.nodeType === 3 ? c : (k.nodeType === 1 && !hatBox(k) && sichtbar(k) && cs(k).position !== 'absolute' && !/^(svg|IMG)$/.test(k.tagName) && k.children.length === 0 ? k : null);
          if (!tEl || !/\S/.test(k.textContent || '')) continue;
          if (cs(tEl).textOverflow === 'ellipsis') continue;
          RG.selectNodeContents(k); var rs = Array.prototype.filter.call(RG.getClientRects(), function (q) { return q.width >= 1 && q.height >= 4; });
          for (var i = 0; i < rs.length; i++) {
            var q = rs[i], ub = Math.max(In.l - q.left, q.right - In.r);
            if (ub > 1) { melde(tEl, r1(ub) + 'px of text past the padding of ' + loc(c).split(' ')[0], 'content never past the padding', 'let the cell grow (min-width: min-content / flex-wrap) or shorten the value – never reduce the padding'); break; }
            if (rund) { var cx = (B.left + B.right) / 2, cy = (B.top + B.bottom) / 2, rr = B.width / 2, ecke = Math.max.apply(null, [[q.left, q.top], [q.right, q.top], [q.left, q.bottom], [q.right, q.bottom]].map(function (p2) { return Math.hypot(p2[0] - cx, p2[1] - cy); }));
              if (ecke > rr - 4) { melde(tEl, 'text corner ' + r1(rr - ecke) + 'px from the circle edge (' + loc(c).split(' ')[0] + ')', '≥ 4px inside the circle', 'let the diameter grow with the text: min-width: var(--seal-d); aspect-ratio: 1; padding: var(--seal-inset)'); break; } }
          }
        }
      });
    })();

    var TL = C.trennlinie_luft;
    if (TL && (TL.min_px || TL.min_mini_px)) (function () {
      var gesehen = {};
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (a) {
        if ((NUR && !imBereich(a)) || a.closest(SZENE) || /^(TR|TD|TH|THEAD|TBODY|LI|INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(a.tagName)) return;
        var st = cs(a); if (!(px(st.borderBottomWidth) >= 1 && st.borderBottomStyle !== 'none' && farbe(st.borderBottomColor)[3] > 0.04) && a.tagName !== 'HR') return;
        if (!sichtbar(a) || hatBox(a) && a.tagName !== 'HR' && px(st.borderTopWidth) >= 1) return;
        var A = a.getBoundingClientRect(); if (A.width < 60) return;
        var b = a.nextElementSibling; while (b && !sichtbar(b)) b = b.nextElementSibling; if (!b) return;
        if (b.className && b.className === a.className) return;
        var ts = teile(b); if (!ts.length) return;
        var top = Math.min.apply(null, ts.map(function (t) { return t.r.top; })), gap = top - A.bottom;
        var min = mockMass(a) ? TL.min_mini_px : TL.min_px; if (!min) return;
        if (gap < -0.5 || gap + 0.5 >= min) return;
        var key = sig(a) + '|' + sig(b); if (gesehen[key]) return; gesehen[key] = 1;
        v('A8', b, r1(gap) + 'px below the divider of ' + loc(a).split(' ')[0], '≥ ' + min + 'px (--divider-gap)', 'set the gap after the line to var(--divider-gap) (e.g. .head + * { margin-top: var(--divider-gap) })');
      });
    })();

    (function () {
      var V = '│┃├┤┼║╎┆┊', gesehen = {};
      Array.prototype.forEach.call(document.querySelectorAll('pre'), function (p) {
        if (!textkunst(p) || !sichtbar(p) || kat(p, 'beschriftung') || (NUR && !imBereich(p))) return;
        p.textContent.split('\n').forEach(function (z, zi) {
          var idx = []; for (var i = 0; i < z.length; i++) if (V.indexOf(z[i]) >= 0) idx.push(i);
          for (var k = 1; k < idx.length; k++) {
            var seg = z.slice(idx[k - 1] + 1, idx[k]); if (!seg.trim() || /[─━═┄┈]/.test(seg) || /\S\s{2,}\S/.test(seg)) continue;
            var L = seg.length - seg.replace(/^\s+/, '').length, R = seg.length - seg.replace(/\s+$/, '').length, t = seg.trim();
            var fehl = (L >= 1 && R >= 1 && L !== R && (L >= 2 || Math.abs(L - R) === 1)) ? 'not centred (' + L + ' characters left, ' + R + ' right)'
              : ((L === 0) !== (R === 0) ? 'sticks to the ' + (L === 0 ? 'left' : 'right') + ' edge (' + L + '|' + R + ')' : '');
            if (!fehl) continue;
            var key = sig(p) + '|' + t + '|' + fehl; if (gesehen[key]) continue; gesehen[key] = 1;
            v('A9', p, 'text-art cell "' + t + '" ' + fehl + ' (line ' + (zi + 1) + ')', 'centred: as many characters left as right (odd cell width for odd content length); label: 1 character indent', 'compute the cell width from the content length (width − content even), extend the frame lines above/below');
          }
        });
      });
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (p) {
        if (!sichtbar(p) || kat(p, 'beschriftung') || (NUR && !imBereich(p)) || p.closest('svg')) return;
        var st = cs(p); if (!/flex|grid/.test(st.display)) return;
        var ks = Array.prototype.filter.call(p.children, function (k) { var c = cs(k); return sichtbar(k) && c.position !== 'absolute' && c.position !== 'fixed'; });
        if (ks.length !== 1 || Array.prototype.some.call(p.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); })) return;
        var k = ks[0], P = p.getBoundingClientRect(), K = k.getBoundingClientRect(); if (K.width < 4 || K.height < 4) return;
        var pl = px(st.paddingLeft) + px(st.borderLeftWidth), pr = px(st.paddingRight) + px(st.borderRightWidth), pt = px(st.paddingTop) + px(st.borderTopWidth), pb = px(st.paddingBottom) + px(st.borderBottomWidth);
        var grid = /grid/.test(st.display), kc = cs(k);
        var js = kc.justifySelf === 'auto' || kc.justifySelf === 'normal' ? st.justifyItems : kc.justifySelf, as = kc.alignSelf === 'auto' ? st.alignItems : kc.alignSelf;
        var hz = grid ? (/center/.test(js) || /center/.test(st.justifyContent)) : /column/.test(st.flexDirection) ? /center/.test(as) : /center/.test(st.justifyContent);
        var mx = (P.left + px(st.borderLeftWidth) + P.right - px(st.borderRightWidth)) / 2, dx = (K.left + K.right) / 2 - mx;
        if (hz && Math.abs(dx) > 1 && (K.width < P.width - pl - pr) && Math.abs(pl - pr) < 40 && !(px(kc.marginLeft) || px(kc.marginRight))) v('A9', k, 'centred child ' + r1(Math.abs(dx)) + 'px off the middle of ' + loc(p).split(' ')[0], '≤ 1px', 'centre with grid/flex, no pixel nudge; find the cause (unequal padding, pseudo-element, width)');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-grafik]'), function (g) {
        if (!sichtbar(g) || kat(g, 'beschriftung') || (NUR && !imBereich(g))) return;
        var st = cs(g), G = g.getBoundingClientRect(), innen = G.right - px(st.paddingRight) - px(st.borderRightWidth);
        if (!(px(st.paddingRight) > 0) && !/hidden|clip/.test(st.overflowX)) return;
        Array.prototype.forEach.call(g.children, function (k) {
          if (!sichtbar(k) || cs(k).position === 'absolute') return;
          var w = k.tagName === 'PRE' ? Math.min(k.scrollWidth, 4000) + k.getBoundingClientRect().left : k.getBoundingClientRect().right;
          var rand = px(st.paddingRight) > 0 ? innen : G.right;
          if (w > rand + 1) v('A9', k, 'content sticks out ' + r1(w - rand) + 'px beyond the ' + (px(st.paddingRight) > 0 ? 'inner edge (padding)' : 'edge') + ' of the graphic stage', '0 (fully inside)', 'make the content smaller (text art: base size/fewer columns) or the stage wider; never run over the padding');
        });
      });
    })();

    (function () {
      var sel = '[role="tab"][aria-selected="true"], [aria-current]:not([aria-current="false"]), .is-active';
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (t) {
        if (!sichtbar(t) || kat(t, 'beschriftung')) return;
        var r = t.getBoundingClientRect(); if (!r.width || !r.height) return;
        var unten = null, art = '';
        ['::after', '::before'].forEach(function (ps) {
          if (unten != null) return;
          var s = getComputedStyle(t, ps);
          if (s.content === 'none' || s.position !== 'absolute') return;
          var h = px(s.height), bg = s.backgroundColor;
          if (!(h > 0 && h <= 4) || /rgba\(0, 0, 0, 0\)|transparent/.test(bg)) return;
          var ts = getComputedStyle(t);
          if (s.bottom !== 'auto') unten = r.bottom - px(ts.borderBottomWidth) - px(s.bottom);
          else if (s.top !== 'auto') unten = r.top + px(ts.borderTopWidth) + px(s.top) + h;
          art = ps;
        });
        if (unten == null) { var bs = getComputedStyle(t).boxShadow; if (/inset/.test(bs) && /0px -\d/.test(bs)) { unten = r.bottom; art = 'Innenschatten'; } }
        if (unten == null) return;
        var e = t.parentElement, linie = null;
        for (var i = 0; e && i < 4; i++, e = e.parentElement) { var bw = px(getComputedStyle(e).borderBottomWidth); if (bw > 0 && getComputedStyle(e).borderBottomStyle !== 'none') { var q = e.getBoundingClientRect(); if (q.left <= r.left + 1 && q.right >= r.right - 1) { linie = { el: e, unten: q.bottom }; break; } } }
        if (!linie) return;
        var d = unten - linie.unten;
        if (Math.abs(d) > 1) v('A10', t, 'active indicator (' + art + ') ' + r1(Math.abs(d)) + 'px ' + (d > 0 ? 'below' : 'above') + ' the divider of ' + loc(linie.el).split(' ')[0], 'flush on the line (±1 px)', 'position the indicator absolutely on the bar: bottom: −line width, tab without extra height (box-sizing: border-box, height = bar); never floating');
      });
    })();

    (function () {
      function q0(a) { var b = a.getBoundingClientRect(); return b.width <= 2 || b.height <= 2; }
      var gesehen = typeof WeakSet === 'function' ? new WeakSet() : { add: function () {}, has: function () { return false; } };
      function blatt(e) {
        if (e.tagName === 'svg' || e.tagName === 'PRE') return true;
        if (e.closest('svg') || e.closest('pre')) return false;
        for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
        return false;
      }
      function frei(e) {
        try { if (e.closest('[data-k-crop], .k-marquee, [data-katalog="beschriftung"], [aria-hidden="true"][data-katalog]')) return true; } catch (x) {}
        var s = cs(e); if (s.textOverflow === 'ellipsis') return true;
        var r = e.getBoundingClientRect(); if (r.width <= 2 || r.height <= 2) return true;
        return false;
      }
      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (e) {
        if (!blatt(e) || !sichtbar(e) || frei(e)) return;
        var r = e.getBoundingClientRect();
        for (var a = e.parentElement; a && a !== document.body; a = a.parentElement) {
          var s = cs(a);
          if (s.position === 'fixed') break;
          if (/auto|scroll/.test(s.overflowX + ' ' + s.overflowY)) break;
          var hid = /hidden|clip/.test(s.overflowX + ' ' + s.overflowY);
          if (!hid) { if (s.position === 'absolute' && a !== e) {   } continue; }
          if (s.maskImage && s.maskImage !== 'none' || s.webkitMaskImage && s.webkitMaskImage !== 'none' || s.textOverflow === 'ellipsis') break;
          if (s.clip && s.clip !== 'auto' || q0(a)) break;
          var q = a.getBoundingClientRect();
          if (q.width <= 2 || q.height <= 2 || /inset\(50%\)/.test(s.clipPath || '')) return;
          var bl = px(s.borderLeftWidth), br = px(s.borderRightWidth), bt = px(s.borderTopWidth), bb = px(s.borderBottomWidth);
          var cut = [];
          if (/hidden|clip/.test(s.overflowY)) { if (r.bottom > q.bottom - bb + 1) cut.push('bottom ' + r1(r.bottom - (q.bottom - bb)) + 'px'); if (r.top < q.top + bt - 1) cut.push('top ' + r1(q.top + bt - r.top) + 'px'); }
          if (/hidden|clip/.test(s.overflowX)) { if (r.right > q.right - br + 1) cut.push('right ' + r1(r.right - (q.right - br)) + 'px'); if (r.left < q.left + bl - 1) cut.push('left ' + r1(q.left + bl - r.left) + 'px'); }
          if (cut.length && !gesehen.has(a)) { gesehen.add(a); v('A11', e, 'clipped (' + cut.join(', ') + ') by ' + loc(a).split(' ')[0] + ' (overflow ' + s.overflowY + ')', 'fully visible (±1 px); a deliberate image crop only with data-k-crop', 'content sets the height: min-height instead of height/aspect-ratio, the graphic scales into the space (viewBox, max-height, flex), never overflow: hidden over text'); }
          break;
        }
      });

      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (b) {
        if (/^(INPUT|SELECT|TEXTAREA|BUTTON|SVG|IMG|PRE|TD|TH|TR|TABLE|UL|OL|LI|P|SPAN|A|LABEL|H1|H2|H3|H4)$/i.test(b.tagName) || b.closest('svg')) return;
        var s = cs(b), pt = px(s.paddingTop), pb = px(s.paddingBottom);
        if (pt < 8 || pb < pt || !sichtbar(b) || frei(b)) return;
        var hatFlaeche = farbe(s.backgroundColor)[3] > 0.04 || ['Top', 'Right', 'Bottom', 'Left'].some(function (k) { return px(s['border' + k + 'Width']) >= 1; });
        if (!hatFlaeche) return;
        var q = b.getBoundingClientRect(), unten = 0, n = 0;
        Array.prototype.forEach.call(b.querySelectorAll('*'), function (k) {
          if (n > 400 || !blatt(k) || !sichtbar(k) || frei(k)) return; n++;
          var ks = cs(k); if (ks.position === 'absolute' || ks.position === 'fixed') return;
          for (var p = k.parentElement; p && p !== b; p = p.parentElement) { var ps = cs(p); if (ps.position === 'absolute' || ps.position === 'fixed') return; }
          unten = Math.max(unten, k.getBoundingClientRect().bottom);
        });
        if (!unten) return;
        var luft = q.bottom - px(s.borderBottomWidth) - unten;
        if (luft < pb - 1 && luft > -400) v('A11', b, 'content reaches into the bottom padding: air at the bottom ' + r1(luft) + 'px, padding ' + r1(pb) + 'px', 'air at the bottom ≥ padding (content sets the height)', 'replace a fixed height/aspect-ratio with min-height or scale the graphic into the space');
      });
    })();

    (function kollision() {
      var STS = '[data-k-stack], [data-katalog="beschriftung"]' + ((C.kollision && C.kollision.stapel_selektor) ? ', ' + C.kollision.stapel_selektor : '');
      function stapel(e) { try { return !!e.closest(STS); } catch (x) { return false; } }
      function sichtbarerTeil(e, r) {
        for (var a = e; a && a !== document.body && r; a = a.parentElement) {
          var s = cs(a), mk = s.maskImage && s.maskImage !== 'none' || s.webkitMaskImage && s.webkitMaskImage !== 'none';
          if (mk) { var qm = a.getBoundingClientRect(); r = { left: Math.max(r.left, qm.left), right: Math.min(r.right, qm.right), top: Math.max(r.top, qm.top), bottom: Math.min(r.bottom, qm.bottom) }; if (r.right - r.left <= 0 || r.bottom - r.top <= 0) return null; continue; }
          if (a === e || !/hidden|clip/.test(s.overflowX + ' ' + s.overflowY)) continue;
          var q = a.getBoundingClientRect();
          r = { left: /hidden|clip/.test(s.overflowX) ? Math.max(r.left, q.left) : r.left, right: /hidden|clip/.test(s.overflowX) ? Math.min(r.right, q.right) : r.right, top: /hidden|clip/.test(s.overflowY) ? Math.max(r.top, q.top) : r.top, bottom: /hidden|clip/.test(s.overflowY) ? Math.min(r.bottom, q.bottom) : r.bottom };
          if (r.right - r.left <= 0 || r.bottom - r.top <= 0) return null;
        }
        return r;
      }
      function textRect(e) {
        var r = null, zeile = 0, zeilen = [];
        for (var n = e.firstChild; n; n = n.nextSibling) {
          if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
          var rg = document.createRange(); rg.selectNodeContents(n);
          Array.prototype.forEach.call(rg.getClientRects(), function (q) { if (q.width < 0.5 || q.height < 0.5) return; zeile = Math.max(zeile, q.height); zeilen.push({ left: q.left, top: q.top, right: q.right, bottom: q.bottom }); r = r ? { left: Math.min(r.left, q.left), top: Math.min(r.top, q.top), right: Math.max(r.right, q.right), bottom: Math.max(r.bottom, q.bottom) } : { left: q.left, top: q.top, right: q.right, bottom: q.bottom }; });
        }
        if (r) { r.zeile = zeile; r.zeilen = zeilen; }
        return r;
      }
      function schnitt(a, b) { var w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return w > 1 && h > 1 ? Math.min(w, h) : 0; }

      function schnittListe(as, bs) { var m = 0; for (var i = 0; i < as.length; i++) for (var j = 0; j < bs.length; j++) m = Math.max(m, schnitt(as[i], bs[j])); return m; }
      function kastenListe(k, s) {
        if (/^inline($|\s)/.test(s.display)) { var l = Array.prototype.filter.call(k.getClientRects(), function (q) { return q.width >= 0.5 && q.height >= 0.5; }); if (l.length) return l; }
        return [k.getBoundingClientRect()];
      }
      var blaetter = [];
      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (e) {
        if (e.closest('svg, pre') || !sichtbar(e) || stapel(e)) return;
        var t = textRect(e); if (!t) return;
        var s = cs(e); if (parseFloat(s.opacity) < 0.05) return;
        var lhp = parseFloat(s.lineHeight), tv = lhp ? Math.max(0, (t.zeile - lhp) / 2) : 0;
        blaetter.push({ e: e, t: { left: t.left, right: t.right, top: t.top + tv, bottom: t.bottom - tv }, z: t.zeilen.map(function (q) { return { left: q.left, right: q.right, top: q.top + tv, bottom: q.bottom - tv }; }), b: e.getBoundingClientRect(), s: s });
      });
      var gemeldet = typeof WeakSet === 'function' ? new WeakSet() : { add: function () {}, has: function () { return false; } };

      blaetter.forEach(function (x) {
        if (x.s.textOverflow === 'ellipsis' || /hidden|clip/.test(x.s.overflowX + ' ' + x.s.overflowY)) return;
        var b = x.b, t = x.t, ueber = Math.max(t.right - b.right, b.left - t.left, t.bottom - b.bottom, b.top - t.top);
        if (ueber <= 1) return;
        var raus = { left: Math.min(t.left, b.left), top: Math.min(t.top, b.top), right: Math.max(t.right, b.right), bottom: Math.max(t.bottom, b.bottom) };
        raus = sichtbarerTeil(x.e, raus); if (!raus) return;
        for (var i = 0; i < blaetter.length; i++) {
          var y = blaetter[i]; if (y === x || x.e.contains(y.e) || y.e.contains(x.e)) continue;
          var k = schnittListe([raus], y.z); if (k <= 1 || schnittListe([b], y.z) > 1) continue;
          if (gemeldet.has(x.e)) return; gemeldet.add(x.e);
          v('A12', x.e, 'text runs ' + r1(ueber) + 'px out of its box into "' + (y.e.textContent || '').trim().slice(0, 24) + '" (' + loc(y.e).split(' ')[0] + ')', 'text stays in its box, nothing runs into anything', 'min-width: 0 + wrapping (overflow-wrap: anywhere) or an ellipsis; fixed width/nowrap only for guaranteed short content (digits); deliberate stack: data-k-stack');
          return;
        }
      });

      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (p) {
        if (p.children.length < 2 || p.closest('svg, pre') || stapel(p) || !sichtbar(p)) return;
        var kids = Array.prototype.filter.call(p.children, function (k) {
          if (!sichtbar(k) || stapel(k)) return false;
          var s = cs(k); if (/absolute|fixed|sticky/.test(s.position) || s.display === 'contents' || parseFloat(s.opacity) < 0.05) return false;
          if (s.float !== 'none' || s.transform !== 'none' && s.transform) return false;
          var r = k.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
          return (k.textContent || '').trim() || k.querySelector('svg, img, picture, canvas, video') || /^(svg|IMG|PICTURE|CANVAS|VIDEO)$/.test(k.tagName);
        });
        for (var i = 0; i < kids.length; i++) for (var j = i + 1; j < kids.length; j++) {
          var k = schnittListe(kastenListe(kids[i], cs(kids[i])), kastenListe(kids[j], cs(kids[j])));
          if (k > 1 && !gemeldet.has(kids[j])) { gemeldet.add(kids[j]); v('A12', kids[j], 'overlaps sibling ' + loc(kids[i]).split(' ')[0] + ' by ' + r1(k) + 'px', 'siblings in flow do not touch', 'gap instead of a negative margin, min-height instead of a fixed height; deliberate stack (avatars, card fan): data-k-stack'); return; }
        }
      });
    })();

    var TBZ = C.tabellen_zellen;
    if (TBZ) (function () {
      var gesehen = {};
      Array.prototype.forEach.call(document.querySelectorAll(TBZ.selektor || 'tbody td, tbody th'), function (z) {
        if (kat(z, 'beschriftung') || (NUR && !imBereich(z)) || !sichtbar(z) || cs(z).display !== 'table-cell' || z.colSpan > 1 || z.closest(TBZ.ohne || '.k-dtable__empty,.k-dtable__load')) return;
        var ts = teile(z).filter(function (t) { return t.art !== 'objekt' || t.r.height <= 32; }); if (ts.length < 2) return;
        var n = zeilenZahl(ts); if (n < 2) return;
        var tab = z.closest('table'), daten = tab && tab.matches(TBZ.daten || '.k-dtable');
        var haupt = daten && (z.cellIndex === 0 || z.querySelector('.k-dtable__main,.k-dtable__text') || z.classList.contains('k-dtable__primary'));
        if (haupt && n <= 2) return;
        var key = sig(tab || z) + '|' + z.cellIndex + '|' + n; if (gesehen[key]) return; gesehen[key] = 1;
        v('TB1', z, 'cell with ' + n + ' lines' + (ts.some(function (t) { return t.art === 'icon'; }) ? ' (icon above text?)' : ''), haupt ? 'main cell ≤ 2 lines (title + one secondary line)' : '1 line per cell, icon left of the text', 'icon inline on the left (display:inline-flex; gap var(--icon-gap)), drop extra text or move it into its own column/footnote; wider column or shorter text instead of wrapping', 'TB1|' + key);
      });
    })();

    (function () {
      var TY = C.typo || {}, fak = TY.mehrzeilig_faktor_max, ab = TY.mehrzeilig_ab_px || 30; if (!fak) return;
      var gesehen = {};
      Array.prototype.forEach.call(document.querySelectorAll(TY.kopf_selektor || 'h1,h2,h3,h4,.k-h1,.k-h2,.k-h3,.k-display'), function (h) {
        if (kat(h, 'beschriftung') || (NUR && !imBereich(h)) || !sichtbar(h) || inGrafik(h)) return;
        var st = cs(h), fs = px(st.fontSize), lh = st.lineHeight === 'normal' ? fs * 1.2 : px(st.lineHeight);
        var ts = teile(h).filter(function (t) { return t.art === 'text'; }); if (zeilenZahl(ts) < 2) return;
        var grenze = Infinity, rolle = '';

        if (W >= 1024 && !document.querySelector('link[data-pruef-stress]')) (TY.rollen || []).forEach(function (r) { if (r && r.size === fs && (!r.weight || r.weight === px(st.fontWeight)) && /head/.test(r.font || 'head')) { var g = r.lineHeight_mehrzeilig || r.lineHeight; if (g && (rolle === '' || g > grenze)) { grenze = g; rolle = r.name; } } });
        if (fs >= ab) { var f = Math.floor(fs * fak); if (f < grenze) { grenze = f; rolle = (rolle ? rolle + ', ' : '') + '≤ ' + fak + ' × ' + fs; } }
        if (!(lh > grenze + 0.5)) return;
        var key = fs + '|' + lh; if (gesehen[key]) return; gesehen[key] = 1;
        v('T5', h, 'multi-line head ' + fs + '/' + r1(lh) + ' (' + r1(lh / fs) + ')', 'line height ≤ ' + grenze + 'px (' + rolle + ')', 'use the role’s line-height token (--lh-*), no own line-height; title → lead gap via --head-gap-h2', 'T5|' + key);
      });
    })();

    var SHOW = SLB.showcase_muster || [], ivl = SLB.intervall_ms || null;
    Array.prototype.forEach.call(document.querySelectorAll('[role=tablist]'), function (tl) {
      var sec = sekVon(tl); if (!sec || inhaltS.indexOf(sec) < 0 || !sichtbar(tl)) return;
      var tabs = Array.prototype.filter.call(tl.querySelectorAll('[role=tab]'), function (t) { return sichtbar(t); }); if (tabs.length < 2) return;
      var panels = [];
      tabs.forEach(function (t) { var id = t.getAttribute('aria-controls'), p = id && document.getElementById(id); if (p && panels.indexOf(p) < 0) panels.push(p); });
      var mitGrafik = panels.some(function (p) { return p.querySelector(GQ); }) || SHOW.indexOf(musterVon(sec)) >= 0;
      if (TB.gleich_jaccard_min && panels.length >= 2) {
        var st = panels.map(function (p) { return struktur(p, 0); }), wm = panels.map(function (p) { return wortMenge(p.textContent); });
        var paar = null;
        for (var i = 0; i < panels.length && !paar; i++) for (var j = i + 1; j < panels.length; j++) { var jq = jaccard(wm[i], wm[j]); if (st[i] === st[j] && jq >= TB.gleich_jaccard_min) { paar = [i, j, jq]; break; } }
        if (paar) v('V3', panels[paar[1]], 'Tab-Panels "' + kurz(tabs[paar[0]] ? tabs[paar[0]].textContent : '', 16) + '" and "' + kurz(tabs[paar[1]] ? tabs[paar[1]].textContent : '', 16) + '" built the same, text ' + Math.round(paar[2] * 100) + ' % identical', 'each panel shows its own picture (panels with the same structure and text show the reader nothing new)', 'build each tab’s own scene: another layout in the window, other data, another result – not the same graphic with a new title');
      }
      if (!ivl || !mitGrafik) return;
      var auto = tl.closest('[data-autoplay]'); if (auto && !sec.contains(auto) && auto !== sec) auto = null;
      if (!auto) auto = tl.querySelector('[data-autoplay]');

      var tour = SHOW.indexOf(musterVon(sec)) >= 0;
      if (auto && /^(aus|off|false|0)$/i.test(auto.getAttribute('data-autoplay') || '')) return;
      if (!auto) { (tour ? v : hw)('M5', tl, 'tab group with ' + tabs.length + ' tabs does not play by itself', tour ? 'a tour of equal views plays by itself (interval from selbstlauf.intervall_ms), progress visible, pause on hover/focus' : 'autoplay only when the tabs are a tour of equal views', tour ? 'data-autoplay="' + (SLB.standard_ms || (Array.isArray(ivl) ? ivl[0] : ivl)) + '" and [data-progress] in the active tab (DESIGN.md §7.9); if the tabs are a reader’s choice: data-autoplay="aus"' : 'tour → data-autoplay with progress; reader’s choice or reading text → leave it or data-autoplay="aus"'); return; }
      var ms = parseFloat(auto.getAttribute('data-autoplay')), minMs = SLB.min_ms || ivl[0] || 5000;
      var leseW = panels.reduce(function (m, p) { return Math.max(m, TXE.filter(function (t) { return !t.gr && p.contains(t.el); }).reduce(function (a, t) { return a + woerter(t.txt); }, 0)); }, 0);
      var lese = Math.max(minMs, (SLB.lesezeit_grund_ms || 3000) + (SLB.lesezeit_je_wort_ms || 250) * leseW);
      if (ms && ms < minMs) (tour ? v : hw)('M5', tl, 'autoplay interval ' + ms + ' ms', '≥ ' + minMs + ' ms (selbstlauf.quelle)', 'data-autoplay="' + (SLB.standard_ms || (Array.isArray(ivl) ? ivl[0] : ivl)) + '" or longer');
      else if (ms && ms < lese - 1) hw('M5', tl, 'autoplay interval ' + ms + ' ms at ' + leseW + ' words of reading text in the longest panel', 'reading time ≈ ' + Math.round(lese / 100) * 100 + ' ms (base time + time per word)', 'lengthen the interval; if the panels carry reading text, better no autoplay (data-autoplay="aus")');
      if (!(tl.querySelector('[data-progress],[role=progressbar],[class*="progress"]') || auto.querySelector('[data-progress],[role=progressbar],[class*="progress"]'))) v('M5', tl, 'autoplay without a visible progress indicator', 'progress bar in the active tab (runs over the interval)', 'a [data-progress] element in the active tab (2 px, --ink, scaleX 0→1 over the interval; no run under reduced motion)');
    });
    if (ivl && SHOW.length) inhaltS.forEach(function (sec) {
      if (SHOW.indexOf(musterVon(sec)) < 0) return;
      Array.prototype.forEach.call(sec.querySelectorAll(SLB.schritte_selektor || '.k-steps,[data-steps]'), function (st) {
        if (!sichtbar(st) || st.closest('[role=tablist]') || st.closest('[data-autoplay]') || st.querySelector('[data-autoplay]')) return;
        v('M5', st, 'step sequence in the showcase does not play by itself', 'steps advance by themselves (interval like tabs, progress visible)', 'mark the step sequence with data-autoplay; active step with a progress bar [data-progress]');
      });
    });

    if (FA.delta_e_max) (function () {
      var deMax = FA.delta_e_max, sysRe = new RegExp(FA.systemdateien || '(tokens|marke-[\\w-]+|brand(?:-[\\w-]+)?|bausteine|components|muster|sections|katalog|catalog)\\.css(\\?|$)');
      var probe = document.createElement('i'); probe.setAttribute('data-pruef-palette', ''); probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; document.body.appendChild(probe);
      var pal = [], seenP = {};
      function add(c) { if (!c || c[3] < 0.02) return; var k = Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + Math.round(c[3] * 100); if (seenP[k]) return; seenP[k] = 1; pal.push(c); }
      function aufl(val) { probe.style.color = ''; probe.style.color = val; if (!probe.style.color) return; add(farbe(getComputedStyle(probe).color)); }
      var RE_F = /color-mix\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|(?:rgba?|hsla?|color|oklch|oklab|lab|lch)\([^()]*\)|#[0-9a-fA-F]{3,8}\b|var\(--[\w-]+(?:\s*,(?:[^()]|\([^()]*\))*)?\)|\b(?:white|black)\b/g;
      var sysGrad = [], fremdGrad = [];

      var PROP = { 'Text': ['color'], 'surface': ['background-color', 'background'], 'border': ['border-color', 'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color'], 'SVG fill': ['fill'], 'SVG stroke': ['stroke'] };
      var ERBT = { 'Text': 1, 'SVG fill': 1, 'SVG stroke': 1 }, HERK = {};
      Object.keys(PROP).forEach(function (k) { HERK[k] = []; });
      function lauf(rs, sys) { Array.prototype.forEach.call(rs, function (r) {
        if (r.style && r.selectorText != null) {
          Object.keys(PROP).forEach(function (k) { if (PROP[k].some(function (p) { return r.style.getPropertyValue(p) !== ''; })) HERK[k].push({ sel: r.selectorText, sys: sys }); });
          if (sys) for (var i = 0; i < r.style.length; i++) { var val = r.style.getPropertyValue(r.style[i]); var m = val.match(RE_F); if (m) m.forEach(aufl); }
          if (sys) ['background', 'border', 'border-top', 'border-bottom', 'border-left', 'border-right', 'outline'].forEach(function (p) { var val = r.style.getPropertyValue(p); var m = val && val.match(RE_F); if (m) m.forEach(aufl); });
          var bi = (r.style.getPropertyValue('background-image') || '') + ' ' + (r.style.getPropertyValue('background') || '');

          var bildLeer = Array.prototype.indexOf.call(r.style, 'background-image') >= 0 && r.style.getPropertyValue('background-image') === '';
          if (/gradient\(|var\(/.test(bi) || bildLeer) (sys ? sysGrad : fremdGrad).push(r.selectorText);
        }
        if (r.cssRules && !(r.style && r.selectorText != null)) lauf(r.cssRules, sys);
      }); }
      Array.prototype.forEach.call(document.styleSheets, function (sh) { var rs; try { rs = sh.cssRules; } catch (e) { return; } if (!rs || sh.ownerNode && sh.ownerNode.id === 'pruef-css') return; lauf(rs, sysRe.test(sh.href || '')); });
      add([255, 255, 255, 1]);
      function lin(x) { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
      var LC = new Map();
      function lab(c) { var k = Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]); var l = LC.get(k); if (l) return l; var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]); var x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, y = r * 0.2126 + g * 0.7152 + b * 0.0722, z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883; var f = function (t) { return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; }; l = [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))]; LC.set(k, l); return l; }
      function de(a, b) { var p = lab(a), q = lab(b); return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]) + (p[2] - q[2]) * (p[2] - q[2])); }
      var RC = new Map();
      function pruefF(c, bg) {
        var key = c.map(function (x) { return Math.round(x * 100) / 100; }).join(',') + '|' + bg.slice(0, 3).map(Math.round).join(',');
        if (RC.has(key)) return RC.get(key);
        var best = 1e9, bestC = null, res = null;
        var cc = c[3] < 0.999 ? blend(c, bg) : c;
        for (var i = 0; i < pal.length && best > deMax; i++) {
          var p = pal[i], d;
          if (c[3] < 0.999) { d = de(c, p); if (d < best) { best = d; bestC = p; } }
          d = de(cc, p[3] < 0.999 ? blend(p, bg) : p); if (d < best) { best = d; bestC = p; }
        }
        if (best > deMax) res = { d: best, n: bestC };
        RC.set(key, res); return res;
      }
      function vomSystemF(el, art) {
        var re = new RegExp('(^|;)\\s*(' + PROP[art].join('|') + ')\\s*:');
        for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
          if (re.test(e.getAttribute('style') || '')) return false;
          var sysT = false, fremdT = false;
          HERK[art].forEach(function (h) { if (sysT && fremdT) return; var m = false; try { m = e.matches(h.sel); } catch (x) {} if (m) { if (h.sys) sysT = true; else fremdT = true; } });
          if (fremdT) return false;
          if (sysT) return true;
          if (art.indexOf('SVG') === 0 && e.hasAttribute(art === 'SVG fill' ? 'fill' : 'stroke')) return false;
          if (!ERBT[art]) return false;
        }
        return false;
      }
      function aname(c) { return hex(c) + (c[3] < 0.999 ? ' ' + Math.round(c[3] * 100) + ' %' : ''); }
      var neutralMax = FA.neutral_chroma_max || 16, proSek = new Map();
      function merke(art, el, txt) {
        var sk = sekVon(el), k = (sk ? SEKS.indexOf(sk) : -1) + art, m = proSek.get(k);
        if (!m) { m = { el: el, art: art, liste: [], n: 0 }; proSek.set(k, m); }
        m.n++; if (m.liste.indexOf(txt) < 0) m.liste.push(txt);
      }
      var alle = document.body.getElementsByTagName('*');
      for (var i = 0; i < alle.length; i++) {
        var el = alle[i];
        if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|IMG|CANVAS|VIDEO|IFRAME|PICTURE|SOURCE|BR|defs|clipPath|mask|linearGradient|radialGradient|stop|title|desc|symbol)$/.test(el.tagName)) continue;
        if (el === probe || el.closest('[data-fremdfarbe],defs,mask,clipPath,[data-katalog~="beschriftung"]')) continue;
        if (!sichtbar(el)) continue;
        var s = cs(el), funde = [];
        var istSvg = el instanceof SVGElement;
        if (!istSvg && direktText(el)) funde.push(['Text', farbe(s.color)]);
        if (!istSvg) {
          var bc = farbe(s.backgroundColor); if (bc[3] >= 0.02) funde.push(['surface', bc]);
          var bsl = {};
          ['Top', 'Right', 'Bottom', 'Left'].forEach(function (k) { if (px(s['border' + k + 'Width']) >= 0.5 && !/none|hidden/.test(s['border' + k + 'Style'])) { var c = farbe(s['border' + k + 'Color']); var kk = c.join(','); if (c[3] >= 0.02 && !bsl[kk]) { bsl[kk] = 1; funde.push(['border', c]); } } });
        } else if (/^(path|circle|rect|line|polyline|polygon|ellipse|text|tspan|use)$/.test(el.tagName)) {
          if (s.fill && !/none|url\(/.test(s.fill) && px(s.fillOpacity === '' ? 1 : s.fillOpacity) > 0.02) funde.push(['SVG fill', farbe(s.fill)]);
          if (s.stroke && !/none|url\(/.test(s.stroke) && px(s.strokeWidth) > 0) funde.push(['SVG stroke', farbe(s.stroke)]);
        }
        var bi = istSvg ? 'none' : s.backgroundImage;
        if (bi && /gradient\(/.test(bi)) {
          var stops = stopsAus(bi).filter(function (c) { return c[3] >= 0.02; });
          var bunt = stops.filter(function (c) { return Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) > neutralMax; });
          var vomSystem = !/gradient/.test(el.getAttribute('style') || '') && sysGrad.some(function (sel) { try { return el.matches(sel); } catch (e) { return false; } }) && !fremdGrad.some(function (sel) { try { return el.matches(sel); } catch (e) { return false; } });
          if (QUELLE) vomSystem = bunt.every(function (c) { return !pruefF(c, [255, 255, 255, 1]); });
          if (bunt.length && !vomSystem && FA.verlauf_nur_system !== false) merke('v', el, stops.slice(0, 3).map(aname).join(' → '));
        }
        if (!funde.length) continue;
        var bg = null;
        funde.forEach(function (f) {
          var c = f[1]; if (c[3] < 0.02) return;
          if (!bg) { var hb = hintergrund(f[0] === 'surface' ? (el.parentElement || el) : el); bg = hb.kand[0] || [255, 255, 255, 1]; }
          var r = pruefF(c, bg);
          if (r && !vomSystemF(el, f[0])) merke('f', el, f[0] + ' ' + aname(c) + ' (ΔE ' + Math.round(r.d) + ')');
        });
      }
      probe.remove();
      proSek.forEach(function (m) {
        if (m.art === 'v') v('C2', m.el, m.liste.length + ' own gradient' + (m.liste.length === 1 ? '' : 's') + ': ' + m.liste.slice(0, 3).join('; ') + (m.liste.length > 3 ? ' …' : ''), 'gradients only from tokens/components (measured)', 'remove the gradient: surface --surface-subtle/--page, depth via line + faint shadow; show a "generic AI look" in grey and structure, never in invented colours');
        else v('C2', m.el, m.liste.length + ' colour' + (m.liste.length === 1 ? '' : 's') + ' outside the palette at ' + m.n + ' place' + (m.n === 1 ? '' : 's') + ': ' + m.liste.slice(0, 4).join(', ') + (m.liste.length > 4 ? ' …' : ''), 'ΔE ≤ ' + deMax + ' to token/brand (alpha mixes over the real background included)', 'use a token colour (--ink, --text-body-muted, --surface-subtle, --line; --g-1 … --g-8 only in graphics); foreign colours only when the brief asks – then data-fremdfarbe on the element');
      });
      info.palette = pal.length;
    })();

    var FK = FA.komponenten;
    if (FK && FK.rollen && !REGELN_AUS.C3) (function () {
      var probe = document.createElement('i'); probe.style.cssText = 'position:absolute;width:0;height:0'; document.body.appendChild(probe);
      function lab3(c) { function l(x) { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); } var r = l(c[0]), g = l(c[1]), b = l(c[2]);
        var x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, y = r * 0.2126 + g * 0.7152 + b * 0.0722, z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883;
        function f(t) { return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; } var L = 116 * f(y) - 16, A = 500 * (f(x) - f(y)), B = 200 * (f(y) - f(z));
        return { L: L, C: Math.sqrt(A * A + B * B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 }; }
      var rollen = FK.rollen.map(function (n) { probe.style.color = ''; probe.style.color = 'var(' + n + ')'; var c = farbe(getComputedStyle(probe).color); return c && c[3] > 0.02 ? lab3(c) : null; }).filter(function (x) { return x && x.C >= (FK.chroma_min || 12); });
      probe.remove();
      if (!rollen.length) return;
      var minPx = FK.flaeche_min || 24, cmin = FK.chroma_min || 12, htol = FK.farbton_toleranz || 16, gesehenC = {};
      function hd(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
      var bereich = document.querySelectorAll(FK.selektor || '[data-grafik] *, [class*="k-"]');
      Array.prototype.forEach.call(bereich, function (el) {
        if (el.closest('[data-fremdfarbe],[data-foto],img,picture,video') || katBlock(el) || kat(el, 'beschriftung') || !sichtbar(el)) return;
        var r = el.getBoundingClientRect(); if (r.width < minPx || r.height < minPx) return;
        var s = cs(el), kand = [];
        var bgc = farbe(s.backgroundColor); if (bgc && bgc[3] > 0.25) kand.push(bgc);
        if (s.backgroundImage && /gradient/.test(s.backgroundImage)) (s.backgroundImage.match(/rgba?\([^)]*\)|color\([^)]*\)/g) || []).forEach(function (m) { var c = farbe(m); if (c && c[3] > 0.25) kand.push(c); });
        if (/^(rect|circle|path|ellipse|polygon)$/.test(el.tagName) && s.fill && s.fill !== 'none') { var fc = farbe(s.fill); if (fc && fc[3] > 0.25) kand.push(fc); }
        kand.forEach(function (c) {
          var q = lab3(c); if (q.C < cmin) return;
          if (rollen.some(function (p) { return hd(p.h, q.h) <= htol; })) return;
          var key = sekName(sekVon(el)) + '|' + Math.round(q.h / 10); if (gesehenC[key]) return; gesehenC[key] = 1;
          v('C3', el, 'surface ' + Math.round(r.width) + '×' + Math.round(r.height) + ' in ' + hex(c) + ' (hue ' + Math.round(q.h) + '°, no brand tone)', 'hue of a brand role (accent, art tones, paper) or neutral', 'categorical colours from --tone-1…5, tints as color-mix(tone N %, surface); status/terminal colours only as small marks for real states', 'C3|' + key);
        });
      });
    })();

    if (!REGELN_AUS.M9) (function () {
      var n = 0;
      Array.prototype.forEach.call(document.querySelectorAll('[data-k-play] [data-reveal]'), function (el) {
        if (n > 6 || katBlock(el)) return; var s9 = cs(el); if (!/opacity|all/.test(s9.transitionProperty) && s9.animationName === 'none') return;
        if (!/opacity|all/.test(s9.transitionProperty)) return;
        var r = el.getBoundingClientRect(), p = el.parentElement; if (!p || r.width < 8) return;
        var ueber = Array.prototype.some.call(p.children, function (g) { if (g === el || !sichtbar(g)) return false; var q = g.getBoundingClientRect(); var w = Math.min(q.right, r.right) - Math.max(q.left, r.left), h = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top); return w > 2 && h > 2; });
        if (ueber) { n++; hw('M9', el, 'overlapping part fades in via opacity (' + loc(el) + ')', 'never move overlapping parts with opacity < 1', 'opaque wipe (clip-path) or ring/scale; mark the group with [data-ueberlapp] (base.css)'); }
      });
      Array.prototype.forEach.call(document.querySelectorAll('path,line,polyline,circle,ellipse,rect'), function (el) {
        var s9 = cs(el); if (!s9.strokeDasharray || s9.strokeDasharray === 'none') return;
        var bewegt = s9.animationName !== 'none' || /stroke-dash|all/.test(s9.transitionProperty); if (!bewegt) return;
        var nl = !el.hasAttribute('pathLength'), ns = s9.vectorEffect === 'non-scaling-stroke';
        if (nl || ns) hw('M9', el, 'line drawing ' + (nl ? 'without pathLength' : '') + (nl && ns ? ' and ' : '') + (ns ? 'on non-scaling-stroke' : '') + ' (' + loc(el) + ')', 'one continuous line: pathLength="1", dasharray 1, dashoffset 1 → 0, without non-scaling-stroke – or a wipe over the svg box', '[data-k-draw] on the path (base.css), no hold points in the keyframes');
      });
    })();

    if (!REGELN_AUS.M10 && !SCHNELL && document.getAnimations) (function () {
      var je = new Map(), n10 = 0, pc = document.getElementById('pruef-css'), pcAn = pc && !pc.disabled;
      if (pcAn) pc.disabled = true; void document.body.offsetHeight;
      document.getAnimations().forEach(function (a) {
        var eff = a.effect, t = eff && eff.target; if (!t || !t.getBoundingClientRect || !eff.getKeyframes) return;
        var props = {}; eff.getKeyframes().forEach(function (k) { Object.keys(k).forEach(function (p) { props[p] = 1; }); });
        if (!(props.opacity || props.translate || props.transform)) return;
        (je.get(t) || je.set(t, []).get(t)).push(a);
      });
      function ty(s) { var y = 0, t = s.translate; if (t && t !== 'none') y += parseFloat(t.split(' ')[1] || '0') || 0;
        var q = s.transform && s.transform.match(/matrix(3d)?\(([^)]+)\)/); if (q) { var w = q[2].split(',').map(parseFloat); y += q[1] ? w[13] : w[5]; } return y; }
      function wechsel(r, tol) { var d = 0, last = 0; for (var i = 1; i < r.length; i++) { var x = r[i] - r[i - 1]; if (Math.abs(x) <= tol) continue; var sg = x > 0 ? 1 : -1; if (last && sg !== last) d++; last = sg; } return d; }
      je.forEach(function (anis, el) {
        if (n10 > 12 || !sichtbar(el)) return;
        var endlich = anis.filter(function (a) { var t = a.effect.getTiming(); return t.iterations !== Infinity && a.currentTime !== null; });
        var endlos = anis.filter(function (a) { return a.effect.getTiming().iterations === Infinity; });
        if (!endlich.length) return;
        if (endlos.length) { n10++; v('M10', el, 'entrance and endless animation on the same element (' + endlich.map(function (a) { return a.animationName || 'animate'; }).join(', ') + ' + ' + endlos.map(function (a) { return a.animationName || 'animate'; }).join(', ') + ')', 'one trigger per element: entrance once, loop on its own element/::before', 'move the loop to a child or ::before, or drop it', 'M10b|' + sig(el)); return; }
        var ende = 0, alt = endlich.map(function (a) { var c = a.effect.getComputedTiming(); ende = Math.max(ende, (c.endTime || 0)); return a.currentTime; });
        if (ende < 30) return;
        var op = [], ys = [];
        for (var k = 0; k <= 16; k++) { endlich.forEach(function (a) { a.currentTime = ende * k / 16; }); var s = getComputedStyle(el); op.push(parseFloat(s.opacity)); ys.push(ty(s)); }
        endlich.forEach(function (a, i) { a.currentTime = alt[i]; });
        var wo = wechsel(op, 0.02), wy = wechsel(ys, 0.5);
        if (wo > 1 || wy > 1) { n10++; v('M10', el, 'entrance flickers: ' + (wo > 1 ? 'opacity ' + op.map(function (x) { return Math.round(x * 100) / 100; }).join('→') : 'offset changes ' + wy + '× direction') + ' (' + endlich.map(function (a) { return a.animationName || 'animate'; }).join(', ') + ')', 'opacity and offset run in one direction (at most 1 change, e.g. an overshoot)', 'keyframes only from → to (no intermediate steps that go back); start state via CSS from the first frame, one trigger per element', 'M10|' + sig(el)); }
      });
      if (pcAn) { pc.disabled = false; void document.body.offsetHeight; }
    })();

    if (!REGELN_AUS.Z1) (function () {
      var nz = 0;
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (g) {
        if (nz > 12 || g.children.length < 4) return; var sg = cs(g); if (sg.display !== 'grid' && sg.display !== 'inline-grid') return;
        var kids = Array.prototype.filter.call(g.children, function (c) { var s = cs(c); return s.display !== 'none' && s.position !== 'absolute' && c.getBoundingClientRect().width > 0; });
        if (kids.length < 4) return;
        var zeilen = [];
        kids.forEach(function (c) { var r = c.getBoundingClientRect(), z = zeilen.find(function (q) { return Math.abs(q.top - r.top) < 2 && Math.abs(q.bottom - r.bottom) < 2; }); if (!z) zeilen.push(z = { top: r.top, bottom: r.bottom, z: [] }); z.z.push({ c: c, r: r, s: cs(c) }); });
        if (zeilen.length < 2 || zeilen.every(function (z) { return z.z.length < 2; })) return;
        ['Top', 'Bottom'].forEach(function (seite) {
          var mitLinie = 0, fund = null;
          zeilen.forEach(function (z) {
            if (z.z.length < 2) return;
            var hat = z.z.map(function (x) { return parseFloat(x.s['border' + seite + 'Width']) > 0 && x.s['border' + seite + 'Style'] !== 'none' && x.s['border' + seite + 'Color'] !== 'rgba(0, 0, 0, 0)'; });
            var nl = hat.filter(Boolean).length; if (!nl) return; mitLinie++;
            if (nl < hat.length && !fund) { var ohne = z.z[hat.indexOf(false)]; fund = { el: ohne.c, ist: nl + ' of ' + hat.length + ' cells of the row draw the line (' + (seite === 'Top' ? 'top' : 'bottom') + ') – it does not run across the whole row' }; }
            var xs = z.z.map(function (x) { return x.r; }).sort(function (a, b) { return a.left - b.left; });
            for (var i = 1; i < xs.length && !fund; i++) { var luecke = xs[i].left - xs[i - 1].right; if (luecke > 0.5 && luecke < 32) fund = { el: z.z[0].c, ist: 'line (' + (seite === 'Top' ? 'top' : 'bottom') + ') by ' + Math.round(luecke) + ' px column gap interrupted' }; }
          });
          if (fund && mitLinie >= 2) { nz++; v('Z1', fund.el, fund.ist + ' (' + loc(g) + ')', 'all dividers of a list equally long, continuous across the row', 'line on every cell (dot/icon cells too), cut the last row at the grid instead of counting cells; column-gap 0, spacing as padding in the cells', 'Z1|' + sig(g) + '|' + seite); }
        });
      });
    })();

    var AD = C.adhaerenz || {};
    if (!AD.aus && !QUELLE && !document.querySelector('[data-katalog]:not([data-katalog="beschriftung"])')) (function () {
      var sysRe = new RegExp(AD.systemdateien || FA.systemdateien || '(tokens|marke-[\\w-]+|brand(?:-[\\w-]+)?|bausteine|components|muster|sections|katalog|catalog)\\.css(\\?|$)');
      var ZUST = /::?(hover|focus|focus-visible|focus-within|active|visited|checked|disabled|enabled|placeholder|placeholder-shown|before|after|marker|selection|first-letter|first-line|-webkit-[\w-]+|-moz-[\w-]+)(\([^)]*\))?/g;
      var sysSel = [], seiteSheets = [];
      function sammle(rs) { Array.prototype.forEach.call(rs, function (r) {
        if (r.selectorText != null) listen(r.selectorText).forEach(function (s) { if (/\.(k|m|a|s\d\d)-/.test(s))     { var t = s.replace(ZUST, '').trim(); if (t) sysSel.push(t); } });
        else if (r.cssRules) sammle(r.cssRules);
      }); }
      Array.prototype.forEach.call(document.styleSheets, function (sh) {
        var on = sh.ownerNode; if (on && (on.id === 'pruef-css' || on.id === 'sp-ruhe')) return;
        var rs; try { rs = sh.cssRules; } catch (e) { return; }
        if (sysRe.test(sh.href || '')) sammle(rs); else seiteSheets.push(sh);
      });
      var SC = new Map();
      function vomSystem(el) {
        if (SC.has(el)) return SC.get(el);
        var ok = false;
        for (var i = 0; i < sysSel.length && !ok; i++) { try { ok = el.matches(sysSel[i]); } catch (e) {} }
        SC.set(el, ok); return ok;
      }
      var ERSATZ = { BUTTON: '.k-btn / .k-icon-btn (docs/button.md)', INPUT: '.k-input, .k-check, .k-switch, .k-range (docs/form.md)', SELECT: '.k-select (docs/form.md)', TEXTAREA: '.k-textarea (docs/form.md)', TABLE: '.k-table in .k-table-wrap (docs/table.md)', TAB: '.k-tabs with .k-tab/.k-tabpanel (docs/disclosure.md)', AKK: '.k-accordion (docs/disclosure.md)' };
      var roh = {};
      function merkeRoh(art, el, txt) { var m = roh[art] || (roh[art] = { el: el, n: 0, bsp: [] }); m.n++; if (m.bsp.length < 3) m.bsp.push(txt); }
      Array.prototype.forEach.call(document.body.querySelectorAll('button,input,select,textarea,table,[role=tab],[role=tablist],[role=tabpanel],details,summary,[aria-expanded][aria-controls]'), function (el) {
        if (el.closest('[data-fremd],[aria-hidden="true"]') || (el.tagName === 'INPUT' && /^(hidden)$/i.test(el.type)) || !sichtbar(el)) return;
        if (vomSystem(el)) return;
        var art = /^(BUTTON|INPUT|SELECT|TEXTAREA|TABLE)$/.test(el.tagName) && !el.getAttribute('role') ? el.tagName
          : /^tab/.test(el.getAttribute('role') || '') ? 'TAB' : (/^(DETAILS|SUMMARY)$/.test(el.tagName) || el.hasAttribute('aria-expanded')) ? 'AKK' : el.tagName;
        if (!ERSATZ[art]) return;
        merkeRoh(art, el, '<' + el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? ' class="' + kurz(el.className, 24) + '"' : '') + (el.getAttribute('role') ? ' role=' + el.getAttribute('role') : '') + '>');
      });
      Object.keys(roh).forEach(function (art) {
        var m = roh[art], name = { TAB: 'Tab-Markup', AKK: 'Akkordeon-Markup' }[art] || '<' + art.toLowerCase() + '>';
        v('B1', m.el, m.n + '× raw ' + name + ' without a component class: ' + m.bsp.join(', '), 'use components only', 'replace with ' + ERSATZ[art] + ' – never rebuild components', 'B1|roh|' + art);
      });

      var hexRe = /#[0-9a-fA-F]{3,8}\b/g, hx = { n: 0, el: null, bsp: [] };
      Array.prototype.forEach.call(document.body.querySelectorAll('[style]'), function (el) {
        var m = (el.getAttribute('style') || '').match(hexRe); if (!m || el.closest('[data-fremdfarbe]')) return;
        hx.n++; hx.el = hx.el || el; m.forEach(function (h) { if (hx.bsp.indexOf(h) < 0 && hx.bsp.length < 4) hx.bsp.push(h); });
      });
      if (hx.n) v('B1', hx.el, hx.n + '× hex colour in a style attribute (' + hx.bsp.join(', ') + ')', 'colours only as tokens', 'use var(--…) from tokens.css/the brand file (e.g. --ink, --text-muted, --surface-subtle, --g-1…--g-8 in graphics)', 'B1|hexinline');

      var ab = C.abstand || {}, skala = [0].concat(ab.skala || [], ab.mikro_unter_12_erlaubt || []);
      var SP = /^(margin|padding|gap|row-gap|column-gap)(-|$)/, hs = [], aus = {};

      var SPR = AD.rohe_stufen === false ? null : /^(gap|row-gap|column-gap|padding|margin|width|height|min-width|min-height|max-width|max-height|inset|top|right|bottom|left|grid-template-columns|grid-template-rows|grid-auto-rows|flex-basis)(-|$)/;
      var roh = {}, rohN = 0;
      function rohFam(p) { return /gap/.test(p) ? 'gap' : /^padding/.test(p) ? 'padding' : /^margin/.test(p) ? 'margin' : /height|grid-template-rows|grid-auto-rows/.test(p) ? 'height' : /^(inset|top|right|bottom|left)/.test(p) ? 'margin' : 'width'; }
      function rohDecl(sel, txt) {
        if (!SPR) return;
        String(txt).split(';').forEach(function (d) {
          var i = d.indexOf(':'); if (i < 0) return;
          var p = d.slice(0, i).trim().toLowerCase(), val = d.slice(i + 1);
          if (!SPR.test(p)) return;
          var m = val.match(/var\(\s*--sp-[\w-]+\s*\)/g); if (!m) return;
          var f = rohFam(p); roh[f] = roh[f] || { n: 0, bsp: [] }; roh[f].n += m.length; rohN += m.length;
          if (roh[f].bsp.length < 3) roh[f].bsp.push(sel + ' {' + p + ': ' + m[0].replace(/\s+/g, '') + '}');
        });
      }
      function lauf(rs) { Array.prototype.forEach.call(rs, function (r) {
        if (r.style && r.selectorText != null) {
          rohDecl(r.selectorText.slice(0, 40), r.style.cssText);
          for (var i = 0; i < r.style.length; i++) {
            var p = r.style[i], val = r.style.getPropertyValue(p);
            (val.match(hexRe) || []).forEach(function (h) { if (hs.indexOf(h) < 0) hs.push(h); });
            if (SP.test(p) && skala.length > 1) (val.match(/-?\d*\.?\d+px/g) || []).forEach(function (x) { var n = Math.abs(parseFloat(x)); if (!skala.some(function (s) { return Math.abs(s - n) < 0.5; })) { var k = n + 'px'; (aus[k] = aus[k] || []).length < 2 && aus[k].push(r.selectorText + ' {' + p + '}'); } });
          }
        } else if (r.cssRules) lauf(r.cssRules);
      }); }
      var qn = [];
      seiteSheets.forEach(function (sh) { var vor = hs.length; lauf(sh.cssRules); if (hs.length > vor) qn.push(sh.href ? sh.href.split('/').pop() : '<style>'); });
      if (hs.length) v('B1', null, hs.length + ' Hex-Farbe' + (hs.length === 1 ? '' : 'n') + ' in page CSS (' + qn.join(', ') + '): ' + hs.slice(0, 5).join(', ') + (hs.length > 5 ? ' …' : ''), 'colours only as tokens', 'replace hex with var(--…); new brand colours belong in the brand file, never in page CSS', 'B1|hexstyle');
      Array.prototype.forEach.call(document.querySelectorAll('[style*="--sp-"]'), function (e) { if (!e.closest('[data-katalog]')) rohDecl(loc(e).split(' ')[0] + '[style]', e.getAttribute('style')); });
      var ROLLE = AD.rollen_hinweis || { gap: '--g-item-gap (equal parts), --g-stack (blocks), --g-row-gap (parts of a row), --g-icon-gap/--icon-gap (icon → text); page: --gap-grid, --gap-tight, --card-gap, --gap-split', padding: '--g-pad (panel/tile/card in a graphic), --win-inset (window), --g-chip-pad-x/-y, --g-pill-pad-x (chip, pill), --row-pad-min (row), --g-indent (indent); page: --card-pad*, --stage-pad', margin: '--g-stack (block spacing), --g-indent; page: --head-gap, --stack-actions, --head-to-content', height: '--g-btn-h, --g-field-h, --g-tile(-lg), --g-bar-h, --g-track-h, --g-knob, --g-chart-h, --dot', width: '--g-col-xs/-sm/-md/-lg/-side/-panel, --g-tile(-lg), --measure-*' };
      Object.keys(roh).forEach(function (f) { v('B1', null, roh[f].n + '× raw scale step var(--sp-…) for ' + f + ' in page CSS: ' + roh[f].bsp.join(', '), 'role token instead of a scale step (the library may use the scale, pages may not)', 'use a role token: ' + (ROLLE[f] || ROLLE.width) + ' – if a role is missing, it belongs in rules/tokens.css §13, not in page CSS', 'B1|sp|' + f); });
      info.rohe_stufen = rohN;
      var ak = Object.keys(aus);
      if (ak.length) v('B1', null, ak.length + ' px spacing value' + (ak.length === 1 ? '' : 's') + ' off the scale in page CSS: ' + ak.slice(0, 6).map(function (k) { return k + ' (' + aus[k][0] + ')'; }).join(', ') + (ak.length > 6 ? ' …' : ''), 'scale ' + (ab.skala || []).slice(0, 12).join('/') + '… or var(--sp-…)', 'set margin/padding/gap with var(--sp-…) (tokens.css), no free px', 'B1|pxskala');
    })();
    info.splits = splitInfo;

    (function () {
      if (istKatalog()) return;
      var sek = SEKS.filter(function (x) { return !rahmen(x) && !fuss(x) && !katBlock(x) && x.getBoundingClientRect().height > 120; });
      if (!sek.length) return;
      function mu(x) { if (!musterId(x)) return null; var m = x.closest('[data-muster]') || x.querySelector('[data-muster]'); return m; }
      function grund(m) {
        if (m.getAttribute('data-muster-grund')) return true;
        for (var n = m.previousSibling, k = 0; n && k < 4; n = n.previousSibling, k++) { if (n.nodeType === 8 && /grund|reason/i.test(n.nodeValue)) return true; if (n.nodeType === 1) break; }
        for (n = m.firstChild, k = 0; n && k < 6; n = n.nextSibling, k++) if (n.nodeType === 8 && /grund|reason/i.test(n.nodeValue)) return true;
        return false;
      }
      var mm = [], ab = 0;
      sek.forEach(function (x) { var m = mu(x); if (m) { if (mm.indexOf(m) < 0) mm.push(m); } else ab++; });
      info.muster_anteil = { muster: mm.length, abgeleitet: ab, ohne_grund: mm.filter(function (m) { return !grund(m); }).map(function (m) { return (m.id ? '#' + m.id : m.getAttribute('data-muster')); }) };

      var SL = (C.ableitung && C.ableitung.slots) || {};
      info.ableitung = sek.map(function (x) {
        var m = mu(x), roh = (x.closest('[data-muster]') || x.querySelector('[data-muster]') || x), nah = roh.getAttribute('data-abgeleitet') || '';
        var sig = Array.prototype.filter.call(x.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,dt,dd,a,button'), function (e) {
          var t = e.tagName.toLowerCase();
          if ((t === 'a' || t === 'button') && !/(^|\s)k-(btn|cta)/.test(e.getAttribute('class') || '')) return false;
          return !e.closest('[data-grafik],svg,[aria-hidden="true"]');
        }).map(function (e) { return e.tagName.toLowerCase() + (e.classList[0] ? '.' + e.classList[0] : ''); }).join(' ');
        var gleich = Object.keys(SL).filter(function (k) { return SL[k] === sig; });
        return { id: x.id ? '#' + x.id : (roh.id ? '#' + roh.id : ''), form: m ? musterId(x) : 'abgeleitet' + (nah ? ' ≈' + nah : ''), kopie: gleich };
      });
    })();

    (function () {
      var TF = window.__TEXTFIT; if (!TF || !TF.tfCheck) return;
      var res = []; try { res = TF.tfCheck(document, { tfVisible: sichtbar }); } catch (x) { return; }
      res.forEach(function (x) { v(x.tfRule, x.el, x.ist, x.soll, x.fix); });
    })();

    (function () {
      var RE = /^(illustration(en)?|illustrativ(e|es)?( beispiel| example| darstellung)?|illustrative example|symbolbild|beispielhafte darstellung|beispieldarstellung|mock-?up|abbildung ähnlich|beispiel(daten)?)\W*$/i;

      var VW = ((C.grafik && C.grafik.verbotene_woerter) || []).map(function (w) { return String(w).trim().toLowerCase(); }).filter(Boolean);
      var RE0 = RE; RE = { test: function (t) { return RE0.test(t) || VW.indexOf(t.replace(/\W+$/, '').trim().toLowerCase()) >= 0; } };
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (e) {
        if (e.children.length || !sichtbar(e) || katBlock(e) && e.closest('[data-katalog~="beschriftung"]')) return;
        var t = (e.textContent || '').trim();
        if (t.length <= 40 && RE.test(t)) v('V2', e, 'label "' + t + '" on/under a graphic', 'no labelling of mocks', 'remove the badge/line – product mocks are obviously depictions (DESIGN.md head 12)', 'V2k|' + t.toLowerCase());
      });
    })();

    (function () {
      function textLinks(e) {
        var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
        for (var n = w.nextNode(); n; n = w.nextNode()) { if (!sichtbar(n.parentElement)) continue; var r = document.createRange(); r.selectNodeContents(n); var q = r.getClientRects()[0]; if (q && q.width > 0) return q.left; }
        return null;
      }
      function flaeche(e) { var c = farbe(cs(e).backgroundColor); return c[3] > 0.01; }
      var listen = Array.prototype.slice.call(document.querySelectorAll('[role=tablist],ul,ol,.k-accordion'));
      listen.forEach(function (L) {
        if (katBlock(L) && L.closest('[data-katalog~="beschriftung"]')) return;
        if (L.closest('.k-window,.k-card,.k-stage,[data-grafik]') || inGrafik(L)) return;
        var it = Array.prototype.filter.call(L.children, function (k) { return sichtbar(k); });
        if (it.length < 2) return;
        for (var i = 1; i < it.length; i++) if (it[i].getBoundingClientRect().top < it[i - 1].getBoundingClientRect().bottom - 1) return;
        var mitF = it.filter(flaeche);
        if (mitF.length !== 1) return;
        var xs = it.map(textLinks).filter(function (x) { return x != null; });
        if (xs.length < 2) return;
        var mn = Math.min.apply(null, xs), mx = Math.max.apply(null, xs);
        if (mx - mn > 2) { v('X2', mitF[0], 'text starts of the entries ' + r1(mx - mn) + 'px offset', '±2px', 'let the surface hang outward (negative margin = padding), text stays on the column edge', 'X2|' + sig(L)); return; }
        var sec = sekVon(L); if (!sec) return;
        var lr = L.getBoundingClientRect();
        var kopf = Array.prototype.filter.call(sec.querySelectorAll('h1,h2,h3'), function (h) {
          if (L.contains(h) || h.closest('[role=tablist],ul,ol,.k-accordion') || !sichtbar(h) || /center|right|end/.test(cs(h).textAlign)) return false;
          var hr = h.getBoundingClientRect(); return hr.bottom <= lr.top + 1 && hr.right > lr.left && hr.left < lr.right;
        }).pop();
        if (!kopf) return;
        var kx = textLinks(kopf); if (kx == null) return;
        var d = Math.abs(mn - kx);
        if (d > 2 && d <= 40) v('X2', mitF[0], 'entry text ' + r1(mn - kx) + 'px off the head edge', 'text on the column edge (±2px), surface hangs outward', 'on the list container margin-inline: calc(padding × -1) – the highlight surface reaches past the column, text aligns with the head (GRAPHICS.md §21)', 'X2k|' + sig(L));
      });
    })();

    (function () {
      var GRAF = SEL.bewegt;
      function stil(svg) {
        if (svg.classList.contains('k-glyph')) return 'filled';
        if (svg.classList.contains('k-icon')) return 'line';
        var sh = svg.querySelector('path,circle,rect,polygon,polyline,line,ellipse'); if (!sh) return null;
        var c = cs(sh), f = c.fill, st = c.stroke;
        var fOff = !f || f === 'none' || /rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(f), sOn = st && st !== 'none' && px(c.strokeWidth) > 0;
        return (sOn && fOff) ? 'line' : 'filled';
      }
      function fuehrend(k, g0) {
        var svgs = k.querySelectorAll('svg');
        for (var i = 0; i < svgs.length; i++) {
          var g = svgs[i]; if (g.parentElement.closest('svg')) continue;
          if (g.closest(GRAF) !== g0 && !(g0 === null && !g.closest(GRAF))) continue;
          if (g.closest('.k-logo,.k-logo-grid,.k-card__logo,[data-logo],.k-ticker,.k-avatar')) continue;
          var q = g.getBoundingClientRect(); if (q.width < 6 || q.width > 48 || q.height > 48 || !sichtbar(g)) continue;
          return g;
        }
        return null;
      }
      var gesehen = new Set();
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (L) {
        if (/^(svg|path|g|SCRIPT|STYLE)$/i.test(L.tagName) || L.closest('svg')) return;
        if (/^(MAIN|BODY|HTML)$/.test(L.tagName)) return;
        var ks = Array.prototype.filter.call(L.children, function (k) { return !/^(svg|SCRIPT|STYLE|TEMPLATE)$/i.test(k.tagName) && sichtbar(k); });
        if (ks.length < 2 || ks.some(function (k) { return k.tagName === 'SECTION' || k.matches('.m-section,.k-demo,[data-katalog]'); })) return;
        var serie = /^(UL|OL)$/.test(L.tagName) || /list|tablist|menu/.test(L.getAttribute('role') || '') || ks.every(function (k) { return k.tagName === ks[0].tagName && (k.classList[0] || '') === (ks[0].classList[0] || ''); });
        if (!serie) return;
        var g0 = L.closest(GRAF);
        var st = {}, bsp = {};
        ks.forEach(function (k) { var g = fuehrend(k, g0); if (!g) return; var x = stil(g); if (x) { st[x] = (st[x] || 0) + 1; bsp[x] = bsp[x] || g; } });
        if (st['filled'] && st['line'] && !gesehen.has(L)) {
          gesehen.add(L);
          var wenig = st['filled'] <= st['line'] ? 'filled' : 'line';
          v('I2', bsp[wenig], st['line'] + '× line icon and ' + st['filled'] + '× filled icon in one row (' + sig(L) + ')', 'one style per role: lists, UI, functions = line (`.k-icon`, --icon-stroke); filled glyphs only for ticker, avatar, product mark', 'bring all siblings to the same style – usually `.k-glyph` → `.k-icon` (line), or the reverse when the row shows agents/products', 'I2|' + sig(L));
        }
      });
    })();

    (function () {
      var MG = C.bewegung_grafik; if (!MG || !MG.pflicht || SCHNELL) return;
      var mp = MG.min_px || [120, 80];
      var pc = document.getElementById('pruef-css'); if (pc) pc.disabled = true;
      void document.body.offsetHeight;
      var BILD = SEL.bild;
      var ATTR = '[data-reveal],[data-k-cycle],[data-k-type],[data-k-roles],[data-k-gauge],[data-m-router],[data-m-count],[data-k-marquee]';
      var EIG = /^(all|transform|opacity|filter|translate|scale|rotate|clip-path|width|height|max-height|stroke-dashoffset|stroke-dasharray|background-position|mask-position|-webkit-mask-position|inset|top|left)$/;
      function gross(e) { var q = e.getBoundingClientRect(); return q.width >= mp[0] && q.height >= mp[1]; }
      function hatBild(e) {
        if (e.matches(BILD)) return true;
        if (e.querySelector(BILD)) return true;
        return Array.prototype.some.call(e.querySelectorAll('svg'), function (g) { return !g.parentElement.closest('svg') && gross(g); });
      }
      function bewegtEl(e, pseudo) {
        if (!pseudo && (bewegtEl(e, '::before') || bewegtEl(e, '::after'))) return true;
        var s = getComputedStyle(e, pseudo || null);
        if (pseudo && (s.content === 'none' || s.content === 'normal')) return false;
        if (s.animationName && s.animationName !== 'none' && listen(s.animationDuration).some(function (d) { return ms(d) >= 1; })) return true;
        if (s.transitionDuration && s.transitionDuration !== '0s') {
          var tp = listen(s.transitionProperty), td = listen(s.transitionDuration);
          for (var j = 0; j < tp.length; j++) if (EIG.test(tp[j]) && ms(td[j % td.length]) >= 1) return true;
        }
        return false;
      }
      function bewegt(g) {
        if (g.matches(ATTR) || g.querySelector(ATTR) || inSzene(g) || g.querySelector(SZENE)) return true;
        if (bewegtEl(g)) return true;
        var ks = g.getElementsByTagName('*');
        for (var i = 0; i < ks.length && i < 4000; i++) if (bewegtEl(ks[i])) return true;
        return false;
      }
      var ziele = [];
      Array.prototype.forEach.call(document.querySelectorAll('[data-grafik]'), function (g) {
        if (g.parentElement && g.parentElement.closest('[data-grafik]')) return;
        if (sichtbar(g) && gross(g)) ziele.push(g);
      });
      SEKS.forEach(function (sec) {
        if (rahmen(sec) || fuss(sec) || sec.getBoundingClientRect().height <= 120) return;
        var outer = grafikenIn(sec).filter(function (e) { return !/^(IMG|PICTURE)$/.test(e.tagName) && hatBild(e) && gross(e); });
        if (!outer.length) return;
        var fl = function (e) { var q = e.getBoundingClientRect(); return q.width * q.height; };
        var G = outer.reduce(function (a, b) { return fl(b) > fl(a) ? b : a; });
        if (!ziele.some(function (z) { return z === G || z.contains(G) || G.contains(z); })) ziele.push(G);
      });
      ziele.forEach(function (g) {
        if (g.closest('[data-katalog~="beschriftung"]')) return;
        if (!bewegt(g)) { v('M7', g, 'graphic without motion (no transition, no animation, no data-reveal on it or its parts)', 'entrance + idle loop', 'data-k-play on the graphic container, data-reveal on rows/parts; loop from rules/GRAPHICS.md (row cycle, cursor, ticker, arc sweep, growing bars) – tokens only', 'M7|' + sig(g)); return; }

        if (MG.schleife_pflicht && g.matches('[data-grafik]') && !schleife(g)) v('M7', g, 'graphic with entrance only – no idle loop (no endless animation, no cycle/typing/pulse helper)', 'entrance + one loop per scene (bewegung_grafik.schleife_je_szene)', 'loop by scene type from rules/GRAPHICS.md G.1a/§18: list data-k-cycle (fixed order: data-k-walk), document data-k-type, status .k-vdot--live, flow a flowing wire, figure counter/breathing bars – tokens only, pauses off screen, stands still under reduced motion', 'M7s|' + sig(g));
      });
      function schleife(g) {
        var SA = MG.schleife_attribute || '[data-k-cycle],[data-k-type],[data-k-walk],[data-k-marquee],[data-k-tick],[data-k-breathe]';
        try { if (g.matches(SA) || g.querySelector(SA)) return true; } catch (e) {}
        function endlos(e, ps) { var st = getComputedStyle(e, ps || null); if (ps && (st.content === 'none' || st.content === 'normal')) return false; return !!st.animationName && st.animationName !== 'none' && /infinite/.test(st.animationIterationCount || ''); }
        var ks = [g].concat(Array.prototype.slice.call(g.getElementsByTagName('*'), 0, 4000));
        for (var i = 0; i < ks.length; i++) if (endlos(ks[i]) || endlos(ks[i], '::before') || endlos(ks[i], '::after')) return true;
        if (document.getAnimations) return document.getAnimations().some(function (a) { var t = a.effect && a.effect.target, ti = a.effect && a.effect.getTiming ? a.effect.getTiming() : {}; return t && g.contains(t) && ti.iterations === Infinity; });
        return false;
      }
      if (pc) pc.disabled = false;
      void document.body.offsetHeight;
      CSC = new Map(); OP = new Map();
    })();

    if (!SCHNELL && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) && !document.documentElement.classList.contains('k-reduce')) (function () {
      var ruhe = ['pruef-css', 'sp-ruhe'].map(function (id) { return document.getElementById(id); }).filter(function (n) { return n && !n.disabled; });
      ruhe.forEach(function (n) { n.disabled = true; }); void document.body.offsetHeight;
      var weichRe = /^(opacity|transform|translate|scale|rotate|filter|all)$/;
      function weicheAnim(a) {
        if (a.transitionProperty) return weichRe.test(a.transitionProperty);
        try { return a.effect && a.effect.getKeyframes().some(function (k) { return Object.keys(k).some(function (x) { return weichRe.test(x); }); }); } catch (e) { return true; }
      }
      function uebergangDa(el) {
        var c = getComputedStyle(el), dur = c.transitionDuration.split(',').some(function (x) { return parseFloat(x) > 0; });
        return dur && c.transitionProperty.split(',').some(function (x) { return weichRe.test(x.trim()); });
      }
      Array.prototype.forEach.call(document.querySelectorAll('[role=tablist]'), function (tl) {
        if (!sichtbar(tl) || !document.getAnimations) return;
        var tabs = Array.prototype.filter.call(tl.querySelectorAll('[role=tab]'), function (t) { return sichtbar(t); }); if (tabs.length < 2) return;
        var akt = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
        var ziel = tabs.filter(function (t) { return t !== akt; })[0];
        var panel = function (t) { var id = t.getAttribute('aria-controls'); return id ? document.getElementById(id) : null; };
        var pa = panel(akt), pz = panel(ziel); if (!pa || !pz || pa === pz || !sichtbar(pa)) return;
        var vor = document.getAnimations(), ziele = [pa, pz, pa.firstElementChild, pz.firstElementChild];
        ziel.click();
        var neu = document.getAnimations().filter(function (a) { return vor.indexOf(a) < 0 && a.effect && ziele.indexOf(a.effect.target) >= 0 && weicheAnim(a); });
        var weich = neu.length > 0 || (!pa.hidden && getComputedStyle(pa).display !== 'none' && uebergangDa(pa));
        akt.click();
        document.getAnimations().forEach(function (a) { if (vor.indexOf(a) < 0) try { a.finish(); } catch (e) {} });
        if (!weich) v('M6', pz, 'Tab-Wechsel "' + kurz(ziel.textContent, 18) + '" swaps the panel hard (hidden/display without transition)', 'every state change morphs: old panel fades out, new one in (opacity/transform/filter, duration and curve from the tokens)', 'use the component tabs (.k-tabs + .k-tabpanel, disclosure.js cross-fades 500 ms) or use kMotion.show/hide instead of hidden/display in your own script');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-k-cycle]'), function (l) {
        if (!sichtbar(l) || l.children.length < 2) return;
        var cl = l.getAttribute('data-k-cycle-dir') === 'up' ? ['is-up'] : ['is-shift', 'is-go'];
        cl.forEach(function (c) { l.classList.add(c); });
        var ok = uebergangDa(l);
        cl.forEach(function (c) { l.classList.remove(c); });
        if (!ok) v('M6', l, 'cycle list [data-k-cycle] without transition – cards/rows jump on change', 'list slides in --dur-roll with --ease-shift, the leaving row fades out, the new one fades in', 'cycle states .is-shift/.is-go/.is-up apply to every [data-k-cycle] (vignette.css) – no own list without these rules; for stacks data-k-cycle-dir="up"');
      });
      ruhe.forEach(function (n) { n.disabled = false; });
    })();

    (function () {
      var FE = C.fenster || {};
      if (FE.mini_pflicht != null && FE.mini_pflicht !== false) Array.prototype.forEach.call(document.querySelectorAll('.k-window[data-grafik], [data-grafik] .k-window, .k-vtile__card[data-grafik], [data-grafik] .k-vtile__card'), function (w) {
        if (!sichtbar(w) || katBlock(w) || w.closest('.k-mini') || w.querySelector('.k-mini')) return;
        v('B1', w, (w.matches('.k-window') ? '.k-window' : '.k-vtile__card') + ' in a graphic without .k-mini', 'content at mock scale (.k-mini)', 'put the window body in <div class="k-mini"> (rules/GRAPHICS.md §28) – mock text smaller than page text', 'B1m|' + sekName(sekVon(w)));
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-grafik] .k-window--soft'), function (w) {
        if (!sichtbar(w) || katBlock(w) || w.closest('.k-stage--duo')) return;
        var R = fpR(w), unter = Array.prototype.some.call(document.querySelectorAll('.k-window, [data-grafik] svg, [data-grafik] img, [class*="map"], [class*="karte"]'), function (o) {
          if (o === w || w.contains(o) || o.contains(w) || !sichtbar(o)) return false; var c = fpSchnitt(fpR(o), R); return !!c && c.w >= 24 && c.h >= 24 && !!(w.compareDocumentPosition(o) & 2);
        });
        if (!unter) hw('B1', w, '.k-window--soft without an underlying layer (floating shadow on an empty stage)', 'only the front duo window, info panel over a map, overlay', 'drop the shadow (normal .k-window) – rules/GRAPHICS.md §28');
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-grafik] .k-window--mono'), function (w) {
        if (!sichtbar(w) || katBlock(w)) return;
        var sek = sekVon(w) || document.body, paar = Array.prototype.some.call(sek.querySelectorAll('.k-window'), function (o) { return o !== w && !o.matches('.k-window--mono') && sichtbar(o); });
        if (!paar) hw('B1', w, '.k-window--mono without a before/after pair', 'grey dots only for the "before/generic" state', 'normal .k-window or an after window beside it (rules/GRAPHICS.md §24, §28)');
      });
      var PH = /(testbild|platzhalter|placeholder|dummy|lorem|bild folgt|image here)/i;
      Array.prototype.forEach.call(document.querySelectorAll('[data-foto]'), function (f) {
        if (!sichtbar(f) || katBlock(f)) return;
        var medien = f.matches('img,video') ? [f] : Array.prototype.slice.call(f.querySelectorAll('img,video'));
        var quelle = medien.some(function (m) { return !!(m.currentSrc || m.getAttribute('src') || m.getAttribute('poster') || (m.tagName === 'VIDEO' && m.querySelector('source[src]'))); });
        var teile = [f].concat(Array.prototype.slice.call(f.querySelectorAll('*'), 0, 50));
        var bg = teile.some(function (e) { return /url\(/.test(cs(e).backgroundImage || ''); });
        var txt = (f.textContent || '') + ' ' + medien.map(function (m) { return (m.getAttribute('alt') || '') + ' ' + (m.getAttribute('src') || ''); }).join(' ');
        var blur = teile.some(function (e) { return /blur\(\s*[1-9]/.test(cs(e).filter || '') || /blur\(\s*[1-9]/.test(cs(e).backdropFilter || ''); });
        var warum = !quelle && !bg ? 'photo slot without an image source' : PH.test(txt) ? 'photo slot shows placeholder text ("' + kurz((txt.match(PH) || [''])[0], 20) + '")' : blur ? 'photo slot is a blurred block (filter: blur)' : null;
        if (warum) v('V2', f, warum, 'never a placeholder: a real, licensed photo or a drawn scene instead of the photo slot', 'empty slot → [data-grafik] scene (rules/GRAPHICS.md §26a); a photo only when it shows what the text says', 'V2f|' + warum.slice(0, 20));
      });
    })();

    (function () {
      var KI = window.__PRUEF_KOPIE_INDEX, KO = C.kopie || {};
      if (!KI || !KI.eintraege || !window.__pruefSignatur || QUELLE || W < 1024 || KO.aus || istKatalog()) return;
      var schwelle = KO.schwelle || 0.6, minN = KO.min_elemente || 8;
      var BAU = null, BF = KO.baustein_gewicht != null ? KO.baustein_gewicht : 1;
      if (KI.bau && BF < 1) { BAU = {}; KI.bau.forEach(function (h) { BAU[h] = 1; }); }
      var hauptEl = document.querySelector('main');
      var streng = window.__PRUEF_KOPIE === 'streng' || !!(hauptEl && hauptEl.getAttribute('data-kopie') === 'verboten');

      var GER = KI.geruest || {}, gerCache = {};
      function gerVon(id) { if (!id || !GER[id] || KO.geruest_frei === false) return null; if (!gerCache[id]) { var o = {}; GER[id].forEach(function (h) { o[h] = 1; }); gerCache[id] = o; } return gerCache[id]; }

      var DOKU = null; if (KI.doku && KO.doku_frei !== false) { DOKU = {}; KI.doku.forEach(function (h) { DOKU[h] = 1; }); }
      var WG = KO.wortgleich != null ? KO.wortgleich : 0.75;
      function frei(el, art, ger) {
        if (!DOKU) return ger;
        var o = {}, k;
        if (ger) for (k in ger) o[k] = 1;
        if (art === 'grafik') { for (k in DOKU) o[k] = 1; return o; }
        window.__pruefGeruest(el, false).h.forEach(function (h) { if (DOKU[h]) o[h] = 1; });
        return o;
      }
      function bester(sg, art, ger, liste) {
        var b = { j: 0, id: '' };
        (liste || KI.eintraege).forEach(function (x) { if (x.art !== art || x.n < minN) return; var j = window.__pruefAnteil(sg.h, x.h, KI.df || {}, KI.n || KI.eintraege.length, BAU, BF, ger); if (j > b.j) b = { j: j, id: x.quelle + ':' + x.id }; });
        return b;
      }

      var QG = streng && KI.quelle_grafik ? KI.quelle_grafik : null;
      var res = { schwelle: schwelle, streng: streng, abschnitte: [0, 0], grafiken: [0, 0], liste: [] };
      function szeneKommentar(el) {
        for (var n = el.previousSibling, k = 0; n && k < 4; n = n.previousSibling, k++) {
          if (n.nodeType === 3 && !/\S/.test(n.nodeValue)) continue;
          if (n.nodeType === 8 && /(?:Szene|Scene):.*Vignette\s+\S+.*(?:Job passt|job fits)/i.test(n.nodeValue)) return n.nodeValue.trim();
          return null;
        }
        return null;
      }
      function pruef(el, art, slot) {
        if (NUR && !imBereich(el)) return;
        var sg = window.__pruefSignatur(el); if (sg.n < minN) return;
        var mid = art === 'abschnitt' ? musterId(el) : '', ger = gerVon(mid), fr = frei(el, art, ger);
        var b = bester(sg, art, fr), wg = '';
        if (art === 'grafik') {
          var roh = DOKU ? bester(sg, art, null) : b;
          if (roh.j >= WG && roh.j > b.j) { b = roh; wg = ' (identical wording, no doc discount)'; }
          if (QG) { var q = bester(sg, art, fr, QG); if (q.j > b.j) { b = q; wg = ' (reference mock)'; } }
        }
        res[slot][0]++;
        var name = art === 'abschnitt' ? sekName(el) : sekName(sekVon(el)) + ' ' + loc(el).split(' ')[0];
        res.liste.push(name + ' ↔ ' + b.id + ' ' + b.j.toFixed(2) + (ger ? ' (skeleton ' + mid + ' free)' : '') + wg);
        if (b.j < schwelle) return;
        res[slot][1]++;

        var szk = art === 'grafik' && /^bausteine:/.test(b.id) ? szeneKommentar(el) : null;
        if (streng && szk) { hw('KD1', el, 'vignette reused on purpose (' + kurz(szk, 60) + ') – ' + b.id + ' ' + b.j.toFixed(2), 'only for the same content type AND the same statement', 'else compose from primitives (GRAPHICS G.4)'); return; }
        if (streng) v('KD1', el, (art === 'abschnitt' ? 'section' : 'graphic') + ' is a copy of ' + b.id + ' (structural similarity ' + b.j.toFixed(2) + wg + ')', '< ' + schwelle + ' in the no-copy test (own build from tokens, components, grammar and GRAPHICS.md recipes)', (art === 'abschnitt' && ger ? 'the skeleton from docs/' + mid + '.md is free; do not take over demo content and demo graphics beyond it, build for your own content' : 'recompose the section/graphic for your own content – the pattern skeleton from docs/tN.md (with data-muster="tN") is free, demo markup and demo graphics are not'));
      }
      Array.prototype.forEach.call(document.querySelectorAll('section.m-section'), function (e) { if (sichtbar(e)) pruef(e, 'abschnitt', 'abschnitte'); });
      Array.prototype.forEach.call(document.querySelectorAll('[data-grafik]'), function (e) { if (e.parentElement && e.parentElement.closest('[data-grafik]')) return; if (sichtbar(e)) pruef(e, 'grafik', 'grafiken'); });
      info.kopie = res;
    })();

    var FPC = C.fingerabdruck;
    if (FPC && FPC.baender && !REGELN_AUS.FP1) (function () {
      var BB = FPC.baender[W < 768 ? '390' : '1440'] || FPC.baender['1440'], BX = FPC.baender[W < 768 ? '1440' : '390'] || BB;
      var tol = FPC.toleranz || { faktor: 0.1, px: 2 }, nHinweis = FPC.rolle_min_n || 5, nBefund = FPC.rolle_min_n_befund || 10;

      var UNABH = /^(akzente|groessen|zeichen_)/;
      var NURH = new RegExp('^(' + (FPC.nur_hinweis || ['grafik_anteil', 'kopf_objekt']).join('|') + ')');
      if (!BB || !BB.szenen || !BB.szenen.alle) return;
      endzustand();
      var fp = fpRoh(QUELLE ? (FPC.szenen_quelle || '[data-grafik]') : (FPC.szenen_selektor || '[data-grafik]'));
      var hinweise = [], gesehen = {}, FMT_N = {};

      var SZ = [
        ['leer_unten', 'max', 'too empty at the bottom', '', '--empty-max-bottom (Normal --empty-norm-bottom)', 'fade out at the bottom (mask, --fade-len) or move rows up / shorten the frame; never an empty band under the content'],
        ['leer_ueberhang', 'max', 'pinned to the top, empty at the bottom', '', '--empty-max-overhang (Normal --empty-norm-overhang)', 'centre the content vertically, add rows or fade out at the bottom'],
        ['leer_seite', 'max', 'too empty at the side', '', '--empty-max-side (window --empty-max-side-window)', 'frame as wide as the content (narrower) or a second column; a value on the right only if the product would show one there – never invent values, times or status to fill width'],
        ['leer_innen_y', 'max', 'hole between the blocks', '', '--empty-max-gap', 'move blocks together with var(--g-stack)'],
        ['fill', 'beide', 'too full', 'too empty', '--fill-min / --fill-norm-max', 'drop parts, fill the scene or shrink the frame'],
        ['teile', 'max', 'too many parts', '', '--parts-max-vignette / --parts-max-window / --parts-max', 'drop parts (GRAPHICS.md §25), do not shrink'],
        ['teile_je_10000px', 'max', 'too crowded', '', '--density-max', 'fewer parts per area; drop rows/chips'],
        ['akzente', 'max', 'too many accent colours', '', '--accents-max', 'limit to the scene’s graphic roles --g-1…8'],
        ['groessen', 'max', 'too many font sizes', '', '--sizes-max', 'use mock roles (2–3 sizes per scene)'],
        ['spalten_je_100px', 'max', 'too many columns for the width', '', '--cols-per-300-max', 'drop columns or widen the table'],
        ['zeilen_je_liste', 'max', 'too many rows', '', '--rows-max', 'shorten the list, fade the rest']
      ];
      var EL = [
        ['luft_liste', 'min', '', 'rows too tight', '--row-pad-min', 'row height = content + 2 × --row-pad-min'],
        ['luft_tabelle', 'min', '', 'table rows too tight', '--row-pad-min', 'row height = content + 2 × --row-pad-min'],
        ['icon_text', 'beide', 'icon too far from the text', 'icon too close to the text', '--icon-gap', 'gap: var(--icon-gap)'],
        ['zeichen_zelle', 'max', 'cell text too long', '', '--chars-norm-cell', 'phrase it shorter (never abbreviate or translate) or widen the column; a single word never counts'],
        ['zeichen_chip', 'max', 'chip text too long', '', '--chars-norm-chip', 'one or two words per chip'],
        ['zeichen_label', 'max', 'label too long', '', '--chars-norm-label', 'phrase it shorter (never abbreviate or translate); a single word never counts'],
        ['zeichen_titel', 'max', 'mock title too long', '', '--chars-norm-title (Vignette --chars-max-title-vignette)', 'phrase it shorter, one line in the space (never abbreviate or translate)']
      ];
      function grenze(b, seite) { var w = b[seite]; return seite === 'max' ? w * (1 + tol.faktor) + tol.px : w * (1 - tol.faktor) - tol.px; }

      var SPR = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase(), SF = (FPC.sprachfaktor || {})[SPR] || 1;
      function zb(b, k) { return /^zeichen_/.test(k) && SF !== 1 && b ? { n: b.n, min: b.min, max: Math.round(b.max * SF), p10: b.p10, p90: Math.round(b.p90 * SF) } : b; }
      function pruef(el, wo, k, d, B, wert, extrem, hoch, tief, token, fix, ort, BH, BXX) {
        var b = zb(B && B[k], k); if (!b || wert == null || !isFinite(wert)) return;
        var bx = zb(BXX && BXX[k], k); if (bx && UNABH.test(k)) b = { n: b.n, min: Math.min(b.min, bx.min), max: Math.max(b.max, bx.max), p10: b.p10, p90: b.p90 };
        var bh = zb(BH && BH[k], k) || b;
        var exHoch = extrem != null ? extrem.max : wert, exTief = extrem != null ? extrem.min : wert;
        var befund = null;
        if (d !== 'min' && exHoch > grenze(b, 'max')) befund = [hoch, r1(exHoch), '≤ ' + b.max + ' (measured max, band ' + b.p10 + '–' + b.p90 + ')'];
        else if (d !== 'max' && exTief < grenze(b, 'min')) befund = [tief, r1(exTief), '≥ ' + b.min + ' (measured min, band ' + b.p10 + '–' + b.p90 + ')'];

        if (befund && NURH.test(k)) { hinweise.push(wo + ': ' + k + ' ' + befund[1] + ' outside the measured band (' + befund[2] + '; ' + befund[0] + ' – hint only, ' + fix + ')'); return; }
        if (befund) { var key = 'FP1|' + k + '|' + ort; if (gesehen[key]) return; gesehen[key] = 1; (/^zeichen_/.test(k) ? lp : v)('FP1', el, wo + ' ' + k + ' ' + befund[1] + ' – ' + befund[0], befund[2], 'Token ' + token + '; ' + fix, key); return; }
        if (d !== 'min' && wert > bh.p90 + 0.5) hinweise.push(wo + ': ' + k + ' ' + r1(wert) + ' above the normal band ' + bh.p10 + '–' + bh.p90 + ' (' + hoch + ')');
        else if (d !== 'max' && wert < bh.p10 - 0.5) hinweise.push(wo + ': ' + k + ' ' + r1(wert) + ' below the normal band ' + bh.p10 + '–' + bh.p90 + ' (' + tief + ')');
      }
      function med(a) { var s = a.slice().sort(function (x, y) { return x - y; }); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; }
      var szenenPruef = function (z) {
        if (!z.el || kat(z.el, 'beschriftung') || katBlock(z.el)) return;

        var rn = (BB.rollen_n || {})[z.rolle] || 0, rx = (BX.rollen_n || {})[z.rolle] || 0;
        var FMB = z.format && FPC.formate ? (FPC.formate[W < 768 ? '390' : '1440'] || {})[z.format] : null, FMX = z.format && FPC.formate ? (FPC.formate[W < 768 ? '1440' : '390'] || {})[z.format] : null;
        if (z.format) FMT_N[z.format] = (FMT_N[z.format] || 0) + 1;
        var B = FMB ? FMB : rn >= nBefund && BB.szenen[z.rolle] ? BB.szenen[z.rolle] : BB.szenen.alle, BH = rn >= nHinweis && BB.szenen[z.rolle] ? BB.szenen[z.rolle] : BB.szenen.alle;
        var BXr = rx >= nBefund && BX.szenen && BX.szenen[z.rolle] ? BX.szenen[z.rolle] : (BX.szenen || {}).alle;

        var traegt = fp.szenen.some(function (f) { return f.verschachtelt && f.el && z.el.contains(f.el) && f.el !== z.el; });

        if (FMB) { var ALLB = BB.szenen.alle || {}, MB = {}; Object.keys(FMB).forEach(function (k) { MB[k] = FMB[k]; });
          Object.keys(ALLB).forEach(function (k) { if (!/^(leer_|fill)/.test(k)) return; var x = MB[k], y = ALLB[k]; MB[k] = x ? { n: x.n, min: Math.min(x.min, y.min), p10: Math.min(x.p10, y.p10), median: x.median, p90: Math.max(x.p90, y.p90), max: Math.max(x.max, y.max) } : y; });
          B = MB; BH = MB; BXr = FMX ? MB : MB; }

        var SITZ = FPC.sitz_selektor || '.k-card--dark > .k-card__proof';
        var sitzRahmen = false; try { sitzRahmen = z.el.matches(SITZ); } catch (x) {}
        var wo = (FMB ? 'Format ' + z.format + ' (own band)' : z.rolle + (z.format ? ' [' + z.format + ', no own band]' : '')) + ' ' + z.w + '×' + z.h, ort = sig(z.el) + '|' + z.x + '|' + z.y;
        if (z.tab) wo += ' (Tab "' + z.tab + '")';
        var werte = { leer_unten: z.leer.unten, leer_ueberhang: z.leer.ueberhang, leer_seite: z.leer.seite, leer_innen_y: z.leer.innen_y, fill: z.fill, teile: z.n,
          teile_je_10000px: z.n / (z.w * z.h) * 10000, akzente: z.akzente, groessen: z.groessen.length,
          spalten_je_100px: z.tabellen.length ? Math.max.apply(null, z.tabellen.map(function (t) { return t.je100; })) : null,
          zeilen_je_liste: z.listen.length ? Math.max.apply(null, z.listen) : null };

        if (z.ueberlauf.angeschnitten || z.ueberlauf.fade) { werte.leer_unten = null; werte.leer_ueberhang = null; }
        SZ.forEach(function (m) { if (sitzRahmen && /^(leer_|fill)/.test(m[0])) return; if (traegt && (!/^(leer_|fill)/.test(m[0]) || m[0] === 'leer_innen_y')) return;     pruef(z.el, wo, m[0], m[1], B, werte[m[0]], null, m[2], m[3], m[4], m[5], ort, BH, BXr); });
        if (traegt) return;
        var ZM = z.zeichenM || z.zeichen;
        var arr = { luft_liste: z.luft.liste, luft_tabelle: z.luft.tabelle, icon_text: z.iconText, zeichen_zelle: ZM.zelle, zeichen_chip: ZM.chip, zeichen_label: ZM.label, zeichen_titel: ZM.titel };

        var BZ = B, BZH = BH, BZX = BXr;
        if (z.rolle === 'vignette' && (z.listen.length || z.tabellen.length) && FPC.vignette_zeilen_band !== false) { BZ = BB.szenen.alle; BZH = BB.szenen.alle; BZX = (BX.szenen || {}).alle; }

        function proben(Bx, k, nMin, alle) { if (FMB && Bx === B) return B[k] ? B : {};     return Bx && Bx[k] && (Bx[k].n || 0) >= nMin ? Bx : alle; }
        EL.forEach(function (m) { var a = arr[m[0]]; if (!a || !a.length) return; var z1 = /^zeichen_/.test(m[0]), k = m[0];
          pruef(z.el, wo, k, m[1], proben(z1 ? BZ : B, k, nBefund, BB.szenen.alle), med(a), { min: Math.min.apply(null, a), max: Math.max.apply(null, a) }, m[2], m[3], m[4], m[5], ort, proben(z1 ? BZH : BH, k, nHinweis, BB.szenen.alle), proben(z1 ? BZX : BXr, k, nBefund, (BX.szenen || {}).alle)); });
      };
      fp.szenen.forEach(szenenPruef);

      var LPG = (C.leitplanken || {}).grafik || {};
      if (!NUR) {
        var aussen = fp.szenen.filter(function (z) { return !z.verschachtelt && z.el && !katBlock(z.el) && !kat(z.el, 'beschriftung'); });

        var reihenGesehen = new Set();
        aussen = aussen.filter(function (z) {
          var karte = z.el.closest('.k-card, .k-tile, .k-preis, article, li, [data-person]'); if (!karte || !karte.parentElement) return true;
          var p = karte.parentElement, gleich = Array.prototype.filter.call(p.children, function (c) { return c.className === karte.className && c.tagName === karte.tagName; });
          if (gleich.length < 2) return true; if (reihenGesehen.has(p)) return false; reihenGesehen.add(p); return true;
        });
        var fmtJe = aussen.map(function (z) { var f = z.format; if (!f) { var inn = fp.szenen.find(function (q) { return q.verschachtelt && q.format && z.el.contains(q.el); }); f = inn ? inn.format : (z.rolle === 'fenster' ? 'fenster' : 'liste/mock'); } return { z: z, f: f }; });
        var anteilMax = LPG.format_anteil_max != null ? LPG.format_anteil_max : 0.5;
        if (fmtJe.length >= (LPG.format_min_grafiken || 3)) {
          var zaehl = {}; fmtJe.forEach(function (x) { zaehl[x.f] = (zaehl[x.f] || 0) + 1; });
          Object.keys(zaehl).forEach(function (f) { if (zaehl[f] / fmtJe.length > anteilMax) { var els = fmtJe.filter(function (x) { return x.f === f; }).map(function (x) { return x.z.el; });
            lp('GV1', els[0], 'Format "' + f + '" in ' + zaehl[f] + ' of ' + fmtJe.length + ' graphics', '≤ ' + Math.round(anteilMax * 100) + ' % per format', 'each content its native form (GRAPHICS §0.8): calendar, call, ring, chat, panel … – not the same list/card everywhere', 'GV1|' + f, els); } });
        }
      }
      var textMax = LPG.text_anteil_max != null ? LPG.text_anteil_max : 0.6;
      fp.szenen.forEach(function (z) {
        if (z.verschachtelt || !z.el || katBlock(z.el) || kat(z.el, 'beschriftung') || z.w * z.h < 20000) return;
        var tf = 0, A = 0, R = fpR(z.el); A = R.w * R.h;
        var rg = document.createRange(), tw = document.createTreeWalker(z.el, NodeFilter.SHOW_TEXT), t, n = 0, sum = 0;
        var TNAT = LPG.text_nativ || '.k-chat,.k-terminal,.k-feed,.k-doc,.k-notice,.k-toast,blockquote';
        while ((t = tw.nextNode())) { if (!/\S/.test(t.nodeValue) || !sichtbar(t.parentElement) || t.parentElement.closest(TNAT)) continue; var w = t.nodeValue.trim().split(/\s+/).length; n += w; if (w >= 6) sum += w; }

        var anteil = n ? sum / n : 0;
        if (n >= 25 && anteil > textMax) lp('GT1', z.el, 'graphic ' + Math.round(R.w) + '×' + Math.round(R.h) + ': ' + Math.round(anteil * 100) + ' % of the words in sentences (' + sum + '/' + n + ')', '≤ ' + Math.round(textMax * 100) + ' % (a graphic shows, it does not tell)', 'sentences into the section copy; values, names, states, short labels in the graphic', 'GT1|' + sig(z.el));
      });

      var tabListen = Array.prototype.filter.call(document.querySelectorAll('[role=tablist]'), function (tl) { return !katBlock(tl) && (!NUR || imBereich(tl)); });
      var tabsGemessen = 0, tabsUebersprungen = 0, TABZ = [];
      tabListen.forEach(function (tl) {
        var tabs = Array.prototype.filter.call(tl.querySelectorAll('[role=tab]'), sichtbar); if (tabs.length < 2) return;
        var start = tabs.find(function (t) { return t.getAttribute('aria-selected') === 'true'; }) || tabs[0];
        tabs.forEach(function (tb) {
          if (tb === start) return;
          var pid = tb.getAttribute('aria-controls'), panel = pid ? document.getElementById(pid) : null;
          try { tb.click(); } catch (x) {}
          endzustand();
          if (!panel || !sichtbar(panel)) { tabsUebersprungen++; return; }
          tabsGemessen++;
          var fp2 = fpRoh(QUELLE ? (FPC.szenen_quelle || '[data-grafik]') : (FPC.szenen_selektor || '[data-grafik]'));
          fp2.szenen.filter(function (z) { return z.el && panel.contains(z.el); }).forEach(function (z) { z.tab = (tb.textContent || '').trim().slice(0, 24); TABZ.push(z); });
        });
        try { start.click(); } catch (x) {}
        endzustand();
      });
      if (TABZ.length) { fp.szenen = fp.szenen.concat(TABZ); TABZ.forEach(szenenPruef); }
      if (tabsUebersprungen) hinweise.push('Tab-Panels: ' + tabsUebersprungen + ' not measurable (no aria-controls / not visible after click) – check by hand');
      if (tabsGemessen) hinweise.push('Tab-Panels: ' + tabsGemessen + ' hidden panels opened and measured');
      if (Object.keys(FMT_N).length) hinweise.push('formats (own bands from the kit): ' + Object.keys(FMT_N).map(function (k) { return k + ' ' + FMT_N[k] + (FPC.formate && FPC.formate['1440'] && FPC.formate['1440'][k] ? '' : ' (no band → measured band)'); }).join(' · '));
      var BA = BB.abschnitte || {};
      fp.abschnitte.forEach(function (a) {
        if (!a.el || katBlock(a.el) || ZZR.has(a.el)) return;
        var wo = 'section (' + a.art + ')', ort = sekName(a.el);

        var art = BA['pad_oben_' + a.art] && BA['pad_oben_' + a.art].n >= nHinweis ? a.art : null;
        if (art) {
          pruef(a.el, wo, 'pad_oben_' + art, 'beide', BA, a.padOben, null, 'too much air at the top', 'too tight at the top', '--section-y', 'section padding from the pair of the section type', ort);
          pruef(a.el, wo, 'pad_unten_' + art, 'beide', BA, a.padUnten, null, 'too much air at the bottom', 'too tight at the bottom', '--section-y', 'section padding from the pair of the section type', ort);
        }
        pruef(a.el, wo, 'kopf_inhalt', 'beide', BA, a.kopfInhalt, null, 'too much air between head and content', 'head sticks to the content', '--head-to-content', 'head → content from abstand.kopf_zu_inhalt', ort);
        pruef(a.el, wo, 'kopf_objekt', 'max', BA, a.kopfObjekt, null, 'empty space between head and object', '', '--head-to-content', 'object directly under the head (head → content), no empty zone', ort);
        if (a.grafikAnteil > 0) pruef(a.el, wo, 'grafik_anteil', 'beide', BA, a.grafikAnteil, null, 'graphic too dominant', 'graphic too small', '--graphic-share-min / --graphic-share-max', 'as large as the content needs (labels ≥ 12 px, no empty stage)', ort);
        if (a.cpl.length && BA.zeichen_je_zeile && med(a.cpl) > BA.zeichen_je_zeile.p90) hinweise.push(wo + ' ' + ort + ': ' + med(a.cpl) + ' characters per line above the normal band ' + BA.zeichen_je_zeile.p10 + '–' + BA.zeichen_je_zeile.p90);
      });

      var WA = FPC.wahl || {}, wahl = [];
      function liste(o) { return Object.keys(o || {}).map(function (k) { var x = o[k]; return k + ' ' + (Array.isArray(x) ? x.length + '/' + WA.n_seiten + ' (' + x.join(', ') + ')' : x); }).join(' · '); }
      if (!NUR && W >= 1024) {
        var h = fp.seite.hero;
        wahl.push('Hero ' + (h ? h.typ + (h.ticker ? ' + ' + h.ticker + ' above the H1' : ', nothing above the H1') : 'not detected') + ' | measured: ' + liste(WA.hero) + ' | above the H1: ' + liste(WA.ticker));
        var kz = {}; fp.seite.kopf.forEach(function (k) { kz[k] = (kz[k] || 0) + 1; }); var nk = fp.seite.kopf.length || 1;
        wahl.push('head position ' + Object.keys(kz).map(function (k) { return k + ' ' + Math.round(kz[k] / nk * 100) + ' %'; }).join(' · ') + ' | measured: ' + Object.keys(WA.kopf_anteil || {}).map(function (k) { return k + ' ' + Math.round(WA.kopf_anteil[k] * 100) + ' %'; }).join(' · ') + ' (OL includes KG)');
        wahl.push('dark bands ' + fp.seite.dunkel + ' (choice: optional, at most 1, only at a real climax) | measured per page: ' + (WA.dunkle_baender_je_seite || []).join(' ') + '; Splits ' + (fp.seite.splits.join(' ') || 'none') + (fp.seite.splitPaare ? ' (' + fp.seite.splitGespiegelt + ' of ' + fp.seite.splitPaare + ' pairs mirrored)' : '') + ' | measured: ' + (WA.splits_gespiegelt || '–'));
      }
      info.fp1 = { hinweise: hinweise.slice(0, 40), n_hinweise: hinweise.length, wahl: wahl, szenen: fp.szenen.length,

        kennzahlen: fp.szenen.map(function (z) { var sk = z.el ? sekVon(z.el) : null; return (sk ? sekName(sk) + ' ' : '') + z.rolle + ' ' + z.w + '×' + z.h + ' n' + z.n + ' f' + z.fill + ' u' + z.leer.unten + ' o' + z.leer.ueberhang + ' i' + z.leer.innen_y + ' z' + (z.listen.length ? Math.max.apply(null, z.listen) : 0); }) };
    })();

    (function modusRegeln() {
      var MC = C.modus || {};
      if (MC.aus || window.__PRUEF_FP) return;
      var html = document.documentElement, alt = html.getAttribute('data-modus');
      var OBJ = MC.objekt_selektor || '.k-phone, [data-foto], .k-card--media-dark, .k-caption, [data-objekt], video, img, picture, canvas, iframe';
      var KUNST = MC.kunst_selektor || '.k-wash, .k-blobs, [data-kunst]';
      var INSEL = MC.insel_selektor || '.k-on-art, :has(> .k-wash), :has(> .k-blobs), [data-kunst-insel]';
      var PAAR = MC.paar_selektor || '.k-btn, button, [role=button], .k-chip, .k-fchip, .k-badge, .k-tag, .k-toast, .k-glabel, .k-announce__tag, input:not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea';
      var stil = document.createElement('style');
      stil.textContent = '*,*::before,*::after{transition:none!important;animation-play-state:paused!important}';
      document.head.appendChild(stil);
      function setz(m) { html.setAttribute('data-modus', m); void html.offsetHeight; }
      function okl(c) {
        function f(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
        var r = f(c[0]), g = f(c[1]), b = f(c[2]);
        var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        var L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
        return [L, Math.sqrt(A * A + B * B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
      }
      function grundDeckend(el) {
        for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var c = farbe(getComputedStyle(e).backgroundColor); if (c[3] > 0.01) return c[3] >= 0.999; }
        return true;
      }
      function bildGrund(el) {
        for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var s = getComputedStyle(e); if (s.backgroundImage !== 'none' || e.matches('img, video, picture, canvas')) return true; if (farbe(s.backgroundColor)[3] >= 0.999) return false; }
        return false;
      }
      function eff(el) {
        var st = [];
        for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var c = farbe(getComputedStyle(e).backgroundColor); if (c[3] > 0.01) { st.push(c); if (c[3] >= 0.999) break; } }
        var r = [255, 255, 255, 1]; for (var i = st.length - 1; i >= 0; i--) r = blend(st[i], r); return r;
      }
      var kand = Array.prototype.filter.call(document.querySelectorAll('body *'), function (e) {
        if (e.closest('[data-katalog="beschriftung"], [aria-hidden="true"] [aria-hidden="true"]')) return false;
        var r = e.getBoundingClientRect(); return r.width >= 8 && r.height >= 8 && sichtbar(e);
      });
      var flaechen = kand.filter(function (e) { var r = e.getBoundingClientRect(); return r.width * r.height >= 600; });
      var kunstEls = Array.prototype.slice.call(document.querySelectorAll(KUNST));
      var gradEls = kand.filter(function (e) { var r = e.getBoundingClientRect(); return r.width >= 120 && r.height >= 80 && /gradient\(/.test(getComputedStyle(e).backgroundImage) && !kunstEls.includes(e); });
      var paarEls = kand.filter(function (e) { try { return e.matches(PAAR); } catch (x) { return false; } });
      var probe = document.createElement('div'); probe.style.cssText = 'position:absolute;width:1px;height:1px;left:-9px;top:0'; document.body.appendChild(probe);
      var NEUTRAL = MC.neutral || { flaechen: ['--page', '--card', '--background', '--section-bg', '--surface-subtle', '--surface-hover', '--muted', '--hairline'], text: ['--ink', '--ink-hover', '--text-body-muted', '--text-subtle'] };
      function rolle(n) { probe.style.background = 'transparent'; probe.style.background = 'var(' + n + ')'; var c = farbe(getComputedStyle(probe).backgroundColor); return c[3] > 0.5 ? c : null; }

      function kontur(e) {
        var s = getComputedStyle(e), innen = eff(e), aussen = e.parentElement ? eff(e.parentElement) : [255, 255, 255, 1], best = null;
        function nimm(c, ueber) { if (!c || c[3] < 0.02) return; var l = blend(c, ueber), k = Math.min(kontrast(l, innen), kontrast(l, aussen)); if (!best || k > best.k) best = { k: k, linie: l, innen: innen, aussen: aussen }; }
        ['Top', 'Right', 'Bottom', 'Left'].forEach(function (sd) { if (px(s['border' + sd + 'Width']) >= 0.5 && s['border' + sd + 'Style'] !== 'none' && s['border' + sd + 'Style'] !== 'hidden') nimm(farbe(s['border' + sd + 'Color']), innen); });
        if (s.boxShadow && s.boxShadow !== 'none') s.boxShadow.split(/,(?![^(]*\))/).forEach(function (one) {
          if (/inset/.test(one)) return;
          var fm = one.match(/(?:rgba?|color|oklch|oklab|lab|lch|hsla?)\([^)]*\)/), n = (one.replace(/(?:rgba?|color|oklch|oklab|lab|lch|hsla?)\([^)]*\)/g, '').match(/-?[\d.]+px/g) || []).map(parseFloat);
          if (fm && n.length >= 4 && n[0] === 0 && n[1] === 0 && n[2] === 0 && n[3] >= 0.5) nimm(farbe(fm[0]), aussen);
        });
        return best;
      }
      var konturEls = kand.filter(function (e) { if (insel(e) || objekt(e)) return false; var s = getComputedStyle(e); return /0px 0px 0px [\d.]+px/.test(s.boxShadow || '') || px(s.borderTopWidth) + px(s.borderRightWidth) + px(s.borderBottomWidth) + px(s.borderLeftWidth) >= 0.5; });
      function zustand() {
        var z = { own: new Map(), eff: new Map(), deck: new Map(), kunst: new Map(), grad: new Map(), paar: new Map(), rollen: {} };
        flaechen.forEach(function (e) { var c = farbe(getComputedStyle(e).backgroundColor); if (c[3] >= 0.5) { z.own.set(e, eff(e)); z.eff.set(e, e.parentElement ? eff(e.parentElement) : [255, 255, 255, 1]); z.deck.set(e, !e.parentElement || grundDeckend(e.parentElement)); } });
        kunstEls.forEach(function (e) { var s = getComputedStyle(e), b = getComputedStyle(e, '::before'), a = getComputedStyle(e, '::after'); z.kunst.set(e, [s.backgroundColor, s.backgroundImage, b.backgroundImage, b.backgroundColor, a.backgroundImage].join(' | ')); });
        gradEls.forEach(function (e) { z.grad.set(e, getComputedStyle(e).backgroundImage); });
        paarEls.forEach(function (e) { var s = getComputedStyle(e); if (bildGrund(e)) return; z.paar.set(e, { fg: farbe(s.color), bg: eff(e), fs: px(s.fontSize), fw: px(s.fontWeight) }); });
        Object.keys(NEUTRAL).forEach(function (g) { z.rollen[g] = NEUTRAL[g].map(rolle).filter(Boolean); });
        z.basis = (MC.dunkel_basis || ['--dark']).map(rolle).filter(Boolean);
        z.rollenRoh = {}; Object.keys(NEUTRAL).forEach(function (g) { NEUTRAL[g].forEach(function (n) { z.rollenRoh[n] = rolle(n); }); });
        z.kontur = new Map(); konturEls.forEach(function (e) { var k = kontur(e); if (k) z.kontur.set(e, k); });
        z.seite = eff(document.body);
        return z;
      }
      var jetzt = alt === 'dunkel' ? 'dunkel' : (alt === 'hell' ? 'hell' : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dunkel' : 'hell'));
      var ZH, ZD;
      try { setz('hell'); ZH = zustand(); setz('dunkel'); ZD = zustand(); }
      finally { if (alt == null) html.removeAttribute('data-modus'); else html.setAttribute('data-modus', alt); probe.remove(); stil.remove(); void html.offsetHeight; }
      if (hex(ZH.seite) === hex(ZD.seite)) { hw('DM0', null, 'page has no dark mode (page background light = dark ' + hex(ZH.seite) + ')', 'every brand supplies both modes', 'dark block :root[data-modus="dunkel"] in brand-*.css'); return; }
      var pD = okl(ZD.seite)[0];
      function insel(e) { try { return !!e.closest(INSEL); } catch (x) { return false; } }
      function zustandsFlaeche(e) { try { return e.matches('.is-hover, .is-active, .is-selected, :hover, [aria-pressed="true"], [aria-selected="true"], [aria-expanded="true"], [aria-current]:not([aria-current="false"])'); } catch (x) { return false; } }
      function objekt(e) { try { return !!e.closest(OBJ); } catch (x) { return false; } }
      var NCH = MC.neutral_chroma_max || 0.012;
      var neutral = function (c) { return okl(c)[1] < NCH; };
      ZH.own.forEach(function (cH, e) {
        var cD = ZD.own.get(e), gH = ZH.eff.get(e), gD = ZD.eff.get(e);
        if (!cD || !gD || insel(e) || objekt(e) || !neutral(cH) || !neutral(cD)) return;
        if (zustandsFlaeche(e)) return;
        var lH = okl(cH)[0], lD = okl(cD)[0], dH = lH - okl(gH)[0], dD = lD - okl(gD)[0];
        if (lH < 0.5 && okl(gH)[0] > 0.6 && okl(gD)[0] < 0.5) {
          if (lD <= pD + 0.02) v('DM2', e, 'band/bar light ' + hex(cH) + ', dark ' + hex(cD) + ' (L ' + r1(lD * 100) + ' ≤ page ' + r1(pD * 100) + ')', 'lighter than the page in dark mode', 'set the band role (--dark/--on-dark) light in the dark block; device/photo → object role (--object) and modus.objekt_selektor', 'DM2|' + sig(e) + '|' + hex(cD));
          return;
        }
        var normal = okl(gH)[0] > 0.6 && okl(gD)[0] < 0.5 && neutral(gH) && ZH.deck.get(e) && ZD.deck.get(e);
        if (normal && Math.abs(dH) >= 0.008 && Math.abs(dD) >= 0.004 && (dH > 0) !== (dD > 0))
          v('DM1', e, (dH < 0 ? 'light recessed' : 'light raised') + ' (' + hex(cH) + ' on ' + hex(gH) + '), dark ' + (dD < 0 ? 'recessed' : 'raised') + ' (' + hex(cD) + ' on ' + hex(gD) + ')', dH < 0 ? 'DARKER than the background in dark mode' : 'LIGHTER than the background in dark mode', 'set the surface role in the dark block by depth (recessed < page < --card), never invert', 'DM1|' + sig(e) + '|' + hex(cD) + '|' + hex(gD));
      });
      kunstEls.forEach(function (e) {
        var a = ZH.kunst.get(e), b = ZD.kunst.get(e);
        if (a != null && a !== b) v('DM3', e, 'art changes in dark mode: ' + kurz(b, 90), 'background same as light (' + kurz(a, 60) + ')', 'art only from --art-* (defined only in the brand’s light block), text on it --on-art*', 'DM3|' + sig(e));
      });
      gradEls.forEach(function (e) {
        var a = ZH.grad.get(e), b = ZD.grad.get(e); if (a === b || objekt(e)) return;
        var bunt = stopsAus(a).filter(function (c) { return okl(c)[1] >= 0.04; }).length >= 2;
        if (bunt) hw('DM3', e, sig(e) + ': colourful gradient changes in dark mode', 'brand art stays as in light', 'if art: --art-* + the `modus.kunst_selektor` rule; if a graphic tone: leave it');
      });
      var GRAD = MC.drift_grad || 10, CHR = MC.drift_chroma != null ? MC.drift_chroma : 0.006;

      var bOk = ZH.basis.map(okl).filter(function (x) { return x[0] < 0.4; }), eigenDunkel = bOk.length > 0;
      if (eigenDunkel) {
        var bsx = 0, bsy = 0, bc = 0; bOk.forEach(function (x) { bsx += x[1] * Math.cos(x[2] * Math.PI / 180); bsy += x[1] * Math.sin(x[2] * Math.PI / 180); bc = Math.max(bc, x[1]); });
        var bh = (Math.atan2(bsy, bsx) * 180 / Math.PI + 360) % 360;
        Object.keys(NEUTRAL).forEach(function (g) {
          NEUTRAL[g].forEach(function (n) {
            var c = rolleIn(ZD, g, n); if (!c) return; if (c[3] < 0.999) c = blend(c, ZD.seite);
            var o = okl(c), dh = Math.abs(o[2] - bh); dh = Math.min(dh, 360 - dh);
            if (o[1] > bc + CHR) v('DM8', document.body, n + ' dark ' + hex(c) + ' chroma ' + o[1].toFixed(3) + ' > brand dark ' + bc.toFixed(3), '≤ brand dark + ' + CHR, 'derive dark neutrals from the style\'s own dark tones (same hue, little chroma)', 'DM8c|' + n);
            if (g !== 'text' && o[1] >= 0.004 && bc >= 0.003 && dh > GRAD) v('DM8', document.body, n + ' dark ' + hex(c) + ' H ' + Math.round(o[2]) + '° instead of brand dark H ' + Math.round(bh) + '°', '±' + GRAD + '° to the light-mode brand dark (' + (MC.dunkel_basis || ['--dark']).join(', ') + ')', 'take the hue of the style\'s own dark surfaces, invent nothing new, do not tip into another hue', 'DM8h|' + n);
          });
        });
      }
      function rolleIn(Z, g, n) { return Z.rollenRoh[n] || null; }
      (eigenDunkel ? [] : Object.keys(NEUTRAL)).forEach(function (g) {
        function fam(xs) { xs = xs.map(okl); var b = xs.filter(function (x) { return x[1] >= 0.003; }), sx = 0, sy = 0; b.forEach(function (x) { sx += x[1] * Math.cos(x[2] * Math.PI / 180); sy += x[1] * Math.sin(x[2] * Math.PI / 180); }); return { h: b.length ? (Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360 : null, c: Math.max.apply(null, xs.map(function (x) { return x[1]; }).concat([0])) }; }
        var h = fam(ZH.rollen[g]), d = fam(ZD.rollen[g]);
        if (d.c > h.c + CHR) v('DM4', document.body, 'dark neutrals (' + g + ') chroma ' + d.c.toFixed(3) + ' > light ' + h.c.toFixed(3), '≤ hell + ' + CHR, 'derive dark neutrals with low chroma in the hue of the light ones (OKLCH)', 'DM4c|' + g);
        if (h.h != null && d.h != null && d.c >= 0.004) { var dh = Math.abs(h.h - d.h); dh = Math.min(dh, 360 - dh); if (dh > GRAD) v('DM4', document.body, 'dark neutrals (' + g + ') H ' + Math.round(d.h) + '° instead of ' + Math.round(h.h) + '°', '±' + GRAD + '°', 'take the hue of the light neutrals (do not add a brown/blue cast)', 'DM4h|' + g); }
      });

      ZH.paar.forEach(function (pH, e) {
        var pD2 = ZD.paar.get(e); if (!pD2) return;
        var fH = hex(pH.bg), fD = hex(pD2.bg); if (fH !== fD || okl(pH.bg)[1] < 0.05) return;
        var tH = hex(blend(pH.fg, pH.bg)), tD = hex(blend(pD2.fg, pD2.bg));
        if (tH !== tD) v('DM9', e, 'fill ' + fH + ' equal in both modes, text light ' + tH + ' / dark ' + tD, 'same brand surface → same text colour in both modes', 'do NOT set the on-role of the surface (e.g. --on-accent, --on-band-primary) in the dark block of the brand file', 'DM9|' + sig(e));
      });
      var Z2 = jetzt === 'dunkel' ? ZH : ZD, m2 = jetzt === 'dunkel' ? 'hell' : 'dunkel';
      Z2.paar.forEach(function (p, e) {
        if (e.closest(':disabled,[aria-disabled=true],[inert]') || !(e.textContent || '').trim() && !/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) return;
        var gross = p.fs >= (C.kontrast.gross_text_ab_px || 24) || (p.fs >= (C.kontrast.gross_text_fett_ab_px || 18.66) && p.fw >= 700);
        var min = gross ? (C.kontrast.gross_text_min || 3) : (C.kontrast.text_min || 4.5), k = kontrast(blend(p.fg, p.bg), p.bg);
        (C.kontrast.ausnahmen || []).forEach(function (a) { try { if (a.selektor && e.matches(a.selektor) && a.min) min = Math.min(min, a.min); } catch (x) {} });
        if (k + 0.005 < min) v('DM5', e, 'in ' + m2 + ' mode ' + r1(k) + ':1 (' + hex(blend(p.fg, p.bg)) + ' on ' + hex(p.bg) + ')', '≥ ' + min + ':1 in both modes', 'pick the text role for the fill (--on-primary/--on-dark/--on-art …), not the same side for surface and text', 'DM5|' + sig(e) + '|' + m2 + '|' + hex(p.bg));
      });
      var KH = MC.kontur_hell_ab || 1.12, KMIN = MC.kontur_min || 1.15;
      ZH.kontur.forEach(function (h, e) {
        if (h.k < KH) return;
        var d = ZD.kontur.get(e), kd = d ? d.k : 1;
        if (kd + 0.005 < KMIN) v('DM6', e, 'outline light ' + h.k.toFixed(2) + ':1, dark ' + kd.toFixed(2) + ':1' + (d ? ' (line ' + hex(d.linie) + ', surface ' + hex(d.innen) + ', background ' + hex(d.aussen) + ')' : ' (no line)'), '≥ ' + KMIN + ':1 against surface AND background', 'carry the outline over, never remove it: mix ring/border opaquely from the surface (--ring: color-mix(--ink N %, --card)), keep shadows black in the dark', 'DM6|' + sig(e) + '|' + (d ? hex(d.linie) : '-'));
      });
      var LMAX = MC.seite_l_max || 0.2, lSeite = okl(ZD.seite)[0];
      if (eigenDunkel) LMAX = Math.max(LMAX, Math.max.apply(null, bOk.map(function (x) { return x[0]; })) + 0.002);
      if (lSeite > LMAX + 0.001) v('DM7', document.body, 'dark page background ' + hex(ZD.seite) + ' (OKLCH L ' + lSeite.toFixed(3) + ')', 'L ≤ ' + LMAX + ' (really dark, not mid grey)', 'lower the neutrals in the dark block (keep depth and steps), hue from the style’s own dark tones', 'DM7');
    })();

    (function kopfWoerter() {
      var KM = (C.kopf && C.kopf.woerter_max) || 8;
      document.querySelectorAll('h1, h2').forEach(function (h) {
        if (!sichtbar(h) || inGrafik(h) || h.closest('[data-katalog="beschriftung"]')) return;
        var n = (h.textContent || '').split(/\s+/).filter(function (w) { return /[0-9A-Za-zÀ-ɏ]/.test(w); }).length;
        if (n <= KM) return;

        var wirt = h.hasAttribute('data-ausnahme') ? h : h.closest('section, article, [data-muster], [data-variante]');
        var grund = wirt && wirt.hasAttribute('data-ausnahme') ? (wirt.getAttribute('data-ausnahme') || '').trim() : null;
        var ist = n + ' words: "' + kurz(h.textContent, 70) + '"';
        if (grund) hw('KW1', h, ist + ' – exception: "' + grund + '"', 'guardrail ≤ ' + KM + ' words', '', 'Exception');
        else v('KW1', h, ist, '≤ ' + KM + ' words per heading' + (grund === '' ? ' (data-ausnahme without a reason does not count)' : ''), 'keep the claim, cut the framing words – if the content really needs it: data-ausnahme="<reason>" on the heading or section', 'KW1|' + kurz(h.textContent, 30));
      });
    })();

    (function geraeteRahmen() {
      if (QUELLE || REGELN_AUS.GR1) return;
      var GC = C.geraete || {};
      var SEL = GC.selektor || '.k-phone, .k-telefon, .k-tablet, .k-browser, [class*="__notch"], [class*="__island"], [class*="statusbar"], [class*="status-bar"]';
      var UHR = new RegExp(GC.uhr || '^\\s*9:41\\s*$');
      var gemeldet = [];
      function melden(e, ist) {
        if (gemeldet.some(function (g) { return g.contains(e) || e.contains(g); })) return;
        gemeldet.push(e);
        v('GR1', e, ist, 'no device frame (phone, tablet, browser)', 'show the product UI as a panel: .k-fenster with .k-mtab, .k-pop, .k-termine, .k-verlauf … in a .k-kachel instead of a device (GRAPHICS.md, BUILD-GUIDE §5.3)', 'GR1|' + sig(e));
      }
      try { document.querySelectorAll(SEL).forEach(function (e) { if (sichtbar(e)) melden(e, 'device frame ' + sig(e)); }); } catch (x) {   }
      document.querySelectorAll('body *').forEach(function (e) {
        if (e.children.length || !UHR.test(e.textContent || '') || !sichtbar(e)) return;
        melden(e, 'status bar with the time "' + e.textContent.trim() + '"');
      });
    })();

    (function platzhalterStattFoto() {
      if (QUELLE || REGELN_AUS.PH1) return;
      var PC = C.platzhalter || {};
      var MIN = PC.min_px || 40;
      var SEL = PC.selektor || '[data-slot="portraet"], [class*="__ava"], [class*="-ava "], [class$="-ava"], [class*="avatar"], [class*="portrait"], [class*="portraet"], [class*="platzhalter"], [class*="placeholder"], [class*="initial"], [class*="monogram"], [class*="logo"]';
      var AUS = PC.aus || '.k-header, .k-footer, .k-sheet, [class*="wortmarke"], [class*="wordmark"], .k-logo, .k-footer__mark';
      var INI = /^[A-ZÄÖÜ]{1,3}$/;
      var gemeldet = [];
      function gross(e) { var r = e.getBoundingClientRect(); return r.width >= MIN && r.height >= MIN; }
      function text(e) { return (e.textContent || '').replace(/\s+/g, ''); }
      function melden(e, ist) {
        if (gemeldet.some(function (g) { return g.contains(e) || e.contains(g); })) return;
        gemeldet.push(e);
        v('PH1', e, ist, 'a real photo or logo in an image slot ≥ ' + MIN + ' px', 'put a photo from the package images (<img> in the slot) or a logo from logos/ in; only avatars below ' + MIN + ' px may keep initials', 'PH1|' + sig(e));
      }
      var slots = [];
      try { slots = Array.prototype.slice.call(document.querySelectorAll(SEL)); } catch (x) {   }
      slots.forEach(function (e) {
        if (!sichtbar(e) || !gross(e) || e.closest(AUS)) return;
        if (e.matches('img, picture, video, svg') || e.closest('img, picture, svg')) return;
        var cls = (e.getAttribute('class') || '') + ' ' + (e.getAttribute('data-slot') || '');
        var hatFoto = !!e.querySelector('img, picture, video');
        if (/logo/i.test(cls) && !/portr|ava|platzhalter|placeholder/i.test(cls)) {
          var t = text(e);
          if (hatFoto || e.querySelector('svg')) return;
          if (t && !INI.test(t) && !/^logo$/i.test(t)) return;
          melden(e, 'logo slot without a logo' + (t ? ' ("' + t + '")' : ' (empty box)'));
          return;
        }
        if (hatFoto) return;
        var t2 = text(e);
        melden(e, INI.test(t2) ? 'initials "' + t2 + '" instead of a photo' : 'placeholder box instead of a photo (' + sig(e) + ')');
      });

      document.querySelectorAll('body *').forEach(function (e) {
        if (e.children.length > 1 || !INI.test(text(e)) || !sichtbar(e) || !gross(e) || e.closest(AUS)) return;
        if (/^(H[1-6]|P|LI|TD|TH|A|BUTTON|LABEL|SUP|SUB|B|STRONG|EM|CODE|PRE)$/.test(e.tagName)) return;
        var r = e.getBoundingClientRect(), q = r.width / r.height;
        if (q < 0.6 || q > 1.7) return;
        var cs = getComputedStyle(e), flaeche = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopLeftRadius) > 0;
        if (!flaeche) return;
        melden(e, 'initials "' + text(e) + '" instead of a photo');
      });
    })();

    (function falz() {
      if (QUELLE || istKatalog()) return;
      var GF = merge({ luft_px: 40, hoehe_min: 768 }, C.falz || {});
      var held = document.querySelector('main > section, body > section');
      if (!held || (NUR && !held.matches(NUR))) return;
      var cta = held.querySelector('.k-btn--primary') || held.querySelector('.k-btn, a[class*="btn"], button[class*="btn"]');
      if (!cta || !sichtbar(cta) || inGrafik(cta)) return;
      var sy = scrollY, y0 = function (e) { return e.getBoundingClientRect().bottom + scrollY; };
      var unten = y0(cta), soll = innerHeight - GF.luft_px;
      if (unten > soll + 1) v('F1', cta, 'primary action ends at ' + Math.round(unten) + ' px (viewport ' + innerWidth + '×' + innerHeight + ')', '≤ ' + Math.round(soll) + ' px (height − ' + GF.luft_px + ' air)', 'hero height = 100svh − header with the same bottom padding as the other edges; H1 and buttons INSIDE the stage, floor value ≤ ' + GF.hoehe_min + ' − header', 'F1');

      var regeln = [];
      (function lauf(rs) { Array.prototype.forEach.call(rs, function (r) {
        if (r.selectorText && r.style) { if (/vh\b/.test(r.style.minHeight + ' ' + r.style.height)) regeln.push(r); }
        else if (r.media && r.cssRules) { if (matchMedia(r.media.mediaText).matches) lauf(r.cssRules); }
        else if (r.cssRules && !r.conditionText) lauf(r.cssRules);
      }); })([].concat.apply([], Array.prototype.map.call(document.styleSheets, function (sh) { try { return Array.prototype.slice.call(sh.cssRules); } catch (e) { return []; } })));
      var umr = function (t) { return t.replace(/(-?\d*\.?\d+)[sdl]?vh\b/g, function (m, n) { return (parseFloat(n) * GF.hoehe_min / 100) + 'px'; }); };
      var kette = [];
      for (var e = cta.parentElement; e && e !== document.body; e = e.parentElement) {
        var tr = regeln.filter(function (r) { try { return e.matches(r.selectorText); } catch (x) { return false; } });
        ['min-height', 'height'].forEach(function (pp) {
          var w = ''; tr.forEach(function (r) { var x = r.style.getPropertyValue(pp); if (x && /vh\b/.test(x)) w = x; });
          if (w) { kette.push([e, pp, e.style.getPropertyValue(pp), e.style.getPropertyPriority(pp)]); e.style.setProperty(pp, umr(w), 'important'); }
        });
        if (e === held) break;
      }
      if (kette.length) {
        var oben0 = held.getBoundingClientRect().top + scrollY, inhalt = y0(cta) - oben0;
        var oben = Math.max(oben0, px(getComputedStyle(document.documentElement).getPropertyValue('--header-h')));
        var soll2 = GF.hoehe_min - oben - GF.luft_px;
        kette.forEach(function (k) { k[0].style.removeProperty(k[1]); if (k[2]) k[0].style.setProperty(k[1], k[2], k[3]); }); scrollTo(0, sy);
        if (inhalt > soll2 + 1) v('F1', cta, 'at ' + GF.hoehe_min + ' px height the primary action ends ' + Math.round(inhalt) + ' px below the hero start', '≤ ' + Math.round(soll2) + ' px (' + GF.hoehe_min + ' − hero start − ' + GF.luft_px + ' air)', 'floor value of the hero height ≤ ' + GF.hoehe_min + ' − header, H1 and buttons inside the stage', 'F1b');
      }
    })();

    (function leereZelle() {
      if (QUELLE) return;
      Array.prototype.forEach.call(document.querySelectorAll('body *'), function (e) {
        var p = e.parentElement; if (!p || !/grid/.test(cs(p).display)) return;
        if (inGrafik(e) || e.closest('[data-grafik],template,[data-katalog-meta]') || !sichtbar(e)) return;
        var r = e.getBoundingClientRect(); if (r.width <= 8 || r.height <= 8) return;
        var s = cs(e);
        var rand = ['Top', 'Right', 'Bottom', 'Left'].some(function (k) { return px(s['border' + k + 'Width']) >= 0.5 && s['border' + k + 'Style'] !== 'none' && farbe(s['border' + k + 'Color'])[3] > 0.1; });
        if (!rand) return;
        if ((e.textContent || '').trim() || e.querySelector('img,svg,canvas,video,picture,iframe,input,select,textarea,button,[data-foto]')) return;
        if (['::before', '::after'].some(function (pe) { var c = getComputedStyle(e, pe).content; return c && c !== 'none' && c !== 'normal'; })) return;
        if (e.matches('[data-foto],.k-geist,.k-geist *,hr,[role="separator"]')) return;
        v('L7', e, 'empty bordered grid cell ' + Math.round(r.width) + '×' + Math.round(r.height), 'no bordered cell without content', 'fill the cell with a meaningful element or drop the column with its line', 'L7');
      });
    })();

    (function grundlagen() {
      if (QUELLE) return;
      var GL = merge({ titel_max: 60, beschreibung_min: 70, beschreibung_max: 160, bild_faktor_max: 2.5, bild_min_px: 640, bild_kb_max: 250,
        seite_kb_max: 1500, seite_toleranz: 0.2, schrift_familien_max: 2, schrift_dateien_max: 6, mono_extra: true,
        extern_erlaubt: ['fonts.googleapis.com', 'fonts.gstatic.com'],
        linktext_generisch: ['hier', 'hier klicken', 'klicken sie hier', 'mehr', 'weiter', 'link', 'click here', 'here', 'more', 'read more', 'learn more', 'this'] }, C.grundlagen || {});

      var GLA = document.documentElement.getAttribute('data-grundlagen');
      var SEITE = !NUR && !istKatalog() && GLA !== 'aus' && (GLA === 'an' || !/^Regeltest/i.test((document.title || '').trim()));
      var hw0 = HW.length, GW = window.__PRUEF_GEWICHT || null;
      function aus(e) { return !!(e.closest('[aria-hidden="true"],[inert],template') || inGrafik(e)); }
      function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
      function nameVon(e) {
        var n = (e.getAttribute('aria-label') || '').trim(); if (n) return n;
        var lb = (e.getAttribute('aria-labelledby') || '').split(/\s+/).map(function (id) { var x = id && document.getElementById(id); return x ? txt(x) : ''; }).join(' ').trim(); if (lb) return lb;
        if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) {
          if (e.id) { var l = document.querySelector('label[for="' + e.id.replace(/"/g, '\\"') + '"]'); if (l && txt(l)) return txt(l); }
          var u = e.closest('label'); if (u && txt(u)) return txt(u);
          if (/^(submit|button|reset)$/i.test(e.type || '')) return (e.value || '').trim();
          return (e.getAttribute('title') || '').trim();
        }
        var t = txt(e); if (t) return t;
        var bild = e.querySelector('img[alt]:not([alt=""]), svg title, [role=img][aria-label]');
        if (bild) return (bild.getAttribute('alt') || bild.getAttribute('aria-label') || bild.textContent || '').trim();
        return (e.getAttribute('title') || '').trim();
      }
      function datei(u) { return (u || '').split(/[?#]/)[0].split('/').pop() || u; }
      function liste(a, n) { return a.slice(0, n || 3).join(', ') + (a.length > (n || 3) ? ' …' : ''); }
      var meta = function (sel) { var m = document.head && document.head.querySelector(sel); return m ? (m.getAttribute('content') || m.getAttribute('href') || '').trim() : null; };
      var PH = /\{\{[^}]*\}\}/;

      if (SEITE) {

        var h1 = Array.prototype.filter.call(document.querySelectorAll('h1'), function (h) { return sichtbar(h) && !aus(h); });
        if (h1.length !== 1) v('WG1', h1[1] || h1[0] || null, h1.length + ' visible h1' + (h1.length ? ' ("' + kurz(txt(h1[0]), 40) + '"' + (h1[1] ? ', "' + kurz(txt(h1[1]), 40) + '"' : '') + ')' : ''), 'exactly 1 h1 per page (the hero promise)', h1.length ? 'only the hero heading stays h1, all others h2 (the look stays via the class)' : 'mark up the hero heading as <h1>', 'WG1');

        var fehlt = [], t = (document.title || '').trim(), d = meta('meta[name="description"]');
        var lang = (document.documentElement.getAttribute('lang') || '').trim(); if (!lang || PH.test(lang)) fehlt.push('<html lang>');
        if (!t) fehlt.push('<title>');
        if (!document.querySelector('meta[name="viewport"]')) fehlt.push('meta viewport');
        if (PH.test(t)) fehlt.push('title is still a placeholder');
        if (d && PH.test(d)) fehlt.push('description is still a placeholder');

        var offen = [];
        Array.prototype.forEach.call(document.querySelectorAll('*'), function (e) {
          if (e.tagName === 'SCRIPT' || e.tagName === 'STYLE' || e.closest('template')) return;
          for (var i = 0; i < e.attributes.length; i++) { var at = e.attributes[i]; if (PH.test(at.value)) offen.push('<' + e.tagName.toLowerCase() + ' ' + at.name + '="' + kurz(at.value, 40) + '">'); }
          for (var c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && PH.test(c.nodeValue)) offen.push('Text "' + kurz(c.nodeValue.trim(), 40) + '"');
        });
        if (offen.length) fehlt.push('open placeholders: ' + liste(offen, 4));
        if (fehlt.length) v('WG4', null, 'missing/open: ' + fehlt.join(', '), 'lang, title, viewport set; title and description written from the brief', 'use the head template (rules/head.html, BUILD-GUIDE "Website foundations") and fill {{title}}/{{description}} from the brief', 'WG4');

        var s6 = [];
        if (!d) s6.push('meta description missing'); else if (!PH.test(d) && (d.length < GL.beschreibung_min || d.length > GL.beschreibung_max)) s6.push('description ' + d.length + ' characters (target ' + GL.beschreibung_min + '–' + GL.beschreibung_max + ')');
        if (t && !PH.test(t) && t.length > GL.titel_max) s6.push('title ' + t.length + ' characters (≤ ' + GL.titel_max + ')');
        [['link[rel="canonical"]', 'canonical'], ['meta[property="og:title"]', 'og:title'], ['meta[property="og:description"]', 'og:description'], ['meta[property="og:image"]', 'og:image'], ['meta[name="twitter:card"]', 'twitter:card']].forEach(function (p) {
          var x = meta(p[0]); if (x == null || x === '') s6.push(p[1] + ' missing'); else if (PH.test(x)) s6.push(p[1] + ' placeholder');
        });
        var rob = meta('meta[name="robots"]'); if (rob && /noindex/i.test(rob)) s6.push('robots noindex (preview only)');
        if (s6.length) hw('WG6', null, s6.join('; '), 'title ≤ ' + GL.titel_max + ', description ' + GL.beschreibung_min + '–' + GL.beschreibung_max + ' characters, canonical + OG + 1200×630 image', 'fill placeholders before going live (domain, share image)');

        var s7 = [], vor = 0;
        Array.prototype.forEach.call(document.querySelectorAll('h1,h2,h3,h4,h5,h6'), function (h) {
          if (!sichtbar(h) || aus(h)) return; var e = +h.tagName.charAt(1);
          if (vor && e > vor + 1 && s7.length < 4) s7.push('h' + vor + '→h' + e + ' "' + kurz(txt(h), 24) + '"'); vor = e;
        });
        if (!document.querySelector('main,[role=main]')) s7.push('no <main>'); else if (document.querySelectorAll('main,[role=main]').length > 1) s7.push('several <main>');
        if (!document.querySelector('header,[role=banner]')) s7.push('no <header>');
        if (!document.querySelector('footer,[role=contentinfo]')) s7.push('no <footer>');
        if (s7.length) hw('WG7', null, s7.join('; '), 'levels without skips, header/main/footer', 'choose the heading tag by outline, size via the role class; wrap the page in header/main/footer');

        if (GW && GW.summe > GL.seite_kb_max * 1024 * (1 + GL.seite_toleranz)) {
          var gr = Object.keys(GW.dateien).sort(function (a, b) { return GW.dateien[b] - GW.dateien[a]; }).slice(0, 3).map(function (k) { return datei(k) + ' ' + Math.round(GW.dateien[k] / 1024) + ' KB'; });
          hw('WG10', null, 'local ' + Math.round(GW.summe / 1024) + ' KB (largest: ' + gr.join(', ') + ')', '≤ ' + GL.seite_kb_max + ' KB without fonts', 'shrink the largest images/WebP, remove unused scripts and images');
        }

        var hosts = {}, skripte = {};
        Array.prototype.forEach.call(document.querySelectorAll('script[src],link[href],img[src],source[src],video[src],video[poster],audio[src],iframe[src],embed[src],object[data]'), function (e) {
          if (e.tagName === 'LINK' && !/stylesheet|preload|modulepreload|icon/i.test(e.rel || '')) return;
          var u = e.getAttribute('src') || e.getAttribute('href') || e.getAttribute('poster') || e.getAttribute('data') || '';
          var m = /^(?:https?:)?\/\/([^\/?#:]+)/i.exec(u); if (!m) return; var host = m[1].toLowerCase();
          if (GL.extern_erlaubt.indexOf(host) >= 0) return; hosts[host] = 1; if (e.tagName === 'SCRIPT' || e.tagName === 'IFRAME') skripte[host] = 1;
        });

        var s11 = [], fam = {}, schnitte = {}, gurl = [], perImport = 0;
        Array.prototype.forEach.call(document.querySelectorAll('link[rel~="stylesheet"][href*="fonts.googleapis.com"]'), function (l) { gurl.push(l.getAttribute('href') || ''); });
        (function imp(liste, tiefe) {
          Array.prototype.forEach.call(liste, function (sh) {
            var rr; try { rr = sh.cssRules; } catch (e) { return; } if (!rr) return;
            Array.prototype.forEach.call(rr, function (r) {
              if (r.type !== 3 || !r.href) return;
              if (/fonts\.googleapis\.com/.test(r.href)) { if (gurl.indexOf(r.href) < 0) { gurl.push(r.href); perImport++; } }
              else if (r.styleSheet && tiefe < 4) imp([r.styleSheet], tiefe + 1);
            });
          });
        })(document.styleSheets, 0);
        if (Object.keys(hosts).length) s11.push('third-party hosts: ' + liste(Object.keys(hosts), 4) + (Object.keys(skripte).length ? ' (script/iframe: ' + liste(Object.keys(skripte), 3) + ')' : ''));
        if (gurl.some(function (u) { return !/display=swap/.test(u); })) s11.push('Google Fonts without display=swap');
        if (perImport) s11.push('font only via @import (loads one round later)');
        if (gurl.length && !document.querySelector('link[rel~="preconnect"][href*="fonts.gstatic.com"]')) s11.push('preconnect to fonts.gstatic.com missing');
        if (document.fonts) document.fonts.forEach(function (f) {
          if (f.status !== 'loaded') return; var n = (f.family || '').replace(/["']/g, '').trim(); if (!n) return;
          if (!(GL.mono_extra && /mono|code/i.test(n))) fam[n] = 1;
          schnitte[n + '|' + f.weight + '|' + f.style] = 1;
        });

        var fd = {}; try { performance.getEntriesByType('resource').forEach(function (e) { if (/\.(woff2?|ttf|otf)(\?|$)|fonts\.gstatic\.com/i.test(e.name)) fd[e.name] = 1; }); } catch (e) {}
        var nf = Object.keys(fam), nd = Object.keys(fd).length;
        if (nf.length > GL.schrift_familien_max) s11.push(nf.length + ' font families loaded (' + liste(nf, 4) + ')');
        if (nd > GL.schrift_dateien_max) s11.push(nd + ' font files loaded (' + Object.keys(schnitte).length + ' styles)');
        if (s11.length) hw('WG11', null, s11.join('; '), 'only the font host; ≤ ' + GL.schrift_familien_max + ' families (+ mono), ≤ ' + GL.schrift_dateien_max + ' font files, display=swap, link in the head', 'third-party scripts only when the brief asks; the brand’s font URL as <link> with preconnect in the head (head template); use fewer weights');
      }

      var schwach = [];
      Array.prototype.forEach.call(document.querySelectorAll('img'), function (im) {
        if (aus(im) || !sichtbar(im)) return;
        if (!im.hasAttribute('alt')) { v('WG2', im, datei(im.getAttribute('src')) + ' without alt', 'alt="what the image shows" (decor: alt="")', 'say in one sentence what is shown; pure decor alt=""', 'WG2|' + datei(im.getAttribute('src'))); return; }
        var a = (im.getAttribute('alt') || '').trim();
        if (a && (/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(a) || /^(bild|foto|image|photo|picture|grafik|img)\s*\d*$/i.test(a))) schwach.push('"' + kurz(a, 20) + '"');
      });
      if (schwach.length) hw('WG2', null, schwach.length + ' alt texts without meaning: ' + liste(schwach), 'alt describes the content', 'say what is shown (person, product, place, number)');

      Array.prototype.forEach.call(document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=reset]):not([type=image]),select,textarea'), function (f) {
        if (aus(f) || !sichtbar(f)) return;
        if (!nameVon(f)) v('WG3', f, (f.getAttribute('type') || f.tagName.toLowerCase()) + (f.getAttribute('placeholder') ? ' (placeholder only "' + kurz(f.getAttribute('placeholder'), 20) + '")' : '') + ' without label', 'every field has a name', 'use <label for> from the field component; without a visible label set aria-label', 'WG3|' + (f.name || f.id || f.type));
      });

      var gen = [], leer = 0, GEN = GL.linktext_generisch.map(function (x) { return x.toLowerCase(); });
      Array.prototype.forEach.call(document.querySelectorAll('a[href],button,[role=button]'), function (e) {
        if (aus(e) || !sichtbar(e)) return;
        var n = nameVon(e);
        if (!n) { v('WG5', e, e.tagName.toLowerCase() + ' without an accessible name', 'text, aria-label or an image with alt', 'icon buttons get aria-label (e.g. "Open menu")', 'WG5|' + sig(e)); return; }
        if (GEN.indexOf(n.toLowerCase().replace(/[\s.…→›»]+$/, '')) >= 0 && gen.length < 6) gen.push('"' + kurz(n, 18) + '"');
        if (e.tagName === 'A' && /^#?$/.test(e.getAttribute('href').trim())) leer++;
      });
      if (gen.length) hw('WG5', null, 'link text without a target: ' + liste(gen), 'link text names the target', '"See pricing" instead of "More"; else aria-label with the target');
      if (leer && SEITE) hw('WG5', null, leer + ' links with href="#" (placeholder)', 'real target before going live', 'link to the section anchor (#pricing) or the target page');

      var os = [];
      Array.prototype.forEach.call(document.querySelectorAll('img,video,iframe'), function (e) {
        if (aus(e) || !sichtbar(e)) return; var s = cs(e);
        if (e.hasAttribute('width') && e.hasAttribute('height')) return;
        if (s.aspectRatio && s.aspectRatio !== 'auto' || /absolute|fixed/.test(s.position)) return;
        os.push(datei(e.getAttribute('src') || e.getAttribute('poster') || e.tagName.toLowerCase()));
      });
      if (os.length) hw('WG8', null, os.length + ' media without width/height: ' + liste(os), 'width+height (or aspect-ratio) on every image/video', 'real pixel sizes in the markup, CSS scales');

      var b9 = { gross: [], format: [], kb: [], lazy: 0, lcp: [] }, VH = innerHeight;
      Array.prototype.forEach.call(document.querySelectorAll('img'), function (im) {
        if (aus(im) || !sichtbar(im) || !im.naturalWidth) return;
        var r = im.getBoundingClientRect(), src = im.currentSrc || im.getAttribute('src') || '', n = datei(src), top = r.top + scrollY;
        if (im.naturalWidth > Math.max(GL.bild_min_px, r.width * GL.bild_faktor_max)) b9.gross.push(n + ' ' + im.naturalWidth + '→~' + Math.round(r.width * 2) + ' px');
        var kb = GW && GW.dateien[im.getAttribute('src')] != null ? GW.dateien[im.getAttribute('src')] / 1024 : null;
        if (/\.(png|jpe?g|gif)$/i.test(src.split(/[?#]/)[0]) && (kb == null || kb > 30)) b9.format.push(n);
        if (kb != null && kb > GL.bild_kb_max) b9.kb.push(n + ' ' + Math.round(kb) + ' KB');
        var lz = (im.getAttribute('loading') || '').toLowerCase() === 'lazy';
        if (top > VH * 1.5 && !lz) b9.lazy++;
        if (top < VH && r.width * r.height > VH * innerWidth * 0.15 && lz) b9.lcp.push(n);
      });
      var s9 = [];
      if (b9.gross.length) s9.push('too large: ' + liste(b9.gross));
      if (b9.kb.length) s9.push('heavy: ' + liste(b9.kb));
      if (b9.format.length) s9.push('not WebP: ' + liste(b9.format));
      if (b9.lazy) s9.push(b9.lazy + ' images below the first screen without loading="lazy"');
      if (b9.lcp.length) s9.push('large image at the top is lazy: ' + liste(b9.lcp) + ' (loads late)');
      if (s9.length) hw('WG9', null, s9.join('; '), 'image ≤ 2× display width, WebP, ≤ ' + GL.bild_kb_max + ' KB, lazy below the first screen', 'cwebp -q 78 -resize <2×width> 0; top large image eager + fetchpriority="high"');

      var mein = HW.splice(hw0); Array.prototype.unshift.apply(HW, mein);
    })();

    var out = [], idx = {};
    V.forEach(function (x) {
      if (!x.agg) { out.push(x); return; }
      if (idx[x.agg] != null) { out[idx[x.agg]].n = (out[idx[x.agg]].n || 1) + 1; return; }
      idx[x.agg] = out.length; out.push(x);
    });
    if (window.__PRUEF_DEBUG) { info.ser = serien.filter(function (x) { return /timeline|step|card/.test(x.sig); }).map(function (x) { return x.sig + ' ' + x.items.map(function (k) { var r = k.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(',') + ':' + kinder(k).map(function (c) { var q = c.getBoundingClientRect(); return sig(c).split('.').pop() + '@' + Math.round(q.top - r.top) + 'h' + Math.round(q.height); }).join(' '); }).join(' | '); }); info.typo = block.map(function (t) { return t.ff.slice(0,6) + ' ' + t.tag + '.' + (t.el.classList[0]||'') + ' ' + t.fs + '/' + t.fw + '/' + Math.round(t.lh); }).filter(function (x, i, a) { return a.indexOf(x) === i; }); info.dbg = paare.map(function (x) { return sekName(x.sec) + ' ' + sig(x.a) + '→' + sig(x.b) + ' ' + x.gap; }); info.einzug = SEKS.map(function (s) { var e = einzug.get(s) || {}; return sekName(s) + ' ' + e.top + '/' + e.bot; }); }
    info.roh = V.length; info.paare = paare.length; info.serien = serien.length;
    info.hinweise = HW.slice(0, 60); info.n_hinweise = HW.length;
    if (NUR) { info.nur = NUR; info.nur_treffer = document.querySelectorAll(NUR).length; info.bewegt_nur = bereichBewegt(); }
    return { v: out, info: info };
  }
})();
