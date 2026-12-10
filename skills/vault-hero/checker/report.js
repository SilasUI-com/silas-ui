

(function () {
  'use strict';
  var NAMEN = {
    T1: 'Type scale (roles)', T2: 'One weight per role', T3: 'Minimum size', T4: 'Line length', T5: 'Line height of multi-line heads', T6: 'Type: no outline text',
    K1: 'Text contrast', K2: 'Field edge', C2: 'Colour from the palette', A1: 'Spacing scale', A2: 'Proximity', A3: 'Distance to the frame edge', A4: 'Row padding', A5: 'Padding inside the frame', A6: 'Crowding in graphics', A7: 'Content inside the padding', A8: 'Air under dividers', A9: 'Alignment', A10: 'Indicator flush', A11: 'Clipping', A12: 'Kollision', TB1: 'Tabellenzellen einzeilig', Z1: 'Row lines equally long', X1: 'Achsen',
    G1: 'Equality', H1: 'Hierarchy', V1: 'Graphic', V2: 'Meaningful graphic', V3: 'Tab contents differ',
    B1: 'Fidelity to the components', D1: 'Density', D2: 'Empty space', S1: 'Split proportion', KO1: 'Composition (page)', L1: 'Layout integrity', I1: 'Icons',
    M1: 'Motion: duration scale', M2: 'Motion: curves', M3: 'Motion: no card lift', M11: 'Motion: living loop by content', M12: 'Motion: head entrance on every level', M13: 'Motion: entrance done within 1.2 s', SW1: 'Float card (covers nothing, whole sentence)', SR1: 'One edge logic per scene', TI1: 'Depth through opacity', PF1: 'Clean arrow head', WM1: 'Footer wordmark centred', BE1: 'One band treatment (band E)', SK1: 'Step list: the stage stands, steps pass its centre', M4: 'Motion: reduced motion', M5: 'Motion: autoplay', M6: 'Motion: state changes morph', M7: 'Motion: every graphic moves', M8: 'Motion: progress by tab role', M9: 'Motion: calm hover (icon stays put)', M10: 'Motion: entrance without flicker',
    I2: 'Icon style per role', X2: 'Text on the column edge (hanging surfaces)', KD1: 'Copy distance (no-copy test)', FP1: 'Fingerprint (measured bands)', C3: 'Component colour (brand tones)', GV1: 'Format variety of graphics', GT1: 'Text share per graphic', M9: 'Motion craft (overlap, stroke drawing)',
    DM1: 'Light/dark: depth order', DM2: 'Light/dark: band turns light', DM3: 'Light/dark: art stays the same', DM4: 'Light/dark: hue drift of the neutrals', DM5: 'Light/dark: fill/text in the other mode', DM6: 'Light/dark: contour stays', DM7: 'Light/dark: really dark', DM8: 'Light/dark: hue of the brand dark', DM9: 'Light/dark: brand surface keeps its text colour', KW1: 'Heading ≤ 8 words', GR1: 'No device frames', PH1: 'Photo or logo instead of a placeholder',
    F1: 'Hero action above the fold', L7: 'empty bordered grid cell', WG1: 'Foundations: exactly one h1', WG2: 'Foundations: image alt', WG3: 'Foundations: field with label', WG4: 'Foundations: head (lang, title, viewport)', WG5: 'Foundations: link/button with a name', WG6: 'Foundations: search and sharing', WG7: 'Foundations: outline', WG8: 'Foundations: media with sizes', WG9: 'Foundations: images', WG10: 'Foundations: page weight', WG11: 'Foundations: third-party hosts and fonts'
  };
  var ORDER = Object.keys(NAMEN);

  var DB = document.body.getAttribute('data-breiten');
  var BREITEN = (DB == null ? '1440,390' : DB).split(',').filter(Boolean).map(function (x) { return isNaN(+x) ? x : +x; });
  var got = {}, fertig = false;
  var EXTRA = window.__PRUEF_EXTRA || {};

  Object.keys(EXTRA).forEach(function (k) { if (EXTRA[k]) { var kk = isNaN(+k) ? k : +k; got[kk] = EXTRA[k]; if (BREITEN.indexOf(kk) < 0) BREITEN.push(kk); } });
  addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.pruef) return;
    var zahlen = BREITEN.filter(function (b) { return typeof b === 'number'; });
    var w = d.modus ? d.modus : zahlen.reduce(function (a, b) { return Math.abs(b - d.breite) < Math.abs(a - d.breite) ? b : a; });
    got[w] = d;
    if (BREITEN.every(function (b) { return got[b]; })) schreiben();
  });
  setTimeout(function () { schreiben(); }, +(document.body.getAttribute('data-timeout') || 9000));

  function b64(s) { var b = new TextEncoder().encode(s), out = ''; for (var i = 0; i < b.length; i += 8192) out += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(out); }
  function schreiben() {
    if (fertig) return; fertig = true;
    var zeilen = [], fehler = [], alle = [], ms = [];
    BREITEN.forEach(function (b) {
      var d = got[b];
      if (!d) { fehler.push('Width ' + b + ': no measurement (page does not load or script error)'); return; }
      if (d.fehler) { fehler.push('Width ' + b + ': ' + d.fehler.split('\n').slice(0, 2).join(' | ')); return; }
      if (d.res.ms) ms.push(b + ':' + d.res.ms + 'ms');
      d.res.v.forEach(function (x) { x.w = b; alle.push(x); });
    });

    var map = {}, liste = [];
    alle.forEach(function (x) {
      var k = [x.r, x.sek, x.loc, x.ist, x.soll].join('|');
      if (map[k]) { if (map[k].ws.indexOf(x.w) < 0) map[k].ws.push(x.w); map[k].n = Math.max(map[k].n || 1, x.n || 1); return; }
      x.ws = [x.w]; map[k] = x; liste.push(x);
    });
    var gruppen = {};
    liste.forEach(function (x) { (gruppen[x.r] = gruppen[x.r] || []).push(x); });
    var regeln = ORDER.filter(function (r) { return gruppen[r]; });
    var budget = 57 - fehler.length, pro = regeln.length ? Math.max(2, Math.floor(budget / regeln.length) - 1) : 0;

    var frei = budget - regeln.reduce(function (s, r) { return s + 1 + Math.min(pro, gruppen[r].length); }, 0);
    fehler.forEach(function (f) { zeilen.push('ERROR ' + f); });
    regeln.forEach(function (r) {
      var g = gruppen[r];
      zeilen.push(r + ' ' + NAMEN[r] + ' – ' + g.length + ' finding' + (g.length === 1 ? '' : 's'));
      var n = Math.min(g.length, pro);
      if (g.length > n && frei > 0) { var mehr = Math.min(frei, g.length - n); n += mehr; frei -= mehr; }
      if (g.length > n) n -= 1;
      g.slice(0, n).forEach(function (x) {
        var wtxt = x.ws.sort(function (a, b) { return (+b || 0) - (+a || 0); }).join('+').replace('reduziert', 'reduced motion');
        zeilen.push('  ' + r + ' ' + wtxt + ' ' + x.sek + (x.loc ? ' ' + x.loc : '') + ': ' + x.ist + (x.n > 1 ? ' (×' + x.n + ')' : '') + ' | target ' + x.soll + ' → ' + x.fix);
      });
      if (g.length > n) zeilen.push('  … ' + (g.length - n) + ' more ' + r + ' findings (check again after fixing)');
    });
    var total = liste.length;
    zeilen.push(total ? total + ' finding' + (total === 1 ? '' : 's') + ' (' + regeln.length + ' rule' + (regeln.length === 1 ? '' : 's') + ')' + (fehler.length ? ', ' + fehler.length + ' measurement error' + (fehler.length === 1 ? '' : 's') : '') : (fehler.length ? 'Check incomplete: ' + fehler.length + ' measurement error' + (fehler.length === 1 ? '' : 's') : 'No findings'));

    var ma = null; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (!ma && i && i.muster_anteil) ma = i.muster_anteil; });
    if (ma && (ma.muster + ma.abgeleitet) > 0) {
      var ges = ma.muster + ma.abgeleitet;
      zeilen.push('Hint (no rule): ' + ma.muster + ' of ' + ges + ' sections are patterns, ' + ma.abgeleitet + ' derived via GRAMMAR (' + Math.round(ma.abgeleitet / ges * 100) + ' %) – use a pattern only when its "Job" fits.' + (ma.ohne_grund.length ? ' Without a reason (data-muster-grund): ' + ma.ohne_grund.slice(0, 8).join(', ') + (ma.ohne_grund.length > 8 ? ' …' : '') + '.' : ''));
    }

    var abl = null; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (!abl && i && i.ableitung && i.ableitung.length) abl = i.ableitung; });
    if (abl) {
      var kop = abl.filter(function (a) { return a.kopie.length; });
      zeilen.push('Info AB1 (not a rule): ' + abl.map(function (a) { return (a.id || '?') + ' ' + a.form; }).join(' · ') + (kop.length ? ' – demo shape 1:1: ' + kop.map(function (a) { return (a.id || '?') + ' = ' + a.kopie.join('/'); }).join(', ') + ' → does the content really fit this shape? Otherwise derive (BUILD-GUIDE §3 step 2).' : ' – no demo shape 1:1.'));
    }

    var sq = null; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (!sq && i && i.signatur) sq = i.signatur; });
    if (sq) zeilen.push('Info signature share (no rule, no quota): ' + sq.muster + ' signature patterns' + (sq.ids.length ? ' (' + sq.ids.join(', ') + ')' : '') + ' + ' + sq.abgeleitet + ' derived sections with signature parts = ' + (sq.muster + sq.abgeleitet) + ' of ' + sq.abschnitte + ' sections – a signature pattern only where the content has its shape; never reshape content to reach a share.');

    var rs = null; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (rs == null && i && i.rohe_stufen != null) rs = i.rohe_stufen; });
    if (rs) zeilen.push('Hint: ' + rs + ' raw var(--sp-…) in page CSS (target 0, role tokens from rules/tokens.css §13).');

    var ko = null; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (!ko && i && i.kopie) ko = i.kopie; });
    if (ko && (ko.abschnitte[0] + ko.grafiken[0]) > 0) {
      var pz = function (a) { return a[0] ? Math.round(a[1] / a[0] * 100) + ' %' : '–'; };
      zeilen.push('Hint KD1 copy distance' + (ko.streng ? ' (strict)' : ' (no rule)') + ': ' + ko.abschnitte[1] + ' of ' + ko.abschnitte[0] + ' sections (' + pz(ko.abschnitte) + ') and ' + ko.grafiken[1] + ' of ' + ko.grafiken[0] + ' graphics (' + pz(ko.grafiken) + ') resemble a template ≥ ' + ko.schwelle + ' (pattern demo, vignette).' + (ko.streng ? '' : ' No-copy test: PRUEF_KOPIE=streng or <main data-kopie="verboten">.'));
    }

    var hg = {}, hr = [];
    BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (!i || !i.hinweise) return; i.hinweise.forEach(function (h) {
      var p = h.split('|'), key = p[0] + ' ' + p[1], txt = (typeof b === 'number' ? b + ' ' : '') + p.slice(2).join('|');
      if (!hg[key]) { hg[key] = []; hr.push(key); }
      var ohneB = p.slice(2).join('|'); if (!hg[key].some(function (x) { return x.replace(/^\d+ /, '') === ohneB; })) hg[key].push(txt);
    }); });
    hr.forEach(function (key) { var g = hg[key]; zeilen.push(key + ' (no rule, ' + g.length + '×):'); g.slice(0, 4).forEach(function (h) { zeilen.push('  ' + h); }); if (g.length > 4) zeilen.push('  … ' + (g.length - 4) + ' more'); });

    var fpi = null; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (!fpi && i && i.fp1) fpi = { b: b, i: i.fp1 }; });
    if (fpi) {
      fpi.i.wahl.forEach(function (w) { zeilen.push('Info FP1 choice (never a finding): ' + w); });
      var hs = []; BREITEN.forEach(function (b) { var i = got[b] && got[b].res && got[b].res.info; if (i && i.fp1) i.fp1.hinweise.forEach(function (h) { var t = (typeof b === 'number' ? b + ' ' : '') + h; if (hs.indexOf(t) < 0) hs.push(t); }); });
      if (hs.length) { zeilen.push('Hint FP1 normal band (no rule, ' + hs.length + '× outside p10–p90):'); hs.slice(0, 8).forEach(function (h) { zeilen.push('  ' + h); }); if (hs.length > 8) zeilen.push('  … ' + (hs.length - 8) + ' more'); }
    }
    var out = document.getElementById('pruef-out');
    out.setAttribute('data-n', String(total + fehler.length));
    out.setAttribute('data-fehler', String(fehler.length));
    out.setAttribute('data-ms', ms.join(' '));
    /* measured value names: shown in English */
var ENW = { pad: 'pad', oben: 'top', unten: 'bottom', leer: 'empty', innen: 'inner', seite: 'side', ueberhang: 'overhang', teile: 'parts', je: 'per', akzente: 'accents', groessen: 'sizes', spalten: 'columns', zeilen: 'rows', liste: 'list', luft: 'air', tabelle: 'table', zeichen: 'chars', zelle: 'cell', titel: 'title', kopf: 'head', inhalt: 'content', objekt: 'object', grafik: 'graphic', anteil: 'share', dichte: 'density', abstand: 'gap', links: 'left', rechts: 'right', schriftgroesse: 'font_size', textbreite: 'text_width', zeile: 'line', abschluss: 'closing', dunkel: 'dark', reihe: 'row', fenster: 'window', buehne: 'stage', zentriert: 'centred', keine: 'none', kein: 'none', ueberzeile: 'eyebrow', abgeleitet: 'derived', block: 'block', text: 'text' };
function enWerte(t) { return t.replace(/(?<![\w-])[a-z]+(?:_[a-z0-9]+)+(?![\w-])/g, function (w) { var p = w.split('_'); return p.some(function (x) { return ENW.hasOwnProperty(x) && ENW[x] !== x; }) ? p.map(function (x) { return ENW.hasOwnProperty(x) ? ENW[x] : x; }).join('_') : w; })
  .replace(/(?<![\w-])(zentriert|links)\+buehne(?![\w-])/g, function (w, a) { return ENW[a] + '+stage'; })
  .replace(/(?<![\w-])(akzente|teile|groessen|spalten|dichte|schriftgroesse|fenster|buehne|zentriert|keine|kein|ueberzeile|abgeleitet)(?![\w-])/g, function (w) { return ENW[w]; })
  .replace(/(?<![\w-])links(?= \d| \+|,)/g, 'left'); }
out.setAttribute('data-b64', b64(enWerte(zeilen.join('\n'))));
    if (got.reduziert) out.setAttribute('data-roh', b64(JSON.stringify(got.reduziert)));

    var bew = BREITEN.some(function (b) { var i = got[b] && got[b].res && got[b].res.info; return i && i.bewegt_nur; });
    out.setAttribute('data-bewegt', bew ? '1' : '0');
    if (BREITEN.some(function (b) { var i = got[b] && got[b].res && got[b].res.info; return i && i.nur; })) {
      var roh = {}; BREITEN.forEach(function (b) { if (typeof b === 'number' && got[b]) roh[b] = got[b]; });
      out.setAttribute('data-roh-alle', b64(JSON.stringify(roh)));
    }
    out.setAttribute('data-json', b64(JSON.stringify({ befunde: liste, info: BREITEN.map(function (b) { return got[b] && got[b].res && got[b].res.info; }) })));

    Array.prototype.forEach.call(document.querySelectorAll('iframe'), function (f) { try { f.src = 'about:blank'; f.remove(); } catch (e) {} });
    out.setAttribute('data-fertig', '1');
  }
})();
