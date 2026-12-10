

(function () {
  'use strict';
  var BASIS = {
    typo: { rollen: [], eine_fettstaerke_je_rolle: true, min_size: 13, min_size_ausnahmen: ['eyebrow-caps'], max_zeichen_zeile: 75, max_groessen_je_abschnitt: 6 },
    hierarchie: { groesste_zu_text_min: 1.9, h2_zu_text_min: 1.9 },
    abstand: { skala: [], abschnitt_y: [], kopf_zu_inhalt: [], naehe_innen_zu_aussen_max: 1, toleranz: 1 },
    achsen: { max_linke_kanten_je_abschnitt: 6, snap: 2, fast_gleich_max: 6 },
    gleichheit: { toleranz: 1, rhythmus_max_werte: 3 },
    kontrast: { text_min: 4.5, gross_text_min: 3, grenze_feld_fokus_min: 3, feld_flaeche_min: 1.04 },
    grafik: { anteil_min: 0.12, abschnitte_mit_grafik_min_anteil: 0.5, beschriftung_min: 13, selektor: '[data-grafik],.k-widget,.k-atmo,[role=img],[aria-hidden=true]' },

    bewegung: { dauer_skala_ms: [], toleranz_ms: 5, kurven: [], karte_hebt_nicht: true, reduziert_keine_bewegung: true }
  };
  function merge(a, b) {
    if (!b || typeof b !== 'object' || Array.isArray(b)) return b === undefined ? a : b;
    var o = {}; var k;
    for (k in a) o[k] = a[k];
    for (k in b) o[k] = (a && typeof a[k] === 'object' && !Array.isArray(a[k]) && a[k]) ? merge(a[k], b[k]) : b[k];
    return o;
  }
  var C = merge(merge(BASIS, window.__PRUEF_REGELN || {}), window.__PRUEF_REGELN2 || {});

  var SEITENTYP = (document.documentElement.getAttribute('data-seitentyp') || (document.querySelector('main[data-seitentyp], body[data-seitentyp]') || { getAttribute: function () { return ''; } }).getAttribute('data-seitentyp') || '').toLowerCase();

  var SEITENTYP_UNBEKANNT = !!(SEITENTYP && !(C.seitentypen && C.seitentypen[SEITENTYP]));
  if (SEITENTYP && C.seitentypen && C.seitentypen[SEITENTYP]) {
    var ST_ = C.seitentypen[SEITENTYP], ROLLEN_ALT = C.typo && C.typo.rollen;
    C = merge(C, ST_);
    if (ST_.typo && ST_.typo.rollen_ergaenzen && ROLLEN_ALT && ST_.typo.rollen) {
      var NAMEN_ = {}; ST_.typo.rollen.forEach(function (r) { NAMEN_[r.name] = 1; });
      C.typo.rollen = ROLLEN_ALT.filter(function (r) { return !NAMEN_[r.name]; }).concat(ST_.typo.rollen);
    }
  }

  var OFFEN = [];
  (function nullWeg(o, p) {
    Object.keys(o).forEach(function (k) {
      var x = o[k];
      if (x === null) { delete o[k]; if (C._quellwerte && Object.prototype.hasOwnProperty.call(C._quellwerte, p + k)) OFFEN.push(p + k); }
      else if (x && typeof x === 'object' && !Array.isArray(x) && k.charAt(0) !== '_') nullWeg(x, p + k + '.');
    });
  })(C, '');

  var REGELN_AUS = {}; (C.regeln_aus || []).forEach(function (r) { REGELN_AUS[r] = 1; });
  var ZONEN = C.zonen === 'container', ABSCHNITT_AUS = !!C.abschnitt_regeln_aus;

  var PROSA = (C.abstand && C.abstand.prosa) || null, PROSA_SEL = PROSA ? (PROSA.selektor || '.k-prose') : '';

  var QUELLE = !!window.__PRUEF_QUELLE;

  var NUR = window.__PRUEF_NUR || '';

  var SCHNELL = !!window.__PRUEF_SCHNELL;

  var TEIL = !!(window.__PRUEF_TEIL && NUR), TEIL_AUS = { KO1: 1, GV1: 1, H1: 1 };
  function teilAus(regel, ist, soll, agg) {
    return TEIL && (TEIL_AUS[regel] || (regel === 'A1' && agg && /^A1r\|/.test(agg)) || (regel === 'A2' && (/^between/.test(String(ist)) || / like in \d+ sections/.test(String(soll)))));
  }

  function istKatalog() { return !!document.querySelector('[data-katalog]:not([data-katalog="beschriftung"])'); }
  function imBereich(el) { try { return !!(el && el.closest && el.closest(NUR)); } catch (e) { return false; } }

  function bereichBewegt() {
    var els = []; try { document.querySelectorAll(NUR).forEach(function (b) { els.push(b); Array.prototype.push.apply(els, b.querySelectorAll('*')); }); } catch (e) { return true; }
    return els.some(function (e) {
      for (var i = 0; i < e.attributes.length; i++) if (/^data-(reveal|autoplay|k-|m-(router|count))/.test(e.attributes[i].name)) return true;
      return [null, '::before', '::after'].some(function (ps) { var n = getComputedStyle(e, ps).animationName; return n && n !== 'none'; });
    });
  }

  function handy() { return innerWidth < ((C && C.handy_bis_px) || 768); }

  function wv(x) {
    if (x && typeof x === 'object' && !Array.isArray(x)) { var k = String(innerWidth); if (x[k] != null) return x[k]; return handy() ? (x.mobil != null ? x.mobil : x['390']) : (x.desktop != null ? x.desktop : x['1440']); }
    return x;
  }

  function cfg(o, k) { if (!o) return undefined; if (handy() && o[k + '_handy'] != null) return o[k + '_handy']; return wv(o[k]); }

  function cfgD(o, k) { if (!o) return undefined; if (handy()) return o[k + '_handy'] != null ? o[k + '_handy'] : undefined; return wv(o[k]); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var REDUZIERT = /reduziert/.test(location.hash);
  if (REDUZIERT) { var pcss = document.getElementById('pruef-css'); if (pcss) pcss.disabled = true; }

  function vorbereiten() {
    try {
      var st = document.createElement('style'); st.id = 'pruef-scroll'; st.textContent = 'html,body{scroll-behavior:auto!important}';
      (document.head || document.documentElement).appendChild(st);
      ['lenis', '__lenis', 'locomotive', 'locomotiveScroll', 'locoScroll', 'scroller', 'smoother'].forEach(function (k) {
        var o = window[k]; if (o && typeof o === 'object' && typeof o.destroy === 'function') try { o.destroy(); } catch (e) {}
      });
      ['lenis', 'lenis-smooth', 'lenis-scrolling', 'lenis-stopped', 'has-scroll-smooth', 'has-scroll-init', 'has-scroll-scrolling'].forEach(function (c) {
        document.documentElement.classList.remove(c); if (document.body) document.body.classList.remove(c);
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-scroll-container],[data-lenis-content]'), function (c) { if (getComputedStyle(c).transform !== 'none') c.style.setProperty('transform', 'none', 'important'); });
      Array.prototype.forEach.call(document.querySelectorAll('[class*=cookie i],[id*=cookie i],[class*=consent i],[id*=consent i],[aria-label*=cookie i],[aria-labelledby*=cookie i],[aria-labelledby*=consent i]'), function (e) {
        if (!e.isConnected) return; var s = getComputedStyle(e);

        var kit = /(^|\s)k-/.test(e.getAttribute('class') || '') || e.closest('[class^="k-"],[class*=" k-"]') || e.querySelector('[class^="k-"],[class*=" k-"]');
        if (kit) return;
        if (s.position === 'fixed' || s.position === 'sticky' || e.tagName === 'DIALOG' || /dialog/.test(e.getAttribute('role') || '')) e.remove();
      });
    } catch (e) {}
  }
  function start() {
    vorbereiten();
    var p = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    if (REDUZIERT) { p.then(reduziertPass).catch(function (e) { parent.postMessage({ pruef: 1, modus: 'reduziert', breite: innerWidth, fehler: String(e && e.stack || e) }, '*'); }); return; }
    p.then(async function () {
      try {
        var H = document.documentElement.scrollHeight, step = Math.max(300, innerHeight * 0.7);
        var ps = SCHNELL ? [20, 40, 120] : [40, 80, 400];
        for (var y = 0; y < H; y += step) { scrollTo(0, y); await sleep(ps[0]); }
        scrollTo(0, H); await sleep(ps[1]); scrollTo(0, 0); await sleep(ps[2]);
        var t0 = performance.now();

        if (window.__PRUEF_FP === 'roh') { endzustand(); var fp = fpRoh(window.__PRUEF_FP_SEL || (C.fingerabdruck || {}).szenen_quelle || '[data-grafik]'); fp.szenen.concat(fp.abschnitte).forEach(function (x) { delete x.el; }); fp.ms = Math.round(performance.now() - t0); parent.postMessage({ pruef: 1, breite: innerWidth, fp: fp }, '*'); return; }
        var res = messen();
        res.ms = Math.round(performance.now() - t0);
        parent.postMessage({ pruef: 1, breite: innerWidth, res: res }, '*');
      } catch (e) {
        parent.postMessage({ pruef: 1, breite: innerWidth, fehler: String(e && e.stack || e) }, '*');
      }
    });
  }
  if (document.readyState === 'complete') setTimeout(start, 50); else addEventListener('load', function () { setTimeout(start, 50); });

  var W = 0, V = [], HW = [], CSC = new Map();
  function cs(el) { var c = CSC.get(el); if (!c) { c = getComputedStyle(el); CSC.set(el, c); } return c; }
  function px(v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function r05(n) { return Math.round(n * 2) / 2; }
  var cv = document.createElement('canvas'); cv.width = cv.height = 1;
  var cx = cv.getContext('2d', { willReadFrequently: true });
  var FC = new Map();
  function farbe(s) {
    if (!s) return [0, 0, 0, 0];
    var c = FC.get(s); if (c) return c;
    var m = s.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (m) { var a = m[4] === undefined ? 1 : (m[4].slice(-1) === '%' ? parseFloat(m[4]) / 100 : parseFloat(m[4])); c = [+m[1], +m[2], +m[3], a]; }
    else if (s === 'transparent') c = [0, 0, 0, 0];
    else { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); var d = cx.getImageData(0, 0, 1, 1).data; c = [d[0], d[1], d[2], d[3] / 255]; }
    FC.set(s, c); return c;
  }
  function blend(top, bot) { var a = top[3]; return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1]; }
  function lum(c) { function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
  function kontrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function hex(c) { return '#' + c.slice(0, 3).map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
  function stopsAus(bi) {
    var out = [], re = /(rgba?\([^)]*\)|color\([^)]*\)|#[0-9a-f]{3,8}\b|transparent)/gi, m;
    while ((m = re.exec(bi))) out.push(farbe(m[1]));
    return out;
  }

  function hintergrund(el) {
    var lagen = [], unbekannt = false, e, bisEl = null;
    for (e = el; e && e.nodeType === 1; e = e.parentElement) {
      var s = cs(e), bi = s.backgroundImage;
      if (bi && bi !== 'none') {
        var st = stopsAus(bi);
        if (/url\(/.test(bi)) unbekannt = true;
        if (st.length) lagen.push(st);
      }
      var bc = farbe(s.backgroundColor);
      if (bc[3] > 0) { lagen.push([bc]); if (bc[3] >= 0.999) { bisEl = e; break; } }
    }
    var kand = [[255, 255, 255, 1]];
    for (var i = lagen.length - 1; i >= 0; i--) {
      var neu = [];
      kand.forEach(function (k) { lagen[i].forEach(function (st) { neu.push(blend(st, k)); }); });
      var seen = {}; kand = neu.filter(function (c) { var key = c.slice(0, 3).map(Math.round).join(','); if (seen[key]) return false; seen[key] = 1; return true; }).slice(0, 24);
    }
    return { kand: kand, unbekannt: unbekannt, bisEl: bisEl };
  }
  var OP = new Map();
  function opaz(el) {
    if (!el || el.nodeType !== 1) return 1;
    if (OP.has(el)) return OP.get(el);
    var op = cs(el).opacity, o = (op === '' ? 1 : px(op)) * opaz(el.parentElement);
    OP.set(el, o); return o;
  }
  function weggeklappt(el, r) {
    for (var e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      var s = cs(e);
      if (s.overflowX !== 'visible' || s.overflowY !== 'visible') {
        var q = e.getBoundingClientRect();
        if (r.right <= q.left + 0.5 || r.left >= q.right - 0.5 || r.bottom <= q.top + 0.5 || r.top >= q.bottom - 0.5) return true;
      }
    }
    return false;
  }

  var ZR = new Map();
  function ziffernrolle(el) {
    var p = el.parentElement; if (!p) return false;
    if (ZR.has(p)) return ZR.get(p);
    var k = p.children, ok = k.length >= 10 && Array.prototype.every.call(k, function (c) { return c.children.length === 0 && c.textContent.trim().length <= 1; });
    ZR.set(p, ok); return ok;
  }
  function sichtbar(el) {
    if (!el || el.nodeType !== 1) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    var s = cs(el);
    if (s.visibility === 'hidden' || s.display === 'none') return false;
    if (opaz(el) < 0.1) return false;
    if (r.right < 0 || r.left > innerWidth + 400) return false;
    if (weggeklappt(el, r)) return false;
    return true;
  }
  function linienKanten(sec) {
    var out = [], all = sec.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var e = all[i], s = cs(e); if (s.position === 'absolute' || s.position === 'fixed' || !sichtbar(e)) continue;
      var r = e.getBoundingClientRect(); if (r.width < 40) continue;
      ['Top', 'Bottom'].forEach(function (k) {
        if (px(s['border' + k + 'Width']) >= 1 && s['border' + k + 'Style'] !== 'none' && farbe(s['border' + k + 'Color'])[3] > 0.04) {
          var y = k === 'Top' ? r.top : r.bottom; out.push({ top: y, bottom: y, left: r.left, right: r.right });
        }
      });
    }
    return out;
  }
  function hatBox(el) {
    var s = cs(el);
    if (farbe(s.backgroundColor)[3] > 0.04 || s.backgroundImage !== 'none') return true;
    if (s.boxShadow && s.boxShadow !== 'none') return true;
    var b = ['Top', 'Right', 'Bottom', 'Left'].filter(function (k) { return px(s['border' + k + 'Width']) >= 1 && s['border' + k + 'Style'] !== 'none' && farbe(s['border' + k + 'Color'])[3] > 0.04; });
    return b.length >= 3;
  }
  function familie(el) { return (cs(el).fontFamily.split(',')[0] || '').replace(/["']/g, '').trim().toLowerCase(); }
  function kurz(t, n) { t = (t || '').replace(/\s+/g, ' ').trim(); n = n || 40; return t.length > n ? t.slice(0, n) + '…' : t; }
  function loc(el) {
    if (!el || !el.tagName) return '?';
    var t = el.tagName.toLowerCase();
    var c = Array.prototype.find.call(el.classList || [], function (x) { return !/^(is-|js-|has-)/.test(x); });
    if (c) t += '.' + c; else if (el.id) t += '#' + el.id;
    var tx = el.tagName === 'svg' ? '' : (el.textContent || el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.getAttribute('name') || '');
    tx = kurz(tx, 40);
    if (tx) t += ' „' + tx + '“';
    return t;
  }
  var GSEL = C.grafik.selektor || '[data-grafik],.k-widget,.k-atmo';

  var GS0 = (C.grafik && C.grafik.selektoren) || {};
  var SEL = {
    buehne: GS0.buehne || '.k-stage,[data-grafik],.k-window',
    mock: GS0.mock || '.k-mini,.k-stage,.k-window,.k-vwin',
    rahmen: GS0.rahmen || '.k-window,.k-stage,.k-card__media,.k-card__visual,[data-grafik]',
    nicht_kopf: GS0.nicht_kopf || 'svg,img,canvas,video,picture,[data-grafik],.k-window,.k-stage,.k-flow,table,ul,ol,form',
    bewegt: GS0.bewegt || '[data-grafik],.k-card__visual,.k-window,.k-stage,[class*="k-vig"],[data-k-play]',
    bild: GS0.bild || '[data-grafik],.k-window,.k-flow,.k-widget,.k-atmo,.k-card__visual,.k-ticker,canvas,video'
  };

  var SZENE = C.szene_selektor || '[data-szene="scroll"]';
  function inSzene(el) { try { return !!(el && el.closest && el.closest(SZENE)); } catch (e) { return false; } }

  function dekoMock(el) { return cs(el).pointerEvents === 'none' && !el.closest('nav,header,footer,form,button,a,label'); }
  function inGrafik(el) { try { return !!(el.closest('svg') || el.closest(GSEL) || el.closest('canvas') || dekoMock(el)); } catch (e) { return !!el.closest('svg'); } }
  var SEKS = [], ZZR = new Set();

  function flussKinder(p) {
    return Array.prototype.filter.call(p.children, function (c) {
      if (/^(SCRIPT|STYLE|TEMPLATE|LINK|META|NOSCRIPT|BR)$/.test(c.tagName)) return false;
      var s = cs(c); if (s.display === 'none' || s.position === 'absolute' || s.position === 'fixed') return false;
      var r = c.getBoundingClientRect(); return r.height >= 1 && r.width >= 1;
    });
  }
  function semantisch(e) { return /^(SECTION|HEADER|FOOTER|NAV|ARTICLE|ASIDE)$/.test(e.tagName) || /^(banner|contentinfo|navigation|region)$/.test(e.getAttribute('role') || ''); }
  function hoch(e) { return e.getBoundingClientRect().height; }

  function karte(e) {
    if (!e || /^(HEADER|FOOTER|NAV|MAIN)$/.test(e.tagName)) return false;
    var kl = typeof e.className === 'string' ? e.className : '';
    if (/(^|\s)[\w-]*callout[\w-]*(\s|$)/.test(kl)) return true;
    if (e.querySelector('h1,h2')) return false;
    var st = cs(e); if (px(st.borderTopLeftRadius) < 4 && px(st.borderBottomRightRadius) < 4) return false;
    var rand = ['Top', 'Right', 'Bottom', 'Left'].filter(function (k) { return px(st['border' + k + 'Width']) >= 1 && !/none|hidden/.test(st['border' + k + 'Style']); }).length >= 3;
    return rand || (st.boxShadow && st.boxShadow !== 'none') || farbe(st.backgroundColor)[3] > 0.04;
  }
  function flaeche(e) { var bc = farbe(cs(e).backgroundColor); return bc[3] >= 0.95 ? bc.slice(0, 3).map(Math.round).join(',') : ''; }

  function splitReihe(r) {
    var kk = flussKinder(r); if (kk.length !== 2 || hoch(r) < 120) return false;
    var a = kk[0].getBoundingClientRect(), b = kk[1].getBoundingClientRect(), rw = r.getBoundingClientRect().width;
    if (a.width < rw * 0.25 || b.width < rw * 0.25) return false;
    var neben = a.right <= b.left + 2 || b.right <= a.left + 2;
    if (!neben && !(handy() && (a.bottom <= b.top + 2 || b.bottom <= a.top + 2))) return false;
    var ha = !!kk[0].querySelector('h2,h3,h4'), hb = !!kk[1].querySelector('h2,h3,h4');
    return ha !== hb && !flaeche(r) && cs(r).borderTopWidth === '0px' && cs(r).boxShadow === 'none';
  }
  function zickzack(e) {
    var ks = flussKinder(e); if (handy() && (cs(e).display === 'grid' || ks.length < 3)) return false;
    var n = ks.filter(splitReihe).length; return n >= 2 && n >= ks.length * 0.6;
  }

  function appZonen() {
    var out = [];
    function lauf(e, tiefe) {
      Array.prototype.forEach.call(e.children, function (k) {
        if (/^(SCRIPT|STYLE|TEMPLATE|LINK|META|NOSCRIPT|BR|svg)$/i.test(k.tagName) || !sichtbar(k)) return;
        var h = hoch(k);
        if (/^(NAV|HEADER|FOOTER)$/.test(k.tagName) || (tiefe === 0 && k.tagName === 'ASIDE')) { out.push(k); return; }
        if (h >= 40 && (hatBox(k) || /^(SECTION|ARTICLE|ASIDE|FORM|TABLE)$/.test(k.tagName))) { out.push(k); return; }
        if (tiefe < 12) lauf(k, tiefe + 1);
      });
    }
    lauf(document.body, 0);
    if (!out.length) out.push(document.querySelector('main') || document.body);
    return out.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left; });
  }
  function sektionen() {
    if (ZONEN) return appZonen();
    var out = [];
    function add(e) { if (out.indexOf(e) < 0 && sichtbar(e)) out.push(e); }
    function trenne(e) {
      var ks = flussKinder(e);
      if (ks.length === 1 && !semantisch(ks[0])) { var ein = ks[0]; while (flussKinder(ein).length === 1) ein = flussKinder(ein)[0]; if (flussKinder(ein).some(zickzack)) return true; }
      if (ks.length < 2) return false;
      if (zickzack(e) || ks.some(zickzack)) return true;
      if (e.tagName === 'MAIN' || e === document.body) return true;
      var mitKopf = ks.filter(function (k) { return hoch(k) >= 200 && !karte(k) && (k.querySelector('h1,h2') || /^(SECTION|ARTICLE)$/.test(k.tagName)); }).length;
      if (!/^(SECTION|ARTICLE)$/.test(e.tagName) && mitKopf >= 2) return true;
      var fe = flaeche(e) || (hintergrund(e).kand[0] || []).slice(0, 3).map(Math.round).join(',');
      return ks.some(function (k) { var f = flaeche(k); return f && f !== fe && hoch(k) >= 200 && k.getBoundingClientRect().width >= innerWidth * 0.95; }) && ks.filter(function (k) { return hoch(k) >= 120; }).length >= 2;
    }

    function zerlege(e, tiefe, wurzel) {
      if (tiefe > 12) { add(e); return; }
      var ks = flussKinder(e);
      if (!semantisch(e) && ks.length === 1) return zerlege(ks[0], tiefe + 1, wurzel || e.tagName === 'MAIN');

      if (wurzel && e.tagName === 'SECTION' && tiefe > 0 && !trenne(e)) { add(e); return; }
      if (!wurzel && !trenne(e)) { if ((hoch(e) >= 200 || semantisch(e)) && !karte(e)) add(e); return; }
      var zzEltern = ks.some(zickzack);
      ks.forEach(function (k) {
        var kk = flussKinder(k);
        if (/^(HEADER|FOOTER|NAV)$/.test(k.tagName)) { add(k); return; }
        if (zickzack(k)) { kk.forEach(function (r) { if (hoch(r) >= 40) { add(r); ZZR.add(r); } }); return; }
        if (zzEltern && hoch(k) >= 40 && !kk.some(zickzack)) { add(k); return; }
        if (!semantisch(k) && kk.length === 1) { zerlege(kk[0], tiefe + 1, k.tagName === 'MAIN'); return; }
        if (trenne(k)) { zerlege(k, tiefe + 1, false); return; }
        if (karte(k)) return;
        if (hoch(k) >= 200 || semantisch(k) && hoch(k) >= 40) add(k);
      });
    }
    zerlege(document.body, 0, true);
    if (!out.length) add(document.querySelector('main') || document.body);
    return out.sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
  }

  function rahmen(s) {
    if (!s) return false;
    if (/^(HEADER|FOOTER|NAV)$/.test(s.tagName) || /^(banner|contentinfo|navigation)$/.test(s.getAttribute('role') || '')) return true;
    return !!(s.querySelector('nav') && hoch(s) < 200);
  }
  function heroMarke(s) {
    var HM = '[data-muster="t1"],[data-muster="t2"],[data-muster="t3"],[data-muster="t4"],[data-abgeleitet="t1"],[data-abgeleitet="t2"],[data-abgeleitet="t3"],[data-abgeleitet="t4"]';
    return !!(s && (s.querySelector('h1') || s.matches(HM) || s.querySelector(HM) || s.closest(HM)));
  }
  function fuss(s) { return s && (s.tagName === 'FOOTER' || s.getAttribute('role') === 'contentinfo' || (s.querySelector('footer') && hoch(s.querySelector('footer')) > hoch(s) * 0.8)); }
  function sekVon(el) { for (var i = 0; i < SEKS.length; i++) if (SEKS[i].contains(el)) return SEKS[i]; return null; }
  function sekName(s) {
    if (!s) return '–';
    if (s.id) return '#' + s.id;
    var h = s.querySelector('h1,h2,h3'), t = h ? kurz(h.textContent, 22) : '';
    return s.tagName.toLowerCase() + '#' + (SEKS.indexOf(s) + 1) + (t ? ' „' + t + '“' : '');
  }
  function v(regel, el, ist, soll, fix, agg) {
    if (NUR && (regel === 'KO1' || !imBereich(el))) return;
    if (teilAus(regel, ist, soll, agg)) return;
    if (REGELN_AUS[regel] && !(regel === 'V1' && agg && agg.indexOf('V1b|') === 0)) return;
    if (ABSCHNITT_AUS && ((regel === 'A1' && /^section /.test(ist)) || (regel === 'A2' && /^(head|title→lead|between)/.test(ist)) || (regel === 'A2' && agg && /^A2[sk]\|/.test(agg)))) return;
    var s = el ? sekVon(el) : null;
    var bz = NUR ? el.closest(NUR) : null, bn = bz ? (bz.getAttribute('data-variante') || bz.id || bz.getAttribute('data-muster') || '') : '';
    V.push({ r: regel, w: W, sek: sekName(s), loc: el ? loc(el) : '', ist: String(ist), soll: String(soll), fix: fix, agg: agg ? agg + (bn ? '|' + bn : '') : null, nur: bn });
  }

  function hw(regel, el, ist, soll, fix, art) {
    if (NUR && (regel === 'KO1' || (el && !imBereich(el)))) return;
    if (TEIL && TEIL_AUS[regel]) return;
    if (REGELN_AUS[regel]) return;
    var t = (art || 'Hint') + '|' + regel + '|' + (el ? sekName(sekVon(el)) : 'Page') + ': ' + ist + (soll ? ' | ' + soll : '') + (fix ? ' → ' + fix : '');
    if (HW.indexOf(t) < 0) HW.push(t);
  }

  function ausnahmeVon(el) { var a = el && el.closest ? el.closest('[data-ausnahme]') : null; return a ? (a.getAttribute('data-ausnahme') || '').trim() : null; }
  function lp(regel, el, ist, soll, fix, agg, els) {
    var grund = null;
    (els && els.length ? els : [el]).some(function (e) { var g = ausnahmeVon(e); if (g) { grund = g; return true; } if (g === '' && grund == null) grund = ''; return false; });
    if (grund) { hw(regel, el, ist + ' – exception: "' + grund + '“', 'guardrail ' + soll, '', 'Exception'); return; }
    v(regel, el, ist, soll + (grund === '' ? ' (data-ausnahme without a reason does not count)' : ''), fix + ' – only if the content really needs it or the user asks: data-ausnahme="<reason>" on the section', agg);
  }

  function listen(v) { var out = [], d = 0, cur = ''; for (var i = 0; i < v.length; i++) { var ch = v[i]; if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; }
  function ms(v) { v = String(v).trim(); var n = parseFloat(v); if (isNaN(n)) return 0; return /ms$/.test(v) ? n : n * 1000; }
  var KW = { ease: [0.25, 0.1, 0.25, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1], 'ease-in-out': [0.42, 0, 0.58, 1] };
  function kurveZahl(e) { e = String(e).trim(); if (KW[e]) return KW[e]; var m = e.match(/^cubic-bezier\(([^)]*)\)$/); return m ? m[1].split(',').map(parseFloat) : null; }
  function kurveName(e) { e = String(e).trim(); if (KW[e]) return e; var k = kurveZahl(e); return k ? '(' + k.map(function (x) { return +x.toFixed(3); }).join(',') + ')' : e; }
  function kurveOk(e, endlos, B) {
    e = String(e).trim();
    if (/^linear\(/.test(e)) return B.feder_linear_erlaubt !== false;
    var erlaubt = (B.kurven || []).concat(endlos ? (B.kurven_nur_endlos || []) : []);
    if (e === 'linear' || /^steps/.test(e)) return erlaubt.indexOf(e) >= 0;
    var k = kurveZahl(e); if (!k) return true;
    return erlaubt.some(function (a) { var b = kurveZahl(Array.isArray(a) ? 'cubic-bezier(' + a.join(',') + ')' : a); return b && b.every(function (x, i) { return Math.abs(x - k[i]) <= 0.011; }); });
  }
  function bewegung() {
    var B = C.bewegung || {}, skala = B.dauer_skala_ms || [], kurven = B.kurven || [], tolm = B.toleranz_ms != null ? B.toleranz_ms : 5;
    var zusatz = B.dauer_ausnahmen_ms || [], info = { transitions: 0, animationen: 0, waapi: 0, css_lesbar: true };
    if (skala.length || kurven.length) {
      var pc = document.getElementById('pruef-css'); if (pc) pc.disabled = true;
      void document.body.offsetHeight;
      var funde = {};
      function merk(art, d, e, was, el, endlos) {
        if (d < 1) return;
        if (skala.length && !endlos && !skala.concat(zusatz).some(function (x) { return Math.abs(x - d) <= tolm; })) {
          var k1 = 'M1|' + art + '|' + Math.round(d); (funde[k1] = funde[k1] || { r: 'M1', el: el, n: 0, ist: art + ' ' + Math.round(d) + 'ms (' + was + ')', soll: skala.join('/') + 'ms ±' + tolm, fix: 'use a duration token: ' + naechste(d, skala) + 'ms (var(--dur-…)), no free values' }).n++;
        }
        if (kurven.length && !kurveOk(e, endlos, B)) {
          var k2 = 'M2|' + art + '|' + kurveName(e); (funde[k2] = funde[k2] || { r: 'M2', el: el, n: 0, ist: art + ' curve ' + kurveName(e) + ' (' + was + ' ' + Math.round(d) + 'ms)', soll: 'curve from bewegung.kurven', fix: (B.kurven_hinweis || 'use a curve token; never ease/ease-in-out as default') }).n++;
        }
      }
      var all = [document.documentElement].concat(Array.prototype.slice.call(document.getElementsByTagName('*')));
      for (var i = 0; i < all.length; i++) {
        var el = all[i]; if (/^(SCRIPT|STYLE|HEAD|META|LINK|TITLE)$/.test(el.tagName)) continue;
        var s = getComputedStyle(el);
        if (s.transitionDuration && s.transitionDuration !== '0s') {
          var tp = listen(s.transitionProperty), td = listen(s.transitionDuration), te = listen(s.transitionTimingFunction);
          if (!(tp.length === 1 && tp[0] === 'none')) td.forEach(function (d, j) { var x = ms(d); if (x >= 1) { info.transitions++; merk('transition', x, te[j % te.length], tp[j % tp.length], el, false); } });
        }
        if (s.animationName && s.animationName !== 'none') {
          var an = listen(s.animationName), ad = listen(s.animationDuration), ae = listen(s.animationTimingFunction), ai = listen(s.animationIterationCount);
          an.forEach(function (nm, j) { if (nm === 'none') return; var x = ms(ad[j % ad.length]); if (x >= 1) { info.animationen++; merk('animation', x, ae[j % ae.length], nm, el, ai[j % ai.length] === 'infinite'); } });
        }
      }
      if (document.getAnimations) document.getAnimations().forEach(function (a) {
        if (typeof CSSAnimation !== 'undefined' && (a instanceof CSSAnimation || a instanceof CSSTransition)) return;
        var eff = a.effect; if (!eff || !eff.getTiming) return;
        var t = eff.getTiming(), d = typeof t.duration === 'number' ? t.duration : 0;
        info.waapi++; merk('WAAPI', d, t.easing || 'linear', 'element.animate', eff.target || null, t.iterations === Infinity);
      });
      if (pc) pc.disabled = false;
      void document.body.offsetHeight;
      CSC = new Map(); OP = new Map();
      Object.keys(funde).forEach(function (k) { var f = funde[k]; v(f.r, f.el, f.ist, f.soll, f.fix, k); for (var n = 1; n < f.n; n++) v(f.r, f.el, f.ist, f.soll, f.fix, k); });
    }

    if (B.karte_hebt_nicht) {
      var hebt = function (st) {
        function nz(x) { x = String(x || '').trim(); return x && !/^(0|0px|0rem|0em|0%|none|initial|unset|inherit)$/.test(x) && !/\*\s*0\s*\)/.test(x) && !/^calc\(\s*var\([^)]*\)\s*\*\s*0\s*\)$/.test(x); }
        var t = st.getPropertyValue('transform'), tr = st.getPropertyValue('translate'), ty = st.getPropertyValue('--tw-translate-y'), m;
        if (t) {
          if ((m = t.match(/translateY\(([^)]*)\)/)) && nz(m[1])) return t;
          if ((m = t.match(/translate(?:3d)?\(([^,)]*),([^,)]*)/)) && nz(m[2])) return t;
          if ((m = t.match(/matrix\(([^)]*)\)/)) && Math.abs(parseFloat(m[1].split(',')[5])) >= 0.5) return t;
        }
        if (tr) { var p = listen(tr.replace(/\s+(?![^(]*\))/g, ',')); if (p[1] && nz(p[1])) return 'translate: ' + tr; }
        if (ty && nz(ty)) return '--tw-translate-y: ' + ty;
        return '';
      };
      var gesehenM3 = {}, unlesbar = 0;
      var lauf = function (liste, ctx) {
        Array.prototype.forEach.call(liste, function (r) {
          if (typeof CSSStyleRule !== 'undefined' && r instanceof CSSStyleRule) {
            var sel = r.selectorText, full = ctx ? (/&/.test(sel) ? sel.replace(/&/g, ':is(' + ctx + ')') : ':is(' + ctx + ') ' + sel) : sel;
            pruefHover(full, r.style); pruefRuhe(full, r.style);
            if (r.cssRules && r.cssRules.length) lauf(r.cssRules, full);
          } else if (r.cssRules) {
            if (typeof CSSMediaRule !== 'undefined' && r instanceof CSSMediaRule && /prefers-reduced-motion:\s*reduce/.test(r.media.mediaText)) return;
            lauf(r.cssRules, ctx);
          } else if (ctx && r.style) { pruefHover(ctx, r.style); pruefRuhe(ctx, r.style); }
        });
      };
      var pruefHover = function (sel, st) {
        if (!/:hover/.test(sel)) return;
        var wert = hebt(st); if (!wert) return;
        var basis = sel.replace(/:hover/g, '').replace(/:is\(\s*\)/g, '*').replace(/:not\(\s*\)/g, '');
        var els; try { els = document.querySelectorAll(basis); } catch (e) { return; }
        Array.prototype.some.call(els, function (el) {
          if (!sichtbar(el) || el.closest('svg')) return false;
          var r = el.getBoundingClientRect();
          var karte = r.width >= 120 && r.height >= 80 && (hatBox(el) || /card|karte|tile|kachel/i.test(el.className && el.className.baseVal == null ? el.className : ''));
          if (!karte) return false;
          var k = 'M3|' + sig(el); if (gesehenM3[k]) return true; gesehenM3[k] = 1;
          v('M3', el, 'hover lifts the card (' + kurz(wert, 40) + ')', 'no lift: tone instead of movement', 'change hover only via surface, shadow alpha or border; remove transform on cards (no arrow nudge inside either: M9)', k);
          return true;
        });
      };

      var gesehenM9 = {};
      var BEWEGT = /^(translate|transform|scale|rotate|margin|padding|gap|row-gap|column-gap|left|right|top|bottom|inset|width|height|min-width|max-width|letter-spacing|justify-content|align-items|font-size|border-width)/;
      var pruefRuhe = function (sel, st) {
        if (!/:hover/.test(sel)) return;
        var props = []; for (var i = 0; i < st.length; i++) if (BEWEGT.test(st[i])) props.push(st[i]);
        if (!props.length) return;
        var basis = sel.replace(/:hover/g, '').replace(/:is\(\s*\)/g, '*').replace(/:not\(\s*\)/g, '');
        var els; try { els = document.querySelectorAll(basis); } catch (e) { return; }
        Array.prototype.some.call(els, function (el) {
          var ctl = el.closest('a, button, [role="button"], summary, label'); if (!ctl || !sichtbar(ctl)) return false;
          var icons = ctl.querySelectorAll('svg, [class*="knob"], [class*="icon"], [class*="pfeil"], [class*="arrow"]');
          if (!icons.length) return false;
          var k = 'M9|' + sig(ctl); if (gesehenM9[k]) return true;
          var mass = function () { var c = ctl.getBoundingClientRect(); return Array.prototype.map.call(icons, function (ic) { var r = ic.getBoundingClientRect(); return [r.top - c.top, c.bottom - r.bottom, r.left - c.left, c.right - r.right]; }); };
          var vor = mass(), alt = [], tr = [];
          [ctl].concat(Array.prototype.slice.call(ctl.querySelectorAll('*'))).forEach(function (x) { tr.push([x, x.style.getPropertyValue('transition'), x.style.getPropertyPriority('transition')]); x.style.setProperty('transition', 'none', 'important'); });
          props.forEach(function (p) { alt.push([p, el.style.getPropertyValue(p), el.style.getPropertyPriority(p)]); el.style.setProperty(p, st.getPropertyValue(p), 'important'); });
          var nach = mass();
          alt.forEach(function (a) { if (a[1]) el.style.setProperty(a[0], a[1], a[2]); else el.style.removeProperty(a[0]); });
          tr.forEach(function (a) { if (a[1]) a[0].style.setProperty('transition', a[1], a[2]); else a[0].style.removeProperty('transition'); });
          var d = 0, seite = ''; vor.forEach(function (v0, i) { ['top', 'bottom', 'left', 'right'].forEach(function (n, j) { var x = Math.abs(nach[i][j] - v0[j]); if (x > d) { d = x; seite = n; } }); });
          if (d <= 1) return false;
          gesehenM9[k] = 1;
          v('M9', ctl, 'hover moves the icon by ' + Math.round(d * 10) / 10 + ' px (' + seite + '; ' + props.join(', ') + ')', 'icon distance to the top/bottom/left/right edge equal at rest and on hover (±1 px)', 'hover only via colour, surface or opacity; remove translate/transform/padding/gap from the :hover rule', k);
          return true;
        });
      };
      Array.prototype.forEach.call(document.styleSheets, function (sh) { var rs; try { rs = sh.cssRules; } catch (e) { unlesbar++; return; } if (rs) lauf(rs, ''); });
      info.css_unlesbar = unlesbar;
    }
    return info;
  }

  async function reduziertPass() {
    W = innerWidth; V = []; CSC = new Map(); OP = new Map();
    var B = C.bewegung || {}, info = { reduziert: matchMedia('(prefers-reduced-motion: reduce)').matches };
    await sleep(900);
    SEKS = sektionen();
    var treffer = {};
    function probe() {
      if (!document.getAnimations) return;
      document.getAnimations().forEach(function (a) {
        if (a.playState !== 'running') return;
        var eff = a.effect; if (!eff || !eff.target || !eff.getComputedTiming) return;
        var ct = eff.getComputedTiming(), t = eff.getTiming();
        var d = typeof t.duration === 'number' ? t.duration : (typeof ct.duration === 'number' ? ct.duration : 0);
        if (!(d >= 1)) return;
        var props = [];
        if (typeof CSSTransition !== 'undefined' && a instanceof CSSTransition) props = [a.transitionProperty];
        else try { eff.getKeyframes().forEach(function (k) { Object.keys(k).forEach(function (p) { if (props.indexOf(p) < 0) props.push(p); }); }); } catch (e) {}
        var bad = props.filter(function (p) { return /^(transform|translate|scale|rotate|opacity|offset-distance|filter)$/.test(p); });
        if (!bad.length) return;
        var tg = eff.target.nodeType === 1 ? eff.target : null; if (!tg || !sichtbar(tg)) return;
        var name = a.animationName || (a.transitionProperty ? 'transition ' + a.transitionProperty : 'element.animate');
        var k = 'M4|' + sig(tg) + '|' + name;
        if (!treffer[k]) treffer[k] = { el: tg, ist: name + ' moves ' + bad.join('+') + ' ' + Math.round(d) + 'ms' + (t.iterations === Infinity ? ' endless' : ''), n: 0 };
        treffer[k].n++;
      });
    }
    probe();
    var H = document.documentElement.scrollHeight, step = Math.max(300, innerHeight * 0.8);
    for (var y = 0; y < H && y < 60000; y += step) { scrollTo(0, y); await sleep(90); probe(); }
    scrollTo(0, 0); await sleep(200); probe();
    if (B.reduziert_keine_bewegung !== false) Object.keys(treffer).forEach(function (k) {
      var t = treffer[k];
      v('M4', t.el, t.ist + ' despite reduced motion', 'no transform/opacity animation', 'under @media (prefers-reduced-motion: reduce) set duration to 0 via --motion-on or animation: none; colour transitions may stay', k);
    });
    var out = [], idx = {};
    V.forEach(function (x) { if (idx[x.agg] != null) { out[idx[x.agg]].n = (out[idx[x.agg]].n || 1) + 1; return; } idx[x.agg] = out.length; out.push(x); });
    info.animationen = Object.keys(treffer).length;
    parent.postMessage({ pruef: 1, modus: 'reduziert', breite: innerWidth, res: { v: out, info: info, ms: 0 }, fehler: info.reduziert ? null : 'prefers-reduced-motion not emulated (Chrome switch missing)' }, '*');
  }

  function kat(el, art) { return !!(el && el.closest && el.closest('[data-katalog~="' + art + '"]')); }

  function katBlock(el) { var k = el && el.closest ? el.closest('[data-katalog]') : null; if (!k) return false; var w = (k.getAttribute('data-katalog') || '').trim(); return w === '' || /(^|\s)abschnitt(\s|$)/.test(w); }
  var ZELLEN = new Map();
  function zelleId(el) { var z = el && el.closest ? el.closest('[data-katalog~="zelle"]') : null; if (!z) return ''; if (!ZELLEN.has(z)) ZELLEN.set(z, ZELLEN.size + 1); return 'z' + ZELLEN.get(z); }

  var AUTO_SEL = null;
  function autoOben(el) {
    if (!AUTO_SEL) {
      AUTO_SEL = [];
      var lauf = function (rs) { Array.prototype.forEach.call(rs, function (r) {
        if (r.style && r.selectorText && /^auto$/.test((r.style.getPropertyValue('margin-top') || r.style.getPropertyValue('margin-block-start') || '').trim())) AUTO_SEL.push(r.selectorText);
        if (r.cssRules && !(r.style && r.selectorText)) lauf(r.cssRules);
      }); };
      Array.prototype.forEach.call(document.styleSheets, function (sh) { try { lauf(sh.cssRules); } catch (e) {} });
    }
    return AUTO_SEL.some(function (s) { try { return el.matches(s); } catch (e) { return false; } });
  }

  var INLINE = /^(inline|contents)$/;

  function textkunst(el) { var sel = (C && C.grafik && C.grafik.textkunst_selektor) || 'pre.k-ascii, .k-ascii, [data-textkunst], [data-grafik] pre:not([data-text])';
    try { if (el && el.closest && el.closest(sel) && !el.closest('[data-text]')) return true; } catch (e) { return false; }

    if (!el || el.closest('[data-text]') || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(el.tagName)) return false;
    var t = (el.textContent || '').replace(/\s+/g, ''); if (t.length < 24 || t.length > 20000) return false;
    var an = (t.match(/[A-Za-z0-9\u00C0-\u024F]/g) || []).length; return an / t.length < 0.25; }
  function textElemente() {
    var out = [], all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION|TITLE|TEXTAREA|title|desc|style)$/.test(el.tagName)) continue;
      if (kat(el, 'beschriftung')) continue;
      if (textkunst(el)) continue;
      var tn = [], txt = '';
      for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) { tn.push(n); txt += n.nodeValue; }
      if (!tn.length) continue;
      var s = cs(el);
      if (s.visibility === 'hidden' || s.display === 'none') continue;
      var rects = [], L = 1e9, T = 1e9, R = -1e9, B = -1e9;
      tn.forEach(function (n) {
        var rg = document.createRange(); rg.selectNodeContents(n);
        Array.prototype.forEach.call(rg.getClientRects(), function (q) {
          if (q.width < 1 || q.height < 1) return;
          rects.push({ left: q.left, right: q.right, top: q.top, bottom: q.bottom, width: q.width, height: q.height });
          L = Math.min(L, q.left); T = Math.min(T, q.top); R = Math.max(R, q.right); B = Math.max(B, q.bottom);
        });
      });
      if (!rects.length || R - L < 2 || B - T < 2) continue;
      if (opaz(el) < 0.1) continue;
      var box = { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T };
      if (R < 0 || L > innerWidth + 400) continue;
      var er = el.getBoundingClientRect();
      if (er.width <= 2 && er.height <= 2) continue;
      if (weggeklappt(el, box)) continue;
      if (ziffernrolle(el)) continue;
      var fs = px(s.fontSize), lh = s.lineHeight === 'normal' ? fs * 1.2 : px(s.lineHeight);
      var parentTxt = el.parentElement && Array.prototype.some.call(el.parentElement.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); });
      out.push({ el: el, tn: tn, rects: rects, box: box, txt: txt.replace(/\s+/g, ' ').trim(), fs: fs, fw: px(s.fontWeight), lh: lh, ff: familie(el), tag: el.tagName.toLowerCase(),
        inline: INLINE.test(s.display) && parentTxt, gr: inGrafik(el), s: s });
    }
    return out;
  }

  function kinder(p) {
    var out = [];
    Array.prototype.forEach.call(p.children, function (c) {
      if (/^(SCRIPT|STYLE|BR|TEMPLATE|LINK|META)$/.test(c.tagName)) return;
      var s = cs(c);
      if (s.display === 'contents') { kinder(c).forEach(function (x) { out.push(x); }); return; }
      if (s.display === 'none' || s.display === 'inline' || s.position === 'absolute' || s.position === 'fixed') return;
      if (!sichtbar(c)) return;
      out.push(c);
    });
    return out;
  }
  function gestapelt(p) {
    var ks = kinder(p), out = [];
    var ps = cs(p);
    if (/flex|grid/.test(ps.display) && /space|center|end/.test(ps.justifyContent + ' ' + ps.alignContent) && /column|grid/.test(ps.flexDirection + ps.display)) return out;

    if (/flex/.test(ps.display) && /column/.test(ps.flexDirection)) ks = ks.slice().sort(function (x, y) { return x.getBoundingClientRect().top - y.getBoundingClientRect().top; });

    if (/flex|grid/.test(ps.display) && ks.some(function (k) { return cs(k).order !== '0'; })) {
      var rs = ks.map(function (k) { return k.getBoundingClientRect(); });
      ks.forEach(function (k, j) {
        var b = rs[j], best = -1;
        rs.forEach(function (a, i) { if (i !== j && b.top >= a.bottom - 0.5 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0 && (best < 0 || a.bottom > rs[best].bottom)) best = i; });
        if (best >= 0) out.push({ a: ks[best], b: k, gap: r05(b.top - rs[best].bottom) });
      });
      return out;
    }
    for (var i = 1; i < ks.length; i++) {
      var a = ks[i - 1].getBoundingClientRect(), b = ks[i].getBoundingClientRect();
      if (b.top >= a.bottom - 0.5 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0) out.push({ a: ks[i - 1], b: ks[i], gap: r05(b.top - a.bottom) });
    }
    return out;
  }
  function aufSkala(g, sk, tol) { if (!sk || !sk.length) return true; return sk.some(function (x) { return Math.abs(g - x) <= tol; }); }
  function naechste(g, sk) { var s = sk.slice().sort(function (a, b) { return Math.abs(a - g) - Math.abs(b - g); }); return s.slice(0, 2).sort(function (a, b) { return a - b; }).join(' or '); }

  function musterId(el) {
    var m = el && el.closest ? (el.closest('[data-muster]') || el.querySelector('[data-muster]')) : null, id = m ? (m.getAttribute('data-muster') || '').trim().toLowerCase() : '';
    return /^t\d+$/.test(id) ? id : '';
  }

  function endzustand() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-k-play],[data-reveal],[data-k-reveal],[data-k-woerter],[data-k-folge]'), function (e) { e.classList.add('is-in'); });
    void document.body.offsetHeight;
    if (document.getAnimations) document.getAnimations().forEach(function (a) {
      try { var t = a.effect && a.effect.getTiming ? a.effect.getTiming() : null; if (t && t.iterations === Infinity) return; a.finish(); } catch (e) {}
    });
    void document.body.offsetHeight;
    CSC = new Map(); OP = new Map();
  }
  function sig(el) { var c = Array.prototype.find.call(el.classList, function (x) { return !/^(is-|js-|has-)/.test(x) && !/--/.test(x); }); return el.tagName.toLowerCase() + (c ? '.' + c : ''); }
  function sichtbareBoxen(sec) {
    var out = [];
    var all = sec.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var e = all[i], s = cs(e);
      if (s.position === 'absolute' || s.position === 'fixed') continue;
      var kl = e.closest('.k-header, header:has(nav)'); if (kl && kl !== sec && sec.contains(kl)) continue;
      var direkt = Array.prototype.some.call(e.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); });
      if (!(direkt || /^(svg|IMG|CANVAS|VIDEO|INPUT|SELECT|TEXTAREA|BUTTON)$/.test(e.tagName) || hatBox(e))) continue;
      var abs = false;
      for (var a = e.parentElement; a && a !== sec; a = a.parentElement) { var sa = cs(a).position; if (sa === 'absolute' || sa === 'fixed') { abs = true; break; } }
      if (abs || !sichtbar(e)) continue;
      var r = e.getBoundingClientRect();

      if (s.display === 'inline') {
        for (var bl = e.parentElement; bl && bl !== sec && cs(bl).display === 'inline'; bl = bl.parentElement) {}
        if (bl) { var br = bl.getBoundingClientRect(), t = Math.max(r.top, br.top), u = Math.min(r.bottom, br.bottom);
          if (u > t) r = { top: t, bottom: u, left: r.left, right: r.right, width: r.width, height: u - t }; }
      }
      out.push(r);
    }
    return out;
  }

  var FP_FENSTER = ((C.fingerabdruck || {}).fenster_selektor) || '.k-window,.k-vwin';
  var FP_ZELLE = 'td,th,[role=cell],[role=gridcell],[role=columnheader]';
  var FP_ZAHL = /^[\s$€£¥+\-−~≈]*\d[\d.,:\s]*(%|k|K|M|B|ms|s|x|h|d|m|pp|pts)?\s*$/;
  function fpR(e) { var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }
  function fpSchnitt(a, b) { var l = Math.max(a.l, b.l), t = Math.max(a.t, b.t), r = Math.min(a.r, b.r), u = Math.min(a.b, b.b); return r - l > 0.5 && u - t > 0.5 ? { l: l, t: t, r: r, b: u, w: r - l, h: u - t } : null; }
  function fpRand(e) {
    var s = cs(e);
    if (s.boxShadow && s.boxShadow !== 'none') return true;
    if (['Top', 'Right', 'Bottom', 'Left'].filter(function (k) { return px(s['border' + k + 'Width']) >= 1 && s['border' + k + 'Style'] !== 'none' && farbe(s['border' + k + 'Color'])[3] > 0.04; }).length >= 3) return true;
    return farbe(s.backgroundColor)[3] > 0.04 || (s.backgroundImage !== 'none' && !/url\(/.test(s.backgroundImage));
  }

  var FP_FMT = ((C.fingerabdruck || {}).format_klassen) || {};
  var FP_FMT_SEL = Object.keys(FP_FMT).map(function (k) { return FP_FMT[k]; }).concat(['[data-format]']).join(',');

  var FP_FAM = ((C.grafik_familien || {}).liste) || [];
  function fpFormatVon(e) {
    if (e.hasAttribute('data-format')) return e.getAttribute('data-format');
    var f = null;
    for (var k in FP_FMT) { try { if (e.matches(FP_FMT[k])) { f = k; break; } } catch (x) {} }
    if (f && FP_FAM.length) {
      var g = e.closest('[data-grafik]'), nam = g ? (g.getAttribute('data-grafik') || '').trim() : '';
      if (nam) { var fam = null; for (var i = 0; i < FP_FAM.length; i++) { try { if (e.matches(FP_FAM[i][0])) { fam = FP_FAM[i][1]; break; } } catch (x) {} }
        if (fam && fam !== nam) return nam; }
    }
    return f;
  }
  function fpFenster(e) {
    if (e.matches(FP_FENSTER)) return true;
    if (!hatBox(e)) return false;
    var R = fpR(e); if (R.h < 120 || R.w < 160) return false;
    var k = Array.prototype.find.call(e.children, function (c) { return sichtbar(c) && cs(c).position !== 'absolute'; }); if (!k) return false;
    var q = fpR(k), s = cs(k);
    if (q.w < R.w * 0.95 || q.h < 22 || q.h > 56 || q.t - R.t > 4) return false;
    var trenn = px(s.borderBottomWidth) >= 1 || (farbe(s.backgroundColor)[3] > 0.04 && hex(farbe(s.backgroundColor)) !== hex(farbe(cs(e).backgroundColor)));
    return trenn && k.querySelectorAll('svg,img,span,button,[class*=dot]').length >= 2;
  }

  function fpTeile(root, R) {
    var teile = [], texte = [], flaechen = [], anschnitt = false;
    var RG = document.createRange();
    function clip(q) { var o = fpSchnitt({ l: q.left, t: q.top, r: q.right, b: q.bottom }, R); if (o && (q.top < R.t - 2 || q.bottom > R.b + 2 || q.left < R.l - 2 || q.right > R.r + 2)) anschnitt = true; return o; }
    (function lauf(e, imObj) {
      for (var k = e.firstChild; k; k = k.nextSibling) {
        if (k.nodeType === 3) {
          if (!/\S/.test(k.nodeValue)) continue;
          var rs = []; RG.selectNodeContents(k);
          Array.prototype.forEach.call(RG.getClientRects(), function (q) { if (q.width >= 1 && q.height >= 4) { var c = clip(q); if (c) rs.push(c); } });
          if (!rs.length) continue;
          var t = texte.length && texte[texte.length - 1].el === e ? texte[texte.length - 1] : null;
          if (!t) { t = { el: e, txt: '', rs: [], imObj: imObj }; texte.push(t); if (!imObj) teile.push({ art: 'text', rs: t.rs, el: e }); }
          t.txt += k.nodeValue; Array.prototype.push.apply(t.rs, rs);
          continue;
        }
        if (k.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE|title|desc|defs|clipPath|mask|linearGradient|radialGradient)$/.test(k.tagName)) continue;
        if (!sichtbar(k)) {
          var sk = cs(k); if (sk.display !== 'none' && sk.overflowX === 'visible' && sk.overflowY === 'visible' && opaz(k) >= 0.1) lauf(k, imObj);
          continue;
        }
        var q = k.getBoundingClientRect(), tg = k.tagName.toLowerCase();
        if (tg === 'svg' || tg === 'img' || tg === 'canvas' || tg === 'video' || tg === 'picture') {
          var c = clip(q); if (!c) continue;
          if (!imObj) teile.push({ art: q.width <= 64 && q.height <= 64 ? 'icon' : 'bild', rs: [c], el: k });
          continue;
        }
        if (!imObj && k !== root && hatBox(k) && q.height <= 64 && q.width < R.w * 0.9 && !k.matches(FP_ZELLE + ',tr,tbody,thead') && q.width < e.getBoundingClientRect().width - 2) {
          var co = clip(q); if (co) teile.push({ art: 'objekt', rs: [co], el: k });
          lauf(k, true); continue;
        }
        if (!imObj && k !== root && q.width >= 64 && q.height >= 64 && q.width < R.w * 0.95 && (fpFenster(k) || (cs(k).boxShadow !== 'none' && cs(k).boxShadow) || (hatBox(k) && px(cs(k).borderTopWidth) >= 1 && px(cs(k).borderBottomWidth) >= 1))) { var cf = clip(q); if (cf) flaechen.push(cf); }
        lauf(k, imObj);
      }
    })(root, false);
    return { teile: teile, texte: texte, flaechen: flaechen, anschnitt: anschnitt };
  }
  function fpBaender(iv, a, b) {
    iv = iv.slice().sort(function (x, y) { return x[0] - y[0]; });
    if (!iv.length) return { vor: b - a, nach: b - a, innen: 0 };
    var innen = 0, ende = iv[0][1];
    for (var i = 1; i < iv.length; i++) { if (iv[i][0] > ende) innen = Math.max(innen, iv[i][0] - ende); ende = Math.max(ende, iv[i][1]); }
    return { vor: Math.max(0, iv[0][0] - a), nach: Math.max(0, b - ende), innen: innen };
  }
  function fpFade(e) {
    var s = cs(e), m = (s.maskImage && s.maskImage !== 'none') ? s.maskImage : (s.webkitMaskImage && s.webkitMaskImage !== 'none' ? s.webkitMaskImage : '');
    if (!/linear-gradient/.test(m)) return 0;
    var R = fpR(e), best = 0;
    (m.match(/linear-gradient\((?:[^()]|\([^()]*\))*\)/g) || []).forEach(function (g) {
      var inner = g.slice(16, -1), teile = listen(inner), dim = R.h;
      if (/^(to (left|right)|90deg|270deg|-90deg)/.test(teile[0])) dim = R.w;
      if (/^(to |\d|-\d)/.test(teile[0])) teile = teile.slice(1);
      var stops = teile.map(function (t, i) {
        var mm = t.match(/(-?[\d.]+)(%|px)\s*$/), pos = mm ? (mm[2] === '%' ? parseFloat(mm[1]) / 100 : parseFloat(mm[1]) / dim) : (teile.length > 1 ? i / (teile.length - 1) : 0);
        var col = t.replace(/\s*-?[\d.]+(%|px)\s*$/, '').replace(/\s*-?[\d.]+(%|px)\s*$/, ''), a = /transparent/.test(col) ? 0 : farbe(col)[3];
        return { p: pos, a: a };
      });
      if (stops.length < 2) return;
      var f = 0;
      if (stops[0].a < 0.2) { var j = stops.findIndex(function (x) { return x.a > 0.8; }); if (j > 0) f = Math.max(f, stops[j].p - stops[0].p); }
      if (stops[stops.length - 1].a < 0.2) { var k2 = -1; for (var i = stops.length - 1; i >= 0; i--) if (stops[i].a > 0.8) { k2 = i; break; } if (k2 >= 0) f = Math.max(f, stops[stops.length - 1].p - stops[k2].p); }
      best = Math.max(best, f * dim);
    });
    return Math.round(best);
  }
  function fpHue(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (c[3] < 0.25 || d * 255 < 40) return -1;
    var l = (mx + mn) / 2, s = d / (1 - Math.abs(2 * l - 1)); if (s < 0.25) return -1;
    var h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return Math.floor(((h * 60 + 360) % 360) / 24);
  }
  function fpDeckend(win, F) {
    function z(x) { var m = 0; for (var e = x; e && e !== document.body; e = e.parentElement) { var s = cs(e); if (s.position !== 'static' && s.zIndex !== 'auto') m = Math.max(m, parseInt(s.zIndex, 10) || 0); } return m; }
    var zw = null, out = [];
    Array.prototype.forEach.call(document.querySelectorAll(FP_FENSTER), function (o) {
      if (o === win || o.contains(win) || win.contains(o) || !sichtbar(o)) return;
      var c = fpSchnitt(fpR(o), F); if (!c || c.w < 24 || c.h < 24) return;
      if (zw == null) zw = z(win);
      var zo = z(o);
      if (zo > zw || (zo === zw && (win.compareDocumentPosition(o) & 4))) out.push(c);
    });
    return out;
  }

  function fpGemalt(c) {
    var b = null;
    function add(q) { if (q.w < 0.5 || q.h < 0.5) return; b = b ? { l: Math.min(b.l, q.l), t: Math.min(b.t, q.t), r: Math.max(b.r, q.r), b: Math.max(b.b, q.b) } : { l: q.l, t: q.t, r: q.r, b: q.b }; }
    [c].concat(Array.prototype.slice.call(c.querySelectorAll('*'), 0, 60)).forEach(function (e) {
      if (e !== c && e.closest('svg') && e.tagName.toLowerCase() !== 'svg') return;
      if (!sichtbar(e)) return;
      var tg = e.tagName.toLowerCase();
      if (tg === 'svg' || tg === 'img' || tg === 'canvas' || hatBox(e) || Array.prototype.some.call(e.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); })) add(fpR(e));
    });
    return b;
  }
  function fpDiagramme(root, F) {
    var out = [];
    Array.prototype.forEach.call(root.querySelectorAll('*'), function (p) {
      if (p.closest('svg') || !sichtbar(p)) return;
      var P = fpR(p); if (P.h < 32 || P.w < 48) return;
      var ks = Array.prototype.filter.call(p.children, function (c) { var s = cs(c); return s.position !== 'absolute' && s.position !== 'fixed' && sichtbar(c); });
      if (ks.length < 3) return;
      var g = ks.map(fpGemalt); if (g.some(function (q) { return !q; })) return;
      g.sort(function (a, b) { return a.l - b.l; });
      for (var i = 0; i < g.length; i++) { if (g[i].r - g[i].l > P.w * 0.4) return; if (i && g[i].l < g[i - 1].r - 1) return; }
      var bs = g.map(function (q) { return q.b; }), ts = g.map(function (q) { return q.t; });
      if (Math.max.apply(null, bs) - Math.min.apply(null, bs) > 2 || Math.max.apply(null, ts) - Math.min.apply(null, ts) < 4) return;
      var c = fpSchnitt(P, F); if (c) out.push(c);
    });
    return out;
  }
  function fpSzene(sc, verschachtelt) {
    var frame = sc;
    if (!fpRand(sc)) {
      var SR = fpR(sc), best = null, bA = 0;
      Array.prototype.forEach.call(sc.querySelectorAll('*'), function (e) { if (!/^(DIV|SECTION|ARTICLE|FIGURE|LI|UL|OL|TABLE)$/.test(e.tagName)) return; var q = fpR(e); var a = q.w * q.h; if (a > bA && a >= SR.w * SR.h * 0.5 && fpRand(e) && sichtbar(e)) { best = e; bA = a; } });
      frame = best;
    }
    var F = frame ? fpR(frame) : fpR(sc), T = fpTeile(frame || sc, F);
    if (T.teile.length < 3) return null;
    var alle = []; T.teile.forEach(function (t) { Array.prototype.push.apply(alle, t.rs); });
    var mitFl = alle.concat(T.flaechen);

    if (fpFenster(frame || sc)) fpDeckend(frame || sc, F).forEach(function (q) { mitFl.push(q); });
    fpDiagramme(frame || sc, F).forEach(function (q) { mitFl.push(q); });
    var h = null; mitFl.forEach(function (q) { h = h ? { l: Math.min(h.l, q.l), t: Math.min(h.t, q.t), r: Math.max(h.r, q.r), b: Math.max(h.b, q.b) } : { l: q.l, t: q.t, r: q.r, b: q.b }; });
    var by = fpBaender(mitFl.map(function (q) { return [q.t, q.b]; }), F.t, F.b), bx = fpBaender(mitFl.map(function (q) { return [q.l, q.r]; }), F.l, F.r);

    var gx = Math.max(1, Math.ceil(F.w / 8)), gy = Math.max(1, Math.ceil(F.h / 8)), belegt = new Uint8Array(gx * gy), nb = 0;
    alle.forEach(function (q) { for (var y = Math.max(0, Math.floor((q.t - F.t) / 8)); y < Math.min(gy, Math.ceil((q.b - F.t) / 8)); y++) for (var x = Math.max(0, Math.floor((q.l - F.l) / 8)); x < Math.min(gx, Math.ceil((q.r - F.l) / 8)); x++) if (!belegt[y * gx + x]) { belegt[y * gx + x] = 1; nb++; } });

    var listen_ = [], tabellen = [], luft = { liste: [], tabelle: [] }, blockAbstand = [], zahlen = 0, zahlRechts = 0;
    var tabZeilen = new Set();
    function huelleIn(x) { var t = Infinity, b = -Infinity; T.teile.forEach(function (p) { if (x.contains(p.el)) p.rs.forEach(function (r) { t = Math.min(t, r.t); b = Math.max(b, r.b); }); }); return b > t ? { t: t, b: b } : null; }
    function zeilenLuft(row, art) {
      var q = fpR(row), hh = huelleIn(row); if (!hh) return;
      luft[art].push(r1(Math.max(0, (q.h - (hh.b - hh.t)) / 2)));
    }
    var root = frame || sc, els = [root].concat(Array.prototype.slice.call(root.querySelectorAll('*'), 0, 4000));
    els.forEach(function (p) {
      if (/^(svg|SVG|TABLE|THEAD|TBODY|TR)$/.test(p.tagName) || p.closest('svg')) {
        if (p.tagName === 'TABLE' && sichtbar(p)) {
          var trs = Array.prototype.filter.call(p.querySelectorAll('tr'), sichtbar), sp = 0;
          trs.forEach(function (tr) { sp = Math.max(sp, Array.prototype.filter.call(tr.children, sichtbar).length); });
          if (trs.length && sp) { trs.forEach(function (tr) { tabZeilen.add(tr); }); var tw = fpR(p).w; tabellen.push({ spalten: sp, je100: r1(sp / (tw / 100) * 100) / 100, breite: Math.round(tw) }); listen_.push(trs.length); trs.forEach(function (tr) { zeilenLuft(tr, 'tabelle'); }); }
        }
        return;
      }
      var ks = Array.prototype.filter.call(p.children, function (c) { var s = cs(c); return s.position !== 'absolute' && s.position !== 'fixed' && sichtbar(c); });
      if (ks.length >= 3) {
        var g = {}; ks.forEach(function (c) { var k = sig(c); (g[k] = g[k] || []).push(c); });
        Object.keys(g).forEach(function (k) {
          var rows = g[k]; if (rows.length < 3) return;
          if (p.getAttribute('role') === 'tablist' || rows[0].getAttribute('role') === 'tab') return;
          var ok = rows.every(function (c, i) { var q = fpR(c); if (q.h < 14 || q.h > 96) return false; if (!i) return true; var a = fpR(rows[i - 1]); return q.t >= a.b - 1 && Math.min(a.r, q.r) - Math.max(a.l, q.l) > 0; });
          if (!ok) return;
          var zellen = Array.prototype.filter.call(rows[0].children, function (c) { return sichtbar(c) && cs(c).position !== 'absolute'; });
          var waag = zellen.length >= 3 && zellen.every(function (c, i) { return !i || fpR(c).l >= fpR(zellen[i - 1]).r - 1; });
          listen_.push(rows.length);
          if (waag) { rows.forEach(function (r) { tabZeilen.add(r); }); var rw = fpR(rows[0]).w; tabellen.push({ spalten: zellen.length, je100: r1(zellen.length / (rw / 100) * 100) / 100, breite: Math.round(rw) }); }
          rows.forEach(function (r) { zeilenLuft(r, waag ? 'tabelle' : 'liste'); });
        });
      }

      for (var i = 1; i < ks.length; i++) {
        var a = ks[i - 1], b = ks[i]; if (sig(a) === sig(b)) continue;
        var qa = fpR(a), qb = fpR(b); if (qb.t < qa.b - 1 || Math.min(qa.r, qb.r) - Math.max(qa.l, qb.l) < 8) continue;
        var ka = hatBox(a) ? qa : huelleIn(a), kb = hatBox(b) ? qb : huelleIn(b);
        if (!ka || !kb) continue; var gap = kb.t - ka.b; if (gap >= -0.5 && gap <= 160) blockAbstand.push(r1(Math.max(0, gap)));
      }
    });

    var iconText = [], groessen = {}, zeichen = { zelle: [], chip: [], label: [], titel: [], text: [] }, zeichenM = { zelle: [], chip: [], label: [], titel: [], text: [] };
    var textRs = []; T.texte.forEach(function (t) { t.rs.forEach(function (r) { textRs.push(r); }); });
    T.teile.forEach(function (t) {
      if (t.art !== 'icon' || t.rs[0].w > 32) return; var q = t.rs[0], best = Infinity;
      textRs.forEach(function (r) { var d = r.l - q.r; if (d >= -0.5 && d <= 32 && Math.abs((r.t + r.b) / 2 - (q.t + q.b) / 2) <= 6) best = Math.min(best, d); });
      if (best < Infinity) iconText.push(r1(Math.max(0, best)));
    });
    T.texte.forEach(function (t) {
      var st = cs(t.el), fs = px(st.fontSize), fw = px(st.fontWeight), txt = t.txt.replace(/\s+/g, ' ').trim(); if (!txt) return;
      groessen[r05(fs)] = 1;
      var zelle = t.el.closest(FP_ZELLE); if (zelle && !root.contains(zelle)) zelle = null;
      if (!zelle) for (var pz = t.el; pz && pz !== root; pz = pz.parentElement) if (pz.parentElement && tabZeilen.has(pz.parentElement)) { zelle = pz; break; }
      var platz = zelle ? 'zelle' : t.imObj ? 'chip' : (fs >= 15 || fw >= 600) ? 'titel' : fs <= 12.5 ? 'label' : 'text';
      zeichen[platz].push(txt.length);
      if (/\s/.test(txt)) zeichenM[platz].push(txt.length);
      var zz = zelle;
      if (zz && FP_ZAHL.test(txt)) {
        var cq = fpR(zz), l = Math.min.apply(null, t.rs.map(function (r) { return r.l; })), r = Math.max.apply(null, t.rs.map(function (r) { return r.r; }));
        if (cq.w > r - l + 8) { zahlen++; if (cq.r - r < l - cq.l - 4) zahlRechts++; }
      }
    });

    var faecher = {};
    els.slice(0, 3000).forEach(function (e) {
      if (!sichtbar(e)) return; var s = cs(e), q = fpR(e);
      if (Array.prototype.some.call(e.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.nodeValue); })) { var hc = fpHue(farbe(s.color)); if (hc >= 0) faecher[hc] = 1; }
      if (q.w * q.h >= 16) { var hb = fpHue(farbe(s.backgroundColor)); if (hb >= 0) faecher[hb] = 1; if (s.backgroundImage !== 'none' && !/url\(/.test(s.backgroundImage)) stopsAus(s.backgroundImage).forEach(function (c) { var hg = fpHue(c); if (hg >= 0) faecher[hg] = 1; }); }
      if (px(s.borderTopWidth) >= 1 || px(s.borderLeftWidth) >= 1) { var hr = fpHue(farbe(s.borderTopColor)); if (hr >= 0) faecher[hr] = 1; }
      if (e.closest('svg') && /^(path|rect|circle|line|polyline|polygon|ellipse)$/.test(e.tagName)) { [s.fill, s.stroke].forEach(function (v) { if (v && v !== 'none' && !/url/.test(v)) { var hs = fpHue(farbe(v)); if (hs >= 0) faecher[hs] = 1; } }); }
    });

    var fadePx = 0;
    [root].concat(els.slice(0, 1500)).forEach(function (e) { var q = fpR(e); if (q.w >= F.w * 0.4 && q.h >= 40) fadePx = Math.max(fadePx, fpFade(e)); });
    for (var e2 = root.parentElement, k3 = 0; e2 && k3 < 3; e2 = e2.parentElement, k3++) fadePx = Math.max(fadePx, fpFade(e2));
    if (!fadePx) Array.prototype.forEach.call(root.querySelectorAll('*'), function (e) {
      var s = cs(e); if (s.position !== 'absolute' || !/linear-gradient/.test(s.backgroundImage) || !/transparent|rgba\([^)]*,\s*0\)|\/ 0\)/.test(s.backgroundImage)) return;
      var q = fpR(e); if (q.w >= F.w * 0.6 && q.h >= 12 && q.h <= F.h * 0.5 && (Math.abs(q.b - F.b) <= 2 || Math.abs(q.t - F.t) <= 2)) fadePx = Math.max(fadePx, Math.round(q.h));
      else if (q.h >= F.h * 0.6 && q.w >= 12 && q.w <= F.w * 0.5 && (Math.abs(q.r - F.r) <= 2 || Math.abs(q.l - F.l) <= 2)) fadePx = Math.max(fadePx, Math.round(q.w));
    });
    var rolle = fpFenster(root) || fpFenster(sc) ? 'fenster' : (F.w <= 440 && F.h <= 320) ? 'vignette' : (frame && (sc.matches('.k-stage') || T.flaechen.length)) ? 'buehne' : 'mock';
    var n = T.teile.length, A = F.w * F.h, hA = h ? (Math.min(h.r, F.r) - Math.max(h.l, F.l)) * (Math.min(h.b, F.b) - Math.max(h.t, F.t)) : 0;
    return {
      el: sc, sig: loc(sc).split(' ')[0], rolle: rolle, format: fpFormatVon(sc), verschachtelt: !!verschachtelt, rahmen: !!frame,
      x: Math.round(F.l), y: Math.round(F.t + scrollY), w: Math.round(F.w), h: Math.round(F.h),
      inset: { oben: r1(by.vor), rechts: r1(bx.nach), unten: r1(by.nach), links: r1(bx.vor) },
      leer: { oben: r1(by.vor), unten: r1(by.nach), seite: r1(Math.max(bx.vor, bx.nach)), innen_y: r1(by.innen), innen_x: r1(bx.innen), ueberhang: r1(Math.max(0, by.nach - by.vor)) },
      fill: Math.round(hA / A * 100) / 100, dichte: Math.round(nb / (gx * gy) * 100) / 100, n: n,
      listen: listen_, tabellen: tabellen, luft: luft, blockAbstand: blockAbstand, iconText: iconText,
      akzente: Object.keys(faecher).length, groessen: Object.keys(groessen).map(Number).sort(function (a, b) { return a - b; }), zeichen: zeichen, zeichenM: zeichenM,
      ausrichtung: { zahlen: zahlen, zahlRechts: zahlRechts },
      ueberlauf: { angeschnitten: T.anschnitt, fade: fadePx > 0, fadePx: fadePx }
    };
  }
  function fpSzenen(sel) {

    function fotoSlot(e) {
      if (e.closest('[data-foto]') || e.querySelector('[data-foto]')) return true;
      var q = e.getBoundingClientRect(), A = q.width * q.height; if (!A) return false;

      return Array.prototype.some.call(e.querySelectorAll('img,picture,video'), function (m) { if (m.getAttribute('alt') === '' || m.closest('[aria-hidden="true"]')) return false; var r = m.getBoundingClientRect(); return r.width * r.height >= A * 0.5; });
    }
    var kand = []; try { kand = Array.prototype.filter.call(document.querySelectorAll(sel), function (e) { return !/^(P|H1|H2|H3|H4|SPAN|A|BUTTON|VIDEO|IMG|svg|CANVAS)$/.test(e.tagName) && !e.closest('nav,header,footer,[data-katalog~="beschriftung"]') && !e.querySelector('section,.m-section,[data-muster],[data-mehr]') && !fotoSlot(e); }); } catch (x) { return []; }

    var out = [], genommen = [];
    kand.forEach(function (e) {
      if (genommen.some(function (g) { return g.contains(e); })) return;
      var q = fpR(e); if (q.w < 120 || q.h < 80 || !sichtbar(e) || (NUR && !imBereich(e)) || Array.prototype.some.call(e.querySelectorAll('h1,h2'), function (h) { return px(cs(h).fontSize) >= 24 && !h.closest('[aria-hidden=true]'); })) return;
      var z = fpSzene(e, false); if (!z) return; out.push(z); genommen.push(e);
      if (z.rolle !== 'fenster' || z.el !== e) Array.prototype.forEach.call(e.querySelectorAll('*'), function (f) {
        if (f === e || !sichtbar(f) || fpR(f).w < 160 || !fpFenster(f)) return;
        for (var p = f.parentElement; p && p !== e; p = p.parentElement) if (fpFenster(p)) return;
        var zf = fpSzene(f, true); if (zf) { zf.rolle = 'fenster'; out.push(zf); }
      });

      if (FP_FMT_SEL && !z.format) Array.prototype.forEach.call(e.querySelectorAll(FP_FMT_SEL), function (f) {
        if (!sichtbar(f) || fpR(f).w < 80 || fpR(f).h < 60) return;
        for (var p = f.parentElement; p && p !== e; p = p.parentElement) if (fpFormatVon(p)) return;
        var zf = fpSzene(f, true); if (zf) { zf.format = fpFormatVon(f); out.push(zf); }
      });
    });
    return out;
  }
  function fpRoh(sel) {
    if (!SEKS.length) { CSC = new Map(); OP = new Map(); W = innerWidth; SEKS = sektionen(); }
    var szenen = fpSzenen(sel);
    var inhalt = SEKS.filter(function (s) { return !rahmen(s) && !fuss(s) && !katBlock(s); });
    function objektIn(x) { return szenen.some(function (z) { return x.contains(z.el) || z.el.contains(x); }) || !!x.querySelector('table,form,video,canvas,[data-grafik]') || Array.prototype.some.call(x.querySelectorAll('img,svg,div,li,article,a'), function (e) { if (e.closest('svg') && e.tagName !== 'svg') return false; var q = fpR(e); return ((/^(IMG|svg)$/.test(e.tagName) && q.w > 64 && q.h > 64) || (q.h >= 80 && q.w >= 120 && hatBox(e))) && sichtbar(e); }); }
    var abschnitte = [], kopfFolge = [], splits = [], dunkel = 0, hero = null;
    inhalt.forEach(function (s, idx) {
      var S = fpR(s), zz = ZZR.has(s);
      var h = Array.prototype.find.call(s.querySelectorAll(zz ? 'h2,h3,h4' : 'h1,h2'), function (x) { return sichtbar(x) && !inGrafik(x); }) || (zz ? null : Array.prototype.find.call(s.querySelectorAll('h3'), function (x) { return sichtbar(x) && !inGrafik(x) && fpR(x).t - S.t < S.h * 0.4; }));
      var bg = hintergrund(s).kand[0] || [255, 255, 255, 1];
      var band = Array.prototype.find.call(s.querySelectorAll('div,section'), function (e) { var q = fpR(e); return q.w * q.h >= S.w * S.h * 0.6 && farbe(cs(e).backgroundColor)[3] > 0.9 && lum(farbe(cs(e).backgroundColor)) < 0.05; });
      var istDunkel = lum(bg) < 0.05 || !!band; if (istDunkel) dunkel++;
      var boxen = sichtbareBoxen(s), kb = null, kopf = null;
      if (h) { kopf = h; while (kopf.parentElement && kopf.parentElement !== s && !objektIn(kopf.parentElement)) kopf = kopf.parentElement; kb = fpR(kopf); }
      var rest = boxen.filter(function (q) { return !kopf || !(q.left >= kb.l - 1 && q.right <= kb.r + 1 && q.top >= kb.t - 1 && q.bottom <= kb.b + 1); });
      var pos = '0', kopfInhalt = null, kopfObjekt = null;
      if (kb) {
        var unter = rest.filter(function (q) { return q.top >= kb.b - 2 && Math.min(q.right, kb.r) - Math.max(q.left, kb.l) > -40; });
        var neben = rest.filter(function (q) { return Math.min(q.bottom, kb.b) - Math.max(q.top, kb.t) > Math.min(q.height, kb.h) * 0.5 && q.height >= 40 && (q.left >= kb.r - 2 || q.right <= kb.l + 2); });
        var mitte = Math.abs((kb.l + kb.r) / 2 - (S.l + S.r) / 2) < 24 && (cs(h).textAlign === 'center' || kb.w < S.w * 0.8 && Math.abs((fpR(h).l + fpR(h).r) / 2 - (S.l + S.r) / 2) < 24);
        if (neben.length && neben.some(function (q) { return q.left >= kb.r - 2; })) pos = 'SL'; else if (neben.length) pos = 'SR'; else pos = mitte ? 'Z' : 'OL';
        if (unter.length && pos !== 'SL' && pos !== 'SR') kopfInhalt = r1(Math.min.apply(null, unter.map(function (q) { return q.top; })) - kb.b);
        var zs = szenen.filter(function (z) { return !z.verschachtelt && s.contains(z.el) && fpR(z.el).t >= kb.b - 2; });

        if (zs.length && pos !== 'SL' && pos !== 'SR' && kopfInhalt != null) { var zt = Math.min.apply(null, zs.map(function (z) { return fpR(z.el).t; })) - kb.b; if (zt <= kopfInhalt + 8) kopfObjekt = r1(zt); }
      }
      var top = Infinity, bot = -Infinity; boxen.forEach(function (q) { top = Math.min(top, q.top); bot = Math.max(bot, q.bottom); });
      var gA = 0; szenen.forEach(function (z) { if (z.verschachtelt || !s.contains(z.el)) return; var c = fpSchnitt(fpR(z.el), S); if (c) gA += c.w * c.h; });
      var cpl = [], tb = [];
      Array.prototype.forEach.call(s.querySelectorAll('p,li,blockquote'), function (p) {
        if (inGrafik(p) || !sichtbar(p) || p.querySelector('p,li')) return; var tx = (p.textContent || '').replace(/\s+/g, ' ').trim(); if (tx.length < 60) return;
        var RG = document.createRange(); RG.selectNodeContents(p); var ys = {}; Array.prototype.forEach.call(RG.getClientRects(), function (q) { if (q.height >= 4) ys[Math.round(q.bottom / 4)] = 1; });
        var z = Object.keys(ys).length; if (z >= 2) { cpl.push(Math.round(tx.length / z)); tb.push(Math.round(fpR(p).w)); }
      });
      var tv = !!s.closest('[data-variante]') || !!s.querySelector('[data-variante]');

      var heroHier = idx === 0 && (!TEIL || heroMarke(s));
      var art = heroHier && !tv ? 'hero' : zz ? 'reihe' : istDunkel ? 'dunkel' : (idx === inhalt.length - 1 && pos === 'Z' && !tv) ? 'abschluss' : 'standard';
      abschnitte.push({ art: art, kopf: pos, padOben: isFinite(top) ? r1(Math.max(0, top - S.t)) : null, padUnten: isFinite(bot) ? r1(Math.max(0, S.b - bot)) : null,
        kopfInhalt: kopfInhalt, kopfObjekt: kopfObjekt, grafikAnteil: Math.round(gA / (S.w * S.h) * 100) / 100, cpl: cpl, textBreite: tb, name: sekName(s), el: s });
      kopfFolge.push(pos);
      if (idx > 0 && (pos === 'SL' || pos === 'SR')) splits.push(pos);
      if (heroHier) {
        var h1 = s.querySelector('h1') || h, typ = 'text';
        if (h1) {
          var hatObj = rest.some(function (q) { return q.height >= 120 && q.width >= 200; }) || szenen.some(function (z) { return s.contains(z.el); });
          typ = pos === 'SL' || pos === 'SR' ? 'split' : pos === 'Z' ? (hatObj ? 'zentriert+buehne' : 'zentriert') : (hatObj ? 'links+buehne' : 'links');

          var H = fpR(h1), tk = null;
          Array.prototype.forEach.call(s.querySelectorAll('div,a,span,ul,p'), function (e) {
            if (e.contains(h1) || h1.contains(e) || !sichtbar(e)) return; var q = fpR(e);
            if (q.b > H.t + 1 || q.t < H.t - 160 || q.h < 16 || q.h > 72 || q.w < 40) return;

            var kids = Array.prototype.filter.call(e.querySelectorAll('img,svg,span,div'), function (k) { var r = fpR(k); return r.w >= 12 && r.w <= 48 && Math.abs(r.w - r.h) <= 4 && r.r > q.l && r.l < q.r; });
            var reihe = {}; kids.forEach(function (k) { var r = fpR(k); var key = Math.round(r.t / 8) + '|' + Math.round(r.w); reihe[key] = (reihe[key] || 0) + 1; });
            var art2 = Object.keys(reihe).some(function (k) { return reihe[k] >= 3; }) ? 'icons' : (hatBox(e) && /\S/.test(e.textContent) && px(cs(e).borderTopLeftRadius) >= 6) ? 'pille' : /\S/.test(e.textContent) && px(cs(e).fontSize) <= 14 ? 'ueberzeile' : null;
            var rang = { icons: 3, pille: 2, ueberzeile: 1 };
            if (art2 && (!tk || rang[art2] > rang[tk])) tk = art2;
          });
          hero = { typ: typ, ticker: tk };
        }
      }
    });
    var paare = 0, gesp = 0; for (var i = 1; i < splits.length; i++) { paare++; if (splits[i] !== splits[i - 1]) gesp++; }
    return { breite: innerWidth, szenen: szenen, abschnitte: abschnitte, seite: { hero: hero, kopf: kopfFolge, dunkel: dunkel, splits: splits, splitPaare: paare, splitGespiegelt: gesp } };
  }

  function messen() {
    W = innerWidth; V = []; HW = []; CSC = new Map(); OP = new Map();
    if (NUR && !document.querySelectorAll(NUR).length) throw new Error('--nur "' + NUR + '" matches no element');
    SEKS = sektionen();
    var TX = textElemente();
    var tol = cfg(C.abstand, 'toleranz') != null ? cfg(C.abstand, 'toleranz') : 1;
    var minSize = cfg(C.typo, 'min_size') || 0, beschrMin = cfg(C.grafik, 'beschriftung_min') || 0;
    var anteilMin = cfg(C.grafik, 'anteil_groesste_min') || cfg(C.grafik, 'anteil_min') || 0;
    var gtol = C.gleichheit.toleranz != null ? C.gleichheit.toleranz : 1;
    var info = { breite: W, texte: TX.length, abschnitte: SEKS.length };
    if (SEITENTYP_UNBEKANNT) hw('Q0', null, 'Seitentyp "' + SEITENTYP + '" has no entry in rules.json → seitentypen – checked with the default rules', 'only add what was measured for this page type; otherwise leave it', '', 'Info');
    if (OFFEN.length) hw('Q0', null, OFFEN.length + ' reference values not measured – these rule parts are off: ' + OFFEN.slice(0, 12).join(', ') + (OFFEN.length > 12 ? ' …' : ''), 'fill from a measurement (rules.json)', '', 'Info');

    Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
      var w = parseFloat(getComputedStyle(el).webkitTextStrokeWidth || 0);
      if (w > 0 && el.textContent.trim() && sichtbar(el)) v('T6', el, 'outline text (-webkit-text-stroke ' + w + ' px)', 'filled text (no outline: variable fonts have overlapping contours)', 'fill the wordmark in a very light tone instead of an outline', 'T6|' + sig(el));
    });

    Array.prototype.forEach.call(document.querySelectorAll('h1,h2,h3,h4,h5,h6,.k-display,.k-hero,.k-h1,.k-h2,.k-sub1,.k-sub2,.k-sub3,.k-title'), function (el) {
      if (!sichtbar(el) || el.closest('svg,[class*=logo]')) return;
      var cs7 = getComputedStyle(el), txt7 = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!txt7 || parseFloat(cs7.fontSize) < 16) return;
      var letters7 = txt7.replace(/[^A-Za-zÀ-ɏ]/g, '');
      var transform7 = cs7.textTransform === 'uppercase' || /small-caps|petite-caps|unicase/.test(cs7.fontVariantCaps || cs7.fontVariant || '');
      var typed7 = letters7.length >= 6 && / /.test(txt7) && letters7 === letters7.toUpperCase();
      if (transform7 || typed7) v('T7', el, 'heading in capitals (' + (transform7 ? 'text-transform/font-variant' : 'typed capitals') + '): "' + txt7.slice(0, 40) + '"', 'headings in sentence case; capitals only for the small mono label role and buttons', 'remove text-transform: uppercase / small caps from the heading, or retype the text in sentence case', 'T7|' + sig(el));
    });
    info.bewegung = SCHNELL ? { schnell: true } : bewegung();
    if (SCHNELL) info.schnell = true;
    endzustand();
    SEKS = sektionen(); TX = textElemente();

    var hEl = document.querySelector('h1') || document.querySelector('h2');

    var fhTok = (getComputedStyle(document.documentElement).getPropertyValue('--font-head') || '').split(',')[0].replace(/["']/g, '').trim().toLowerCase();
    var headFam = fhTok && !/^var\(/.test(fhTok) ? fhTok : (hEl ? familie(hEl) : '');
    var ps = TX.filter(function (t) { return t.tag === 'p' && !t.gr; });
    var famZ = {}, fsZ = {};
    ps.forEach(function (t) { famZ[t.ff] = (famZ[t.ff] || 0) + t.txt.length; fsZ[t.fs] = (fsZ[t.fs] || 0) + t.txt.length; });

    var textFam = '';
    var trEl = document.querySelector('[data-textrolle]');
    if (trEl) textFam = familie(trEl);
    if (!textFam && cfg(C.typo, 'text_familie_token')) textFam = (getComputedStyle(document.documentElement).getPropertyValue(cfg(C.typo, 'text_familie_token')).split(',')[0] || '').replace(/["']/g, '').trim().toLowerCase();
    if (!textFam) textFam = Object.keys(famZ).sort(function (a, b) { return famZ[b] - famZ[a]; })[0] || '';
    var bodyFs = +(Object.keys(fsZ).sort(function (a, b) { return fsZ[b] - fsZ[a]; })[0] || 16);
    if (cfg(C.hierarchie, 'text_px') && !handy()) bodyFs = cfg(C.hierarchie, 'text_px');
    info.textFs = bodyFs;

    var block = TX.filter(function (t) { return !t.inline && !t.gr && !/^(code|kbd|sup|sub|pre)$/.test(t.tag) && !t.el.closest('[class*=logo]'); });

    var rollen = (C.typo.rollen || []).filter(function (r) { return r && (r.size || r.groesse); });
    var rollenMobil = rollen.some(function (r) { return typeof r.size === 'object' || r.size_390 != null || r['390'] || r.mobil || r.sizeMobil != null || r.size_handy != null; });
    var alleRollen = rollen;
    var t1aus = handy() && alleRollen.length && !rollenMobil;
    if (t1aus) rollen = [];
    function rv(r, k) {
      var w = String(W), mob = handy();
      if (r[k + '_' + w] != null) return r[k + '_' + w];
      if (r[w] && r[w][k] != null) return r[w][k];
      if (mob && r.mobil && r.mobil[k] != null) return r.mobil[k];
      if (mob && r[k + 'Mobil'] != null) return r[k + 'Mobil'];
      if (mob && r[k + '_handy'] != null) return r[k + '_handy'];
      var x = r[k];
      if (Array.isArray(x)) return x;
      if (x && typeof x === 'object') return x[w] != null ? x[w] : (mob ? (x.mobil || x['390']) : (x.desktop || x['1440']));
      return x;
    }
    function kombi(t) { return r05(t.fs) + '/' + t.fw + '/' + Math.round(t.lh); }
    if (rollen.length) {
      var miss = {};
      block.forEach(function (t) {
        var best = null, bestD = 1e9, ok = false;
        rollen.forEach(function (r) {

          if (r.bereich) { try { if (!t.el.closest(r.bereich)) return; } catch (e) { return; } }
          var sz = +rv(r, 'size'), wt = +(rv(r, 'weight') || 400), lh = +(rv(r, 'lineHeight') || 0);
          if (lh && lh < 4) lh = lh * sz;
          var fam = r.font === 'head' ? headFam : r.font === 'text' ? textFam : null;
          var d = Math.abs(sz - t.fs) * 3 + (wt !== t.fw ? 2 : 0) + (lh ? Math.abs(lh - t.lh) / 2 : 0) + (fam && fam !== t.ff ? 3 : 0);
          var lhs = (rv(r, 'lineHeight_erlaubt') || []).map(function (x) { return x < 4 ? x * sz : x; });
          var lhOk = !lh || Math.abs(lh - t.lh) <= 1.5 || lhs.some(function (x) { return Math.abs(x - t.lh) <= 1.5; });
          if (Math.abs(sz - t.fs) <= 0.5 && wt === t.fw && lhOk && (!fam || fam === t.ff)) ok = true;

          var szH = +(r.groesse_handy != null ? r.groesse_handy : (r.size_handy != null ? r.size_handy : (r.sizeMobil != null ? r.sizeMobil : NaN)));
          if (!ok && W > 390 && W < 1440 && szH === szH && wt === t.fw && (!fam || fam === t.ff)) {
            var lo = Math.min(sz, szH) - 0.5, hi = Math.max(sz, szH) + 0.5;
            var lhH = +(r.lineHeight_handy != null ? r.lineHeight_handy : (lh && sz ? lh / sz * szH : 0)); if (lhH && lhH < 4) lhH = lhH * szH;
            var q1 = lh && sz ? lh / sz : 0, q2 = lhH && szH ? lhH / szH : q1, qt = t.lh / t.fs;
            var qOk = !q1 || (qt >= Math.min(q1, q2) - 0.06 && qt <= Math.max(q1, q2) + 0.06);
            if (t.fs >= lo && t.fs <= hi && qOk) ok = true;
          }
          if (d < bestD) { bestD = d; best = r.name + ' ' + sz + '/' + wt + (lh ? '/' + Math.round(lh) : ''); }
        });
        if (!ok) { var k = kombi(t) + ' ' + t.ff; (miss[k] = miss[k] || { t: t, n: 0, best: best }).n++; }
      });
      Object.keys(miss).forEach(function (k) {
        var m = miss[k];
        v('T1', m.t.el, k + (m.n > 1 ? ' (×' + m.n + ')' : ''), 'role, nearest: ' + m.best, 'set size/weight/line height to this role');
      });
    } else if (!t1aus) {
      var kz = {};
      block.forEach(function (t) { var k = t.ff + '|' + kombi(t); (kz[k] = kz[k] || []).push(t); });
      var keys = Object.keys(kz);
      keys.forEach(function (k) {
        var g = kz[k]; if (g.length > 1) return;
        var t = g[0];
        var nah = keys.filter(function (o) { if (o === k || kz[o].length < 3) return false; var a = kz[o][0]; return a.ff === t.ff && Math.abs(a.fs - t.fs) <= 1 && (a.fs !== t.fs || Math.abs(a.lh - t.lh) > 1.5) && a.fw === t.fw; });
        if (nah.length) v('T1', t.el, kombi(t), kombi(kz[nah[0]][0]) + ' (common)', 'align to the common combination');
      });
      info.kombis = keys.length;
    }

    var gemeldet = new Set();
    if (C.typo.eine_fettstaerke_je_rolle !== false) {

      var rolleFw = {}; (C.typo.rollen || []).forEach(function (r) { var sz = +(r.size || 0), w = +(r.weight || 400); if (sz) rolleFw[r05(sz) + '|' + w] = true; });
      function minderheit(gruppe, name) {
        gruppe = gruppe.filter(function (t) { return !(rolleFw[r05(t.fs) + '|' + t.fw] && Object.keys(rolleFw).filter(function (k) { return k.split('|')[0] == String(r05(t.fs)); }).length > 1); });
        var z = {}; gruppe.forEach(function (t) { z[t.fw] = (z[t.fw] || 0) + 1; });
        var ws = Object.keys(z); if (ws.length < 2) return;
        ws.sort(function (a, b) { return z[b] - z[a] || b - a; });
        var soll = ws[0];
        if (!/^h/.test(name) && (z[soll] < 2 || z[soll] < 2 * (gruppe.length - z[soll]))) return;
        gruppe.forEach(function (t) {
          if (String(t.fw) === soll || gemeldet.has(t.el)) return;
          gemeldet.add(t.el);
          v('T2', t.el, name + ' ' + t.fw, soll + ' (' + z[soll] + '× elsewhere)', 'font-weight to ' + soll + ' – same role, same weight');
        });
      }
      ['h1', 'h2', 'h3'].forEach(function (h) { minderheit(block.filter(function (t) { return t.tag === h; }), h); });
      var nachGr = {};
      block.forEach(function (t) {
        if (t.ff !== headFam || /^(button|a|label|input|select|textarea|th|td)$/.test(t.tag) || t.el.closest('button,a,label,nav,table,[class*=logo]')) return;
        if (/^[\d\s.,:%€$£+−–\-\/×]+[a-zA-Zäöü€%]{0,6}$/.test(t.txt) || /^h[1-6]$/.test(t.tag)) return;
        var k = r05(t.fs); (nachGr[k] = nachGr[k] || []).push(t);
      });
      Object.keys(nachGr).forEach(function (k) { minderheit(nachGr[k], k + 'px'); });

      var titel = [];
      SEKS.forEach(function (sec) {
        if (rahmen(sec)) return;
        var t = block.find(function (t) { return /^h[12]$/.test(t.tag) && sec.contains(t.el); });
        if (t) titel.push(t);
      });
      if (titel.length >= 3) {
        var zw = {}; titel.forEach(function (t) { zw[t.fw] = (zw[t.fw] || 0) + 1; });
        var wsT = Object.keys(zw).sort(function (a, b) { return zw[b] - zw[a]; });
        if (wsT.length > 1 && C.typo.titel_eine_fettstaerke) titel.forEach(function (t) { if (String(t.fw) !== wsT[0] && !gemeldet.has(t.el)) { gemeldet.add(t.el); v('T2', t.el, 'section title ' + t.tag + ' ' + t.fw, wsT[0] + ' like ' + zw[wsT[0]] + ' other titles', 'all section titles (h1 and h2) in one weight: ' + wsT[0]); } });
        var h2s = titel.filter(function (t) { return t.tag === 'h2'; }), zs = {};
        h2s.forEach(function (t) { zs[r05(t.fs)] = (zs[r05(t.fs)] || 0) + 1; });
        var gsT = Object.keys(zs).sort(function (a, b) { return zs[b] - zs[a] || b - a; });
        if (gsT.length > 1 && !alleRollen.length) h2s.forEach(function (t) { if (String(r05(t.fs)) !== gsT[0]) v('T2', t.el, 'h2-Titel ' + t.fs + 'px', gsT[0] + 'px like ' + zs[gsT[0]] + ' others', 'all h2 section titles in one size (' + gsT[0] + 'px)', 'T2g|' + t.fs); });
      }
    }

    var h700 = cfg(C.typo, 'h700_je_seite_max');
    if (h700) {
      var fett = block.filter(function (t) { return t.ff === headFam && t.fw >= 700 && (/^h[1-6]$/.test(t.tag) || t.fs >= 24) && !t.el.closest('[class*=logo],nav,footer'); });
      if (fett.length > h700) fett.slice(h700).forEach(function (t) { if (!gemeldet.has(t.el)) v('T2', t.el, t.tag + ' ' + t.fs + 'px in ' + t.fw, 'at most ' + h700 + ' head in 700 per page', 'set to 600 (700 only for the one page title)'); });
    }

    var aus = cfg(C.typo, 'min_size_ausnahmen') || [];
    function ausnahme(t) {
      var caps = t.s.textTransform === 'uppercase' || (/[A-ZÄÖÜ]/.test(t.txt) && t.txt === t.txt.toUpperCase() && t.txt.length <= 40);
      return aus.some(function (a) {
        var name = String(a).split(/\s/)[0], rolle = alleRollen.find(function (r) { return r.name === name; });
        var pille = /pille|chip|pill/i.test(a), grossb = /caps|GROSS|upper/i.test(a);
        if (grossb && !caps) return false;
        if (pille && !hatBox(t.el) && !hatBox(t.el.parentElement)) return false;
        if (rolle) return t.fs >= rolle.size - 0.5;
        var m = String(a).match(/(\d+(?:\.\d+)?)/);
        if (m && (grossb || pille)) return t.fs >= +m[1] - 0.5;
        if (grossb) return true;
        try { return !!t.el.closest('.' + name); } catch (e) { return false; }
      });
    }
    TX.forEach(function (t) {
      if (t.gr || t.fs >= minSize - 0.01) return;
      if (ausnahme(t)) return;
      v('T3', t.el, t.fs + 'px', '≥ ' + minSize + 'px', 'font size to ≥ ' + minSize + 'px (only uppercase eyebrows may be smaller)', 'T3|' + sig(t.el) + '|' + t.fs);
    });

    var maxZ = cfg(C.typo, 'max_zeichen_zeile') || 75;
    block.forEach(function (t) {
      if (/^h[1-6]$/.test(t.tag) || t.fs >= 20) return;
      var full = (t.el.textContent || '').replace(/\s+/g, ' ').trim();
      if (full.length < maxZ) return;
      cx.font = t.s.fontStyle + ' ' + t.s.fontWeight + ' ' + t.s.fontSize + ' ' + t.s.fontFamily;
      var avg = cx.measureText(full).width / full.length + px(t.s.letterSpacing);
      if (avg <= 0) return;
      var er = t.el.getBoundingClientRect();
      var cw = er.width - px(t.s.paddingLeft) - px(t.s.paddingRight) - px(t.s.borderLeftWidth) - px(t.s.borderRightWidth);
      var zeilen = Math.round(t.box.height / t.lh);
      var lw = zeilen >= 2 ? Math.min(cw, t.box.width) : t.box.width;
      var z = Math.round(lw / avg);
      if (z > maxZ + 2) v('T4', t.el, z + ' characters/line', '≤ ' + maxZ, 'max-width to about ' + Math.round(maxZ * avg) + 'px (' + Math.round(maxZ * avg / t.fs * 10) / 10 + 'em)', 'T4|' + sig(t.el) + '|' + z);
    });

    var ME = C.measure;
    if (ME && PROSA_SEL) document.querySelectorAll(PROSA_SEL).forEach(function (pr) {
      if (!sichtbar(pr) || inGrafik(pr)) return;
      var ps0 = cs(pr), w = r05(pr.getBoundingClientRect().width - px(ps0.paddingLeft) - px(ps0.paddingRight)), wmax = cfg(ME, 'spalte_px_max');
      if (wmax && w > wmax + tol) v('T4', pr, 'text column ' + w + 'px', '≤ ' + wmax + 'px', 'keep max-width: var(--measure-article) on the prose column', 'T4m|' + w);
      var zmin = cfgD(ME, 'zeichen_min'); if (!zmin) return;
      block.forEach(function (t) {
        if (t.tag !== 'p' || !pr.contains(t.el) || t.fs >= 20) return;
        var zeilen = Math.round(t.box.height / t.lh); if (zeilen < 3) return;
        var full = (t.el.textContent || '').replace(/\s+/g, ' ').trim();
        cx.font = t.s.fontStyle + ' ' + t.s.fontWeight + ' ' + t.s.fontSize + ' ' + t.s.fontFamily;
        var avg = cx.measureText(full).width / full.length + px(t.s.letterSpacing); if (avg <= 0) return;
        var z = Math.round(Math.min(t.el.getBoundingClientRect().width, t.box.width) / avg);
        if (z < zmin) v('T4', t.el, z + ' characters/line', '≥ ' + zmin, 'column too narrow: text column at --measure-article (620), not narrower', 'T4z|' + z);
      });
    });

    function feldText(el) { return /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName); }
    TX.concat(Array.prototype.slice.call(document.querySelectorAll('input,select,textarea')).filter(function (e) {
      return sichtbar(e) && !/^(hidden|checkbox|radio|range|color|file|submit|button|image|reset)$/.test(e.type);
    }).map(function (e) { var s = cs(e); return { el: e, fs: px(s.fontSize), fw: px(s.fontWeight), s: s, feld: true }; })).forEach(function (t) {
      var el = t.el;
      if (el.closest(':disabled,[aria-disabled=true],[inert]')) return;
      var lab = el.closest('label');
      if (lab && lab.control && lab.control.disabled) return;

      var clipText = /text/.test((t.s.backgroundClip || '') + ' ' + (t.s.webkitBackgroundClip || '')) && t.s.backgroundImage !== 'none';
      var bg = hintergrund(clipText ? el.parentElement : el);
      if (bg.unbekannt && bg.kand.length <= 1) return;
      var gross = t.fs >= 24 || (t.fs >= 18.66 && t.fw >= 700);
      var grossAb = C.kontrast.gross_text_ab_px || 24, fettAb = C.kontrast.gross_text_fett_ab_px || 18.66;
      gross = t.fs >= grossAb || (t.fs >= fettAb && t.fw >= 700);
      var min = gross ? C.kontrast.gross_text_min : C.kontrast.text_min;
      var op = 1;
      for (var e = el; e && e !== bg.bisEl; e = e.parentElement) op *= px(cs(e).opacity === '' ? 1 : cs(e).opacity);
      function pruef(farbStr, was) {
        var c = farbe(farbStr).slice(); c[3] *= op;
        var worst = 99, wbg = null;
        bg.kand.forEach(function (b) { var k = kontrast(blend(c, b), b); if (k < worst) { worst = k; wbg = b; } });
        if (worst + 0.005 < min) v('K1', el, r1(worst) + ':1 ' + was + hex(blend(c, wbg)) + ' on ' + hex(wbg), '≥ ' + min + ':1', 'change text colour/surface until ≥ ' + min + ':1', 'K1|' + sig(el) + '|' + was + hex(c) + '|' + hex(wbg));
      }
      if (t.feld) {
        if (el.value) pruef(t.s.color, 'field text ');
        var ph = el.getAttribute('placeholder');
        if (ph && !el.value) { var pc = getComputedStyle(el, '::placeholder').color; var mm = min; min = C.kontrast.platzhalter_min || min; pruef(pc, 'placeholder '); min = mm; }
        if (el.tagName === 'SELECT') pruef(t.s.color, 'select ');
      } else if (clipText) stopsAus(t.s.backgroundImage).forEach(function (c) { pruef('rgba(' + c.slice(0, 3).join(',') + ',' + c[3] + ')', 'gradient text '); });
      else pruef(t.s.color, '');
    });

    var gmin = C.kontrast.grenze_feld_fokus_min || 3, fmin = C.kontrast.feld_flaeche_min || 1.04;
    function feldKette(f) {
      var fr = f.getBoundingClientRect(), kette = [f];
      for (var a = f.parentElement, i = 0; a && i < 3; a = a.parentElement, i++) {
        var ar = a.getBoundingClientRect();
        if (ar.height > fr.height + 20 || ar.width > fr.width + 120) break;
        kette.push(a);
      }
      return kette;
    }
    function feldGrenze(kette, nurFlaeche) {
      var best = 0;
      kette.forEach(function (e) {
        var surf = hintergrund(e.parentElement).kand, s = cs(e);
        var cand = [];
        var bc = farbe(s.backgroundColor); if (bc[3] > 0) cand.push(bc);
        if (!nurFlaeche) {
          ['Top', 'Bottom', 'Left', 'Right'].forEach(function (k) { if (px(s['border' + k + 'Width']) >= 1 && !/none|hidden/.test(s['border' + k + 'Style'])) cand.push(farbe(s['border' + k + 'Color'])); });
          if (px(s.outlineWidth) >= 1 && !/none|hidden/.test(s.outlineStyle)) cand.push(farbe(s.outlineColor));
          if (s.boxShadow && s.boxShadow !== 'none') s.boxShadow.split(/,(?![^(]*\))/).forEach(function (sh) {
            var m = sh.match(/(rgba?\([^)]*\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px\s+([\d.]+)px/);
            if (m && (+m[5] >= 1 || (+m[4] === 0 && (Math.abs(+m[2]) >= 1 || Math.abs(+m[3]) >= 1)))) cand.push(farbe(m[1]));
          });
        }
        cand.forEach(function (c) {
          var w = 99; surf.forEach(function (b) { w = Math.min(w, kontrast(blend(c, b), b)); });
          best = Math.max(best, w);
        });
      });
      return best;
    }
    function feldLabel(f) {
      var labs = [];
      if (f.id) labs = labs.concat(Array.prototype.slice.call(document.querySelectorAll('label[for="' + (window.CSS && CSS.escape ? CSS.escape(f.id) : f.id) + '"]')));
      var w = f.closest('label'); if (w) labs.push(w);
      (f.getAttribute('aria-labelledby') || '').split(/\s+/).forEach(function (id) { var e = id && document.getElementById(id); if (e) labs.push(e); });
      return labs.some(function (l) { return sichtbar(l) && (l.textContent || '').replace(/\s+/g, '').length > 0; });
    }
    var vorFokus = document.activeElement;
    document.querySelectorAll('input,select,textarea').forEach(function (f) {
      if (/^(hidden|checkbox|radio|range|color|file|submit|button|image|reset)$/.test(f.type) || !sichtbar(f)) return;
      var kette = feldKette(f);
      if (!feldLabel(f)) {
        var fl = feldGrenze(kette, true);
        if (fl + 0.005 < fmin) v('K2', f, 'no visible label, surface ' + r1(fl * 100) / 100 + ':1', 'label or surface ≥ ' + fmin + ':1', 'visible <label> for the field (placeholder does not count) – or a field surface that stands out from its surroundings', 'K2l|' + sig(f));
      }
      if (f.disabled) return;
      var fok = 0;
      try { f.focus({ preventScroll: true }); fok = feldGrenze(kette, false); f.blur(); } catch (e) { fok = 99; }
      if (fok + 0.005 < gmin) v('K2', f, r1(fok) + ':1 focus', '≥ ' + gmin + ':1', 'focus state with border/ring ≥ ' + gmin + ':1 to the surroundings (--line-input-focus)', 'K2f|' + sig(f) + '|' + r1(fok));
    });
    if (vorFokus && vorFokus !== document.body && vorFokus.focus) try { vorFokus.focus({ preventScroll: true }); } catch (e) {}

    var kmin = cfg(C.kontrast, 'grenze_karte_min') || 0;
    if (kmin) SEKS.forEach(function (sec) {
      Array.prototype.forEach.call(sec.getElementsByTagName('*'), function (b) {
        if (/^(INPUT|SELECT|TEXTAREA|BUTTON|A|SPAN|svg|IMG|LABEL|TD|TH|TR)$/.test(b.tagName) || b.closest('svg')) return;
        var s = cs(b), r = b.getBoundingClientRect();
        if (r.width < 120 || r.height < 80 || r.width > innerWidth * 0.95 || px(s.paddingTop) < 12 || px(s.paddingLeft) < 12) return;
        var bc = farbe(s.backgroundColor), hatRand = ['Top', 'Right', 'Bottom', 'Left'].some(function (k) { return px(s['border' + k + 'Width']) >= 1 && !/none|hidden/.test(s['border' + k + 'Style']); });
        var hatKontur = px(s.outlineWidth) >= 1 && /solid|dashed|dotted|double/.test(s.outlineStyle) && farbe(s.outlineColor)[3] > 0.04;
        if (bc[3] <= 0.04 && !hatRand && !hatKontur) return;
        if (s.boxShadow && s.boxShadow !== 'none' || s.backgroundImage !== 'none' || !sichtbar(b)) return;
        var surf = hintergrund(b.parentElement).kand, best = 0;
        var cand = []; if (bc[3] > 0.04) cand.push(bc);
        if (hatRand) ['Top', 'Right', 'Bottom', 'Left'].forEach(function (k) { if (px(s['border' + k + 'Width']) >= 1) cand.push(farbe(s['border' + k + 'Color'])); });
        if (px(s.outlineWidth) >= 1 && /solid|dashed|dotted|double/.test(s.outlineStyle)) { var oc = farbe(s.outlineColor); if (oc[3] > 0.04) cand.push(oc); }
        cand.forEach(function (c) { var w = 99; surf.forEach(function (x) { w = Math.min(w, kontrast(blend(c, x), x)); }); best = Math.max(best, w); });
        if (best + 0.005 < kmin) v('K2', b, r1(best * 100) / 100 + ':1 card edge', '≥ ' + kmin + ':1', 'card does not stand out: tint the surface or add a hairline/shadow', 'K2k|' + sig(b));
      });
    });

    var skala = cfg(C.abstand, 'skala') || [];
    var mikroAb = cfg(C.abstand, 'skala_ab_px') || 0, mikro = cfg(C.abstand, 'mikro_unter_12_erlaubt') || [];
    function gapOk(g) { if (g <= tol) return true; if (mikroAb && g < mikroAb - tol && mikro.length) return aufSkala(g, mikro, tol) || aufSkala(g, skala, tol); return aufSkala(g, skala, tol); }
    var paare = [];
    SEKS.forEach(function (sec) {
      var all = [sec].concat(Array.prototype.slice.call(sec.getElementsByTagName('*')));
      all.forEach(function (p) {
        if (p.tagName === 'svg' || p.closest('svg') || inGrafik(p) || /^(P|H[1-6]|SPAN|A|BUTTON|LABEL|SELECT|LI)$/.test(p.tagName) && !p.children.length) return;
        if (!p.children.length || INLINE.test(cs(p).display) || !sichtbar(p)) return;
        gestapelt(p).forEach(function (x) { if (x.gap >= 0 && x.gap < 400 && !autoOben(x.b) && !kat(x.a, 'beschriftung') && !kat(x.b, 'beschriftung')) { x.p = p; x.sec = sec; paare.push(x); } });
      });
    });
    paare.forEach(function (x) {
      if (skala.length && !gapOk(x.gap)) v('A1', x.b, x.gap + 'px gap above', 'scale: ' + naechste(x.gap, skala), 'spacing (margin/gap) to ' + naechste(x.gap, skala) + 'px', 'A1|' + sekName(x.sec) + '|' + sig(x.p) + '|' + x.gap);
    });
    var nachSig = {};

    paare.forEach(function (x) { var k = sig(x.a) + '→' + sig(x.b), pk = sig(x.p) + ' ' + k + (kat(x.sec, 'abschnitt') ? ' ' + zelleId(x.b) : '') + (x.gap <= tol ? ' |fuge' : ''); (nachSig[pk] = nachSig[pk] || []).push(x); x.k = k; });
    Object.keys(nachSig).forEach(function (k) {
      var g = nachSig[k]; if (g.length < 2) return;
      var z = {}; g.forEach(function (x) { z[x.gap] = (z[x.gap] || 0) + 1; });
      var ws = Object.keys(z).map(Number).sort(function (a, b) { return z[b] - z[a] || a - b; });
      if (ws.length < 2) return;
      var soll = ws[0];
      if (z[soll] < 2 && g.length < 3) return;
      g.forEach(function (x) {
        if (Math.abs(x.gap - soll) <= tol) return;
        v('A1', x.b, x.k + ' ' + x.gap + 'px', soll + 'px like at ' + z[soll] + ' other places', 'same pairing → same gap: on ' + soll + 'px', 'A1s|' + k + '|' + x.gap + '|' + sekName(x.sec));
      });
    });

    var RHY = (C.abstand || {}).rhythmus; if (!RHY || RHY.art !== 'luecke') RHY = null;
    var RHY_KAT = !!document.querySelector('main[data-katalog], [data-katalog="seite"]');
    var luecke = new Map(), ersteNachKopf = new Set();
    var abY0 = cfg(C.abstand, 'abschnitt_y') || [], abPaare = abY0.filter(function (x) { return x && typeof x === 'object'; });
    var abY = abPaare.length ? [] : (abY0.length ? abY0 : skala);
    var einzug = new Map();
    SEKS.forEach(function (sec) {
      if (ZZR.has(sec)) return;
      var bx = sichtbareBoxen(sec); if (!bx.length) return;
      bx = bx.concat(linienKanten(sec));
      var sr = sec.getBoundingClientRect();
      var top = r05(Math.min.apply(null, bx.map(function (b) { return b.top; })) - sr.top);
      var bot = r05(sr.bottom - Math.max.apply(null, bx.map(function (b) { return b.bottom; })));
      if (hatBox(sec)) {
        var bgS = cs(sec).backgroundColor, vS = sec.previousElementSibling, nS = sec.nextElementSibling;
        while (vS && vS.hasAttribute('data-katalog')) vS = vS.previousElementSibling; while (nS && nS.hasAttribute('data-katalog')) nS = nS.nextElementSibling;
        if (!vS || cs(vS).backgroundColor !== bgS) top = 0;
        if (!nS || cs(nS).backgroundColor !== bgS) bot = 0;
      }
      einzug.set(sec, { top: top, bot: bot });
      if (rahmen(sec) || kat(sec, 'abschnitt')) return;

      if (parseFloat(cs(sec).minHeight) >= innerHeight * 0.9) return;
      if (abPaare.length && !fuss(sec)) {
        var passt = abPaare.some(function (p) { return Math.abs(p.oben - top) <= tol + 0.5 && Math.abs(p.unten - bot) <= tol + 0.5; });
        if (!passt) {
          var best = abPaare.slice().sort(function (a, b) { return (Math.abs(a.oben - top) + Math.abs(a.unten - bot)) - (Math.abs(b.oben - top) + Math.abs(b.unten - bot)); })[0];
          v('A1', sec, 'section top/bottom ' + top + '/' + bot + 'px', 'pair from abschnitt_y, nearest ' + best.oben + '/' + best.unten + (best.ton ? ' (' + best.ton + ')' : ''), 'section padding-block to ' + best.oben + 'px ' + best.unten + 'px', 'A1y|' + top + '|' + bot);
        }
      }
      if (RHY) return;
      [['oben', top], ['unten', bot]].forEach(function (e) {
        if (e[1] > 0 && abY.length && !aufSkala(e[1], abY, tol)) v('A1', sec, 'section ' + e[0] + ' ' + e[1] + 'px', naechste(e[1], abY), 'section padding-block to ' + naechste(e[1], abY) + 'px');
      });
    });
    if (RHY) (function () {
      var L = (handy() && RHY.luecken_handy) ? RHY.luecken_handy : (RHY.luecken || []);
      var vorher = null;
      SEKS.forEach(function (sec) {
        var e = einzug.get(sec); if (!e) return;
        var sr = sec.getBoundingClientRect(), obenSicht = sr.top + e.top, untenSicht = sr.bottom - e.bot;
        if (!vorher || vorher.kopfzeile) ersteNachKopf.add(sec);
        if (vorher && !vorher.kopfzeile && obenSicht >= vorher.unten - 0.5) {
          var g = r05(obenSicht - vorher.unten); luecke.set(sec, g);
          var Lmin = Math.min.apply(null, L), Lmax = Math.max.apply(null, L);

          if (!RHY_KAT && L.length && g <= Lmax + Math.max(tol, 2) && !aufSkala(g, L, Math.max(tol, 2)) && !fuss(sec) && !kat(sec, 'abschnitt') && !rahmen(sec))
            v('A1', sec, 'gap to the previous section ' + g + 'px', naechste(g, L), 'set the space between the sections to ' + naechste(g, L) + 'px (gap rhythm, abstand.rhythmus)', 'A1r|' + g);
        }

        var csV = getComputedStyle(sec), pos = csV.position, topV = parseFloat(csV.top);
        vorher = { unten: untenSicht, kopfzeile: (pos === 'fixed' && sr.top <= 1) || (pos === 'sticky' && isFinite(topV) && topV <= 1) || ((pos === 'sticky' || pos === 'fixed') && sr.top <= 1) };
      });
    })();

    if (PROSA_SEL) (function () {
      var RA = merge(PROSA.raender || {}, handy() ? (PROSA.raender_handy || {}) : {});
      var ptol = PROSA.toleranz != null ? PROSA.toleranz : tol, liGap = cfg(PROSA, 'li_li');
      function art(e) {
        var t = e.tagName;
        if (t === 'P') return /(^|\s)k-prose__lede(\s|$)/.test(e.className) ? 'lede' : 'p';
        if (/^H[2-4]$/.test(t)) return t.toLowerCase();
        if (t === 'UL' || t === 'OL') return 'liste';
        if (t === 'FIGURE') return 'figure';
        if (t === 'BLOCKQUOTE') return 'zitat';
        if (t === 'PRE' || t === 'TABLE' || hatBox(e)) return 'block';
        return null;
      }
      function folge(p, out) {
        kinder(p).forEach(function (k) { var a = art(k); if (a) out.push({ el: k, art: a }); else if (k.children.length) folge(k, out); });
        return out;
      }
      document.querySelectorAll(PROSA_SEL).forEach(function (pr) {
        if (!sichtbar(pr) || inGrafik(pr) || (NUR && !imBereich(pr))) return;
        var f = folge(pr, []);
        for (var i = 1; i < f.length; i++) {
          var x = f[i - 1], y = f[i], ra = RA[x.art], rb = RA[y.art];
          if (!ra || !rb) continue;
          var a = x.el.getBoundingClientRect(), b = y.el.getBoundingClientRect();
          if (b.top < a.bottom - 0.5) continue;
          var gap = r05(b.top - a.bottom), soll = Math.max(ra[1], rb[0]);
          if (Math.abs(gap - soll) > ptol) v('A1', y.el, 'prose ' + x.art + '→' + y.art + ' ' + gap + 'px', soll + 'px (prose rhythm, max of the margins ' + ra[1] + '/' + rb[0] + ')', gap > soll ? 'margins add up: wrapper without display:flex/grid/flow-root and without border/padding, only the .k-prose margins' : 'take margins from the --prose-… tokens, do not override', 'A1p|' + x.art + '>' + y.art + '|' + gap);
        }
        if (liGap != null) Array.prototype.forEach.call(pr.querySelectorAll('ul,ol'), function (l) {
          if (l.closest('figure, [data-grafik]') && pr.contains(l.closest('figure, [data-grafik]'))) return;
          var li = kinder(l).filter(function (k) { return k.tagName === 'LI'; });
          for (var j = 1; j < li.length; j++) {
            var g = r05(li[j].getBoundingClientRect().top - li[j - 1].getBoundingClientRect().bottom);
            if (Math.abs(g - liGap) > ptol) { v('A1', li[j], 'prose item→item ' + g + 'px', liGap + 'px', 'list spacing via --prose-li-gap', 'A1p|li|' + g); break; }
          }
        });
      });
    })();
    var kzi = cfg(C.abstand, 'kopf_zu_inhalt') || [];

    var kopfGaps = [], kopfInfo = new Map();
    var ratio = cfgD(C.abstand, 'naehe_innen_zu_aussen_max') || (handy() && C.abstand.naehe_innen_zu_aussen_max ? 1 : cfg(C.abstand, 'naehe_innen_zu_aussen_max')) || 1;
    SEKS.forEach(function (sec) {
      if (rahmen(sec) || kat(sec, 'abschnitt')) return;
      var h = Array.prototype.find.call(sec.querySelectorAll('h1,h2'), function (e) { return sichtbar(e) && !inGrafik(e); });
      if (!h) return;
      var gp = h.parentElement, g1 = null, g2 = null, inhalt = null;
      var hr = h.getBoundingClientRect();
      var nach = kinder(gp); var i = nach.indexOf(h);
      if (i >= 0 && nach[i + 1]) { var lr = nach[i + 1].getBoundingClientRect(); if (lr.top >= hr.bottom - 0.5) g1 = r05(lr.top - hr.bottom); }
      var textGruppe = gp !== sec && kinder(gp).length <= 6 && !gp.querySelector('ul,ol,table,form,img,canvas,' + GSEL) && kinder(gp).every(function (k) { return k.getBoundingClientRect().height < 220; });
      if (textGruppe) {
        var H = gp;
        while (H.parentElement && H.parentElement !== sec) { var sib = kinder(H.parentElement); if (sib.indexOf(H) < sib.length - 1) break; H = H.parentElement; }
        var sib2 = kinder(H.parentElement), j = sib2.indexOf(H);
        if (j >= 0 && sib2[j + 1]) {
          var a = H.getBoundingClientRect(), b = sib2[j + 1].getBoundingClientRect();
          if (b.top >= a.bottom - 0.5 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0) { g2 = r05(b.top - a.bottom); inhalt = sib2[j + 1]; }
        }
      }
      var pad = (einzug.get(sec) || {}).top;
      if (RHY && luecke.has(sec)) pad = Math.max(pad || 0, luecke.get(sec));
      if (RHY && RHY_KAT) pad = null;
      if (RHY && ersteNachKopf.has(sec)) pad = null;
      var g0 = null;
      if (i > 0 && nach[i - 1]) { var er0 = nach[i - 1].getBoundingClientRect(); if (hr.top >= er0.bottom - 0.5) g0 = r05(hr.top - er0.bottom); }
      kopfInfo.set(sec, { g2: g2 });
      var stapel = cfg(C.abstand, 'kopf_stapel') || [];
      if (stapel.length && textGruppe) [['eyebrow→title', g0, h], ['title→lead', g1, nach[i + 1]]].forEach(function (e) {
        if (e[1] != null && e[1] > 0 && !aufSkala(e[1], stapel, tol)) v('A2', e[2], e[0] + ' ' + e[1] + 'px', stapel.join('/') + 'px', 'head stack to ' + naechste(e[1], stapel) + 'px', 'A2s|' + e[0] + '|' + e[1]);
      });
      var kq = cfgD(C.abstand, 'kopf_zu_inhalt_durch_kopf_stapel_min');
      var st = g1 != null ? g1 : g0;
      if (kq && g2 != null && st > 0 && g2 / st + 0.005 < kq) v('A2', inhalt, 'head→content ' + g2 + 'px = ' + r1(g2 / st) + '× head stack ' + st + 'px', '≥ ' + kq + '×', 'head→content gap to ≥ ' + Math.ceil(kq * st) + 'px larger');
      if (g1 != null && g2 != null && g1 >= g2 - tol) v('A2', h, 'title→lead ' + g1 + 'px ≥ head→content ' + g2 + 'px', 'title→lead < head→content', 'tighten the head or enlarge head→content (proximity shows belonging)');
      if (g2 != null && pad != null && !fuss(sec) && g2 >= pad + tol && hatBoxSek(sec)) v('A2', inhalt, 'head→content ' + g2 + 'px ≥ section padding ' + pad + 'px', 'head→content < section padding', 'enlarge section padding or reduce head→content');
      if (g2 != null && kzi.length && !aufSkala(g2, kzi, tol)) v('A2', inhalt, 'head→content ' + g2 + 'px', kzi.join('/') + 'px', 'head→content gap to ' + naechste(g2, kzi) + 'px', 'A2k|' + g2);
      if (g2 != null && !kzi.length) kopfGaps.push({ g: g2, el: inhalt });
    });
    if (kopfGaps.length >= 3) {
      var kz2 = {}; kopfGaps.forEach(function (x) { kz2[x.g] = (kz2[x.g] || 0) + 1; });
      var top = Object.keys(kz2).map(Number).sort(function (a, b) { return kz2[b] - kz2[a]; })[0];
      if (kz2[top] >= 2) kopfGaps.forEach(function (x) { if (kz2[x.g] === 1 && Math.abs(x.g - top) > tol) v('A2', x.el, 'head→content ' + x.g + 'px', top + 'px like in ' + kz2[top] + ' sections', 'make head→content gaps uniform'); });
    }
    function hatBoxSek(sec) { return true; }

    var zmin = cfgD(C.abstand, 'zwischen_abschnitten_min'), zq = cfgD(C.abstand, 'zwischen_durch_kopf_zu_inhalt_min');
    for (var si = 1; si < SEKS.length; si++) {
      var A = SEKS[si - 1], B = SEKS[si];
      if (rahmen(A) || rahmen(B) || kat(A, 'abschnitt') || kat(B, 'abschnitt')) continue;
      var ea = einzug.get(A), eb = einzug.get(B); if (!ea || !eb) continue;
      if (!B.querySelector('h1,h2')) continue;

      var zw = Math.max(0, B.getBoundingClientRect().top - A.getBoundingClientRect().bottom);
      var sum = r05(ea.bot + eb.top + zw);
      if (zmin && sum + tol < zmin) v('A2', B, 'between ' + sekName(A) + ' and ' + sekName(B) + ' ' + sum + 'px', '≥ ' + zmin + 'px', 'enlarge bottom/top padding (sections separate by white space)');
      var kb = kopfInfo.get(B);
      if (zq && kb && kb.g2 > 0 && !document.querySelector('main[data-katalog]') && sum / kb.g2 + 0.005 < zq) v('A2', B, 'between ' + sum + 'px = ' + r1(sum / kb.g2) + '× head→content ' + kb.g2 + 'px', '≥ ' + zq + '×', 'enlarge the gap between sections or reduce head→content');
    }

    var serien = [];
    SEKS.forEach(function (sec) {
      Array.prototype.forEach.call(sec.getElementsByTagName('*'), function (p) {
        if (p.closest('svg') || INLINE.test(cs(p).display)) return;
        var ks = kinder(p); if (ks.length < 2) return;
        var z = {}; ks.forEach(function (k) { var s = sig(k); (z[s] = z[s] || []).push(k); });
        Object.keys(z).forEach(function (s) { if (z[s].length >= 2) serien.push({ p: p, items: z[s], sig: s, sec: sec }); });
      });
    });
    function innenAbstaende(item) {
      var out = [];
      (function rek(e, d) { if (d > 3) return; gestapelt(e).forEach(function (x) { out.push(x.gap); }); kinder(e).forEach(function (k) { if (!hatBox(k)) rek(k, d + 1); }); })(item, 0);
      return out;
    }
    function aussenAbstaende(items, inhalt) {
      var out = [], alle = items[0] && items[0].parentElement ? kinder(items[0].parentElement) : [];
      for (var i = 1; i < items.length; i++) {

        var ia = alle.indexOf(items[i - 1]), ib = alle.indexOf(items[i]);
        if (ia >= 0 && ib >= 0 && ib - ia !== 1) continue;
        var a = items[i - 1].getBoundingClientRect(), b = items[i].getBoundingClientRect();
        if (Math.abs(a.top - b.top) <= 4 && b.left >= a.right - 0.5) out.push({ g: r05(b.left - a.right), dir: 'x', el: items[i] });
        else if (b.top >= a.bottom - 0.5) {

          var g = b.top - a.bottom, ba = inhalt ? sichtbareBoxen(items[i - 1]) : [], bb = inhalt ? sichtbareBoxen(items[i]) : [];
          if (ba.length && bb.length) { var gv = Math.min.apply(null, bb.map(function (x) { return x.top; })) - Math.max.apply(null, ba.map(function (x) { return x.bottom; })); if (gv > g) g = gv; }
          out.push({ g: r05(g), dir: 'y', el: items[i] });
        }
      }
      return out;
    }
    function katSerie(sr) { return sr.items[0].matches('[data-katalog~="zelle"]') || sr.p.matches('[data-katalog~="varianten"]'); }
    serien.forEach(function (sr) {
      if (sr.items.length < 3 || sr.items.some(hatBox) || inGrafik(sr.p) || katSerie(sr)) return;
      if (sr.items.every(function (k) { return !k.children.length; })) return;
      var au = aussenAbstaende(sr.items, true).filter(function (x) { return x.dir === 'y'; }); if (!au.length) return;
      var med = au.map(function (x) { return x.g; }).sort(function (a, b) { return a - b; })[Math.floor(au.length / 2)];
      var inn = []; sr.items.forEach(function (k) { inn = inn.concat(innenAbstaende(k)); });
      if (!inn.length || med <= 0) return;
      var mx = Math.max.apply(null, inn);
      if (mx > ratio * med + tol) v('A2', sr.items[0], 'inside ' + mx + 'px > ' + ratio + '× outside ' + med + 'px', 'inside ≤ ' + r1(ratio * med) + 'px', 'reduce spacing inside the element or enlarge spacing between elements', 'A2i|' + sr.sig + '|' + sekName(sr.sec));
    });

    var reihenOff = new Map();
    serien.forEach(function (sr) {
      var r0 = sr.items[0].getBoundingClientRect();
      sr.items.forEach(function (k) { var r = k.getBoundingClientRect(); if (k !== sr.items[0] && !reihenOff.has(k)) reihenOff.set(k, r0.left - r.left); });
    });
    var snap = cfg(C.achsen, 'snap') || 2, fast = cfg(C.achsen, 'fast_gleich_max') || 6, maxK = cfg(C.achsen, 'max_linke_kanten_je_abschnitt') || 0, maxM = cfg(C.achsen, 'max_mittelachsen_je_abschnitt') || 0;
    SEKS.forEach(function (sec) {
      if (rahmen(sec)) return;
      var links = [], mitten = [];
      block.forEach(function (t) {
        if (!sec.contains(t.el) || t.el.closest('nav,button,a,label,table,thead,tbody,tr,td,th,select')) return;
        if (INLINE.test(t.s.display)) return;
        if (t.el.parentElement.closest('[data-k-woerter]')) return;
        if (t.el.closest('[data-grafik],[data-k-obj],[data-objekt],.k-stage')) return;
        var pa = t.el.parentElement, pcs = cs(pa);
        if (/flex/.test(pcs.display) && !/column/.test(pcs.flexDirection) && kinder(pa)[0] !== t.el) return;
        var er = t.el.getBoundingClientRect(), bx = hatBox(t.el);
        var off = 0; for (var an = t.el; an && an !== sec; an = an.parentElement) if (reihenOff.has(an)) { off = reihenOff.get(an); break; }
        if (bx && (er.width < 48 || er.height < 48) && /flex|grid/.test(t.s.display) && /center/.test(t.s.justifyContent + t.s.alignItems)) return;
        if (/center/.test(t.s.textAlign) || (bx && /inline/.test(t.s.display) && /center/.test(cs(t.el.parentElement).textAlign + cs(t.el.parentElement).alignItems + cs(t.el.parentElement).justifyContent))) mitten.push({ x: r05(off + (bx ? (er.left + er.right) / 2 : (t.box.left + t.box.right) / 2)), t: t });
        else if (!/right|end/.test(t.s.textAlign)) links.push({ x: r05(off + (bx ? er.left : er.left + px(t.s.paddingLeft) + px(t.s.borderLeftWidth))), t: t });
      });
      function kanten(arr, art) {
        arr.sort(function (a, b) { return a.x - b.x; });
        var gr = [];
        arr.forEach(function (e) { var g = gr[gr.length - 1]; if (g && e.x - g.x1 <= snap) { g.m.push(e); g.x1 = e.x; } else gr.push({ x0: e.x, x1: e.x, m: [e] }); });
        for (var i = 1; i < gr.length; i++) {
          var d = r05(gr[i].x0 - gr[i - 1].x1);
          if (d > snap && d <= fast) {
            var klein = gr[i].m.length <= gr[i - 1].m.length ? gr[i] : gr[i - 1], gross = klein === gr[i] ? gr[i - 1] : gr[i];
            v('X1', klein.m[0].t.el, art + ' ' + klein.x0 + 'px', gross.x0 + 'px like ' + loc(gross.m[0].t.el).slice(0, 34) + ' (' + d + 'px off)', 'onto the same ' + art + ' as the ' + gross.m.length + ' neighbours (align padding/margin)');
          }
        }
        return gr.length;
      }
      if (kat(sec, 'abschnitt')) {
        var gr = {}, art = { links: links, mitten: mitten };
        Object.keys(art).forEach(function (a) { art[a].forEach(function (e) { var k = a + zelleId(e.t.el); (gr[k] = gr[k] || []).push(e); }); });
        Object.keys(gr).forEach(function (k) { kanten(gr[k], /^links/.test(k) ? 'left edge' : 'centre axis'); });
        return;
      }
      var nl = kanten(links, 'left edge');
      var nm = kanten(mitten, 'centre axis');
      if (maxM && nm > maxM) v('X1', sec, nm + ' centre axes', '≤ ' + maxM, 'put centred blocks on one shared centre axis');
      if (maxK && nl > maxK) v('X1', sec, nl + ' left edges', '≤ ' + maxK, 'align text blocks to fewer shared edges');
    });

    serien.forEach(function (sr) {
      var ps2 = cs(sr.p), istReihe = /grid/.test(ps2.display) || (/flex/.test(ps2.display) && !/column/.test(ps2.flexDirection));
      if (inGrafik(sr.p) && !sr.p.closest(GSEL) ) return;
      if (katSerie(sr)) return;
      if (sr.p.hasAttribute('data-ungleich')) return;

      if (/end/.test(ps2.alignItems) && istReihe || sr.items.every(function (k) { var q = cs(k); return /flex/.test(q.display) && /column/.test(q.flexDirection) && /end/.test(q.justifyContent); })) return;
      var boxen = sr.items.filter(function (k) { return hatBox(k) || k.children.length >= 2; });
      if (istReihe && boxen.length === sr.items.length) {
        var reihen = [];

        sr.items.forEach(function (k) { if (/span\s*([2-9]|\d\d)/.test(cs(k).gridRowEnd) || /span\s*([2-9]|\d\d)/.test(cs(k).gridRowStart)) return; var r = k.getBoundingClientRect(); var rw = reihen.find(function (x) { return Math.abs(x.top - r.top) <= 2; }); if (rw) rw.m.push({ k: k, r: r }); else reihen.push({ top: r.top, m: [{ k: k, r: r }] }); });
        var alleBreiten = sr.items.map(function (k) { return r05(k.getBoundingClientRect().width); });
        reihen.forEach(function (rw) {
          if (rw.m.length < 2) return;
          if (rw.m.length >= 3) {
            var kk = rw.m.map(function (x) { return kinder(x.k); }), n0 = kk[0].length;
            var sigs0 = kk[0].map(sig).join(',');
            if (n0 >= 2 && kk.every(function (k) { return k.length === n0 && k.map(sig).join(',') === sigs0; })) {
              for (var ci = 1; ci < n0; ci++) {
                var offs = kk.map(function (k, ii) { return r05(k[ci].getBoundingClientRect().top - rw.m[ii].r.top); });
                var lo = Math.min.apply(null, offs), hi = Math.max.apply(null, offs);
                if (hi - lo > gtol) { var bad = offs.indexOf(hi); v('G1', kk[bad][ci], 'starts ' + (hi - lo) + 'px lower than in its neighbours', 'equal height in the row', 'keep the preceding elements equally tall (shorter/one-line titles or min-height), then the rows align', 'G1f|' + sr.sig + '|' + ci); break; }

              }
              var tief = kk.map(function (k) { return k.find(function (e) { return kinder(e).length >= 2; }); });
              if (tief.every(Boolean)) {
                var k2 = tief.map(kinder), n2 = k2[0].length, sg2 = k2[0].map(sig).join(',');
                if (k2.every(function (k) { return k.length === n2 && k.map(sig).join(',') === sg2; })) for (var cj = 1; cj < n2; cj++) {
                  var of2 = k2.map(function (k, ii) { return r05(k[cj].getBoundingClientRect().top - rw.m[ii].r.top); });
                  var lo2 = Math.min.apply(null, of2), hi2 = Math.max.apply(null, of2);
                  if (hi2 - lo2 > gtol) { var b2 = of2.indexOf(hi2); v('G1', k2[b2][cj], 'starts ' + (hi2 - lo2) + 'px lower than in its neighbours', 'equal height in the row', 'keep titles in the row equally tall (shorter/one line or min-height), then the texts align', 'G1f|' + sr.sig + '|t' + cj); break; }
                }
              }
            }
          }
          var hs = rw.m.map(function (x) { return r05(x.r.height); }), ws = rw.m.map(function (x) { return r05(x.r.width); });
          if (rw.m.every(function (x) { return hatBox(x.k); }) && Math.max.apply(null, hs) - Math.min.apply(null, hs) > gtol) {
            var hmax = Math.max.apply(null, hs);
            rw.m.forEach(function (x, i) { if (hmax - hs[i] > gtol) v('G1', x.k, 'height ' + hs[i] + 'px', hmax + 'px like neighbour', 'equal height: align-items: stretch / height:100% in the grid', 'G1h|' + sr.sig + '|' + hs[i]); });
          }
          var wmax = Math.max.apply(null, ws), wmin = Math.min.apply(null, ws);

          var chips = /flex/.test(ps2.display) && rw.m.every(function (x) { return cs(x.k).flexGrow === '0' && x.r.height <= 40; });
          if (wmax - wmin > gtol && /^(A|BUTTON|LI)$/.test(rw.m[0].k.tagName) === false && !chips) rw.m.forEach(function (x, i) { var d = wmax - ws[i]; if (d > gtol && d <= wmax * 0.12) v('G1', x.k, 'width ' + ws[i] + 'px', wmax + 'px like neighbour', 'equal column widths: grid-template-columns: repeat(n, 1fr) / flex: 1 1 0', 'G1w|' + sr.sig + '|' + ws[i]); });
        });
      }
      if (sr.items.length >= 3) {
        var au = aussenAbstaende(sr.items);

        var spur = cs(sr.p).display.indexOf('grid') >= 0 ? cs(sr.p).gridTemplateColumns.split(' ').map(parseFloat).filter(function (x) { return x > 0; }) : [];
        var tabZeile = spur.length >= 3 && Math.max.apply(null, spur) - Math.min.apply(null, spur) > 2;
        ['x', 'y'].forEach(function (d) {
          if (d === 'x' && tabZeile) return;
          var g = au.filter(function (x) { return x.dir === d; }); if (g.length < 2) return;
          var z = {}; g.forEach(function (x) { z[x.g] = (z[x.g] || 0) + 1; });
          var ws = Object.keys(z).map(Number).sort(function (a, b) { return z[b] - z[a] || a - b; });
          g.forEach(function (x) { if (Math.abs(x.g - ws[0]) > gtol) v('G1', x.el, 'gap ' + x.g + 'px', ws[0] + 'px like the others', 'even series: gap instead of single margins, all gaps ' + ws[0] + 'px', 'G1g|' + sr.sig + '|' + x.g); });
        });

        var mk = sr.items.map(function (k) { var f = kinder(k)[0]; return f ? f.getBoundingClientRect() : null; });
        var mkEl = sr.items.map(function (k) { return kinder(k)[0]; });
        var geschw = kinder(sr.p), lueckenlos = sr.items.every(function (k, ii) { return !ii || geschw.indexOf(k) - geschw.indexOf(sr.items[ii - 1]) === 1; });
        var option = sr.items.some(function (k) { return k.tagName === 'LABEL' || k.querySelector('input,select,textarea'); });
        if (lueckenlos && !option && mk.every(Boolean) && mk.every(function (r, ii) { return r.width < 64 && r.height < 64 && Math.abs(r.width - r.height) <= 2 && hatBox(mkEl[ii]); })) {
          var dx = [], dy = [];
          for (var i = 1; i < mk.length; i++) { dx.push(r05((mk[i].left + mk[i].right) / 2 - (mk[i - 1].left + mk[i - 1].right) / 2)); dy.push(r05((mk[i].top + mk[i].bottom) / 2 - (mk[i - 1].top + mk[i - 1].bottom) / 2)); }
          var horiz = dx.every(function (d) { return d > 0; }) && dy.every(function (d) { return Math.abs(d) <= 2; });
          if (horiz) { var mn = Math.min.apply(null, dx), mxx = Math.max.apply(null, dx); if (mxx - mn > gtol * 2) v('G1', sr.p, 'marker spacing ' + mn + '–' + mxx + 'px', 'equal (±' + gtol + ')', 'make stations equally wide (grid repeat(n,1fr)), markers centred', 'G1m|' + sr.sig); }
          var vert = dy.every(function (d) { return d > 0; }) && dx.every(function (d) { return Math.abs(d) <= 2; });
          if (vert) { var mn2 = Math.min.apply(null, dy), mx2 = Math.max.apply(null, dy); if (mx2 - mn2 > gtol * 2) v('G1', sr.p, 'vertical marker spacing ' + mn2 + '–' + mx2 + 'px', 'equal (±' + gtol + ')', 'equal station height: min-height per station = tallest station (or equally long texts)', 'G1m|' + sr.sig); }
        }
      }
    });

    var rmax = cfg(C.gleichheit, 'rhythmus_max_werte') || 3;
    var gesehen = new Set();
    SEKS.forEach(function (sec) {
      Array.prototype.forEach.call(sec.getElementsByTagName('*'), function (b) {
        if (!hatBox(b) || inGrafik(b) || b.closest('nav') || !sichtbar(b) || /^(INPUT|SELECT|TEXTAREA|BUTTON|A|SPAN|LABEL)$/.test(b.tagName)) return;
        if (PROSA_SEL && (b.closest(PROSA_SEL) || b.querySelector(PROSA_SEL))) return;
        var r = b.getBoundingClientRect(); if (r.height < 160 || r.width > innerWidth * 0.95) return;
        var gaps = [];
        (function rek(e, d) { if (d > 4) return; gestapelt(e).forEach(function (x) { if (x.gap > 0 && !autoOben(x.b) && !kat(x.a, 'beschriftung') && !kat(x.b, 'beschriftung')) gaps.push(x.gap); }); kinder(e).forEach(function (k) { if (!hatBox(k) || d === 0 && false) rek(k, d + 1); }); })(b, 0);
        var werte = [];
        gaps.sort(function (a, c) { return a - c; }).forEach(function (g) { if (!werte.length || g - werte[werte.length - 1] > gtol) werte.push(g); });
        if (werte.length > rmax && gaps.length >= rmax + 1) {
          var key = sig(b) + '|' + werte.join('/');
          if (gesehen.has(key)) return; gesehen.add(key);
          v('G1', b, werte.length + ' spacing values (' + werte.join('/') + 'px)', '≤ ' + rmax + ' values', 'unify the rhythm: tight (label→field), medium (row→row), wide (group→action)', 'G1r|' + key);
        }
      });
    });

    var hmin = cfg(C.hierarchie, 'groesste_zu_text_min') || 0, h2min = cfg(C.hierarchie, 'h2_zu_text_min') || 0, maxG = cfg(C.typo, 'max_groessen_je_abschnitt') || 0, maxGG = cfg(C.typo, 'max_groessen_gesamt_je_abschnitt') || 0;
    var gAb = /14/.test(String(C.typo.max_groessen_je_abschnitt_gilt_fuer || '')) ? 14 : 0;
    SEKS.forEach(function (sec) {
      if (rahmen(sec) || kat(sec, 'abschnitt')) return;
      var ts = block.filter(function (t) { return sec.contains(t.el); });
      if (!ts.length || !sec.querySelector('h1,h2')) return;

      var zahlen = Array.prototype.filter.call(sec.querySelectorAll('[data-zahl]'), sichtbar).map(function (e) { return { el: e, fs: r05(px(cs(e).fontSize)), tag: e.tagName.toLowerCase(), txt: (e.textContent || '').trim() }; });
      var big = ts.concat(zahlen).reduce(function (a, b) { return b.fs > a.fs ? b : a; });
      if (hmin && big.fs / bodyFs + 0.005 < hmin && !(big.tag === 'h2' && h2min)) v('H1', big.el, 'largest ' + big.fs + 'px = ' + r1(big.fs / bodyFs) + '× Text ' + bodyFs + 'px', '≥ ' + hmin + '×', 'title to ≥ ' + Math.ceil(hmin * bodyFs) + 'px or make the ranking clearer');
      var gs = {}, gz = {}; ts.forEach(function (t) { var k = r05(t.fs); gz[k] = (gz[k] || 0) + t.txt.length; });
      Object.keys(gz).forEach(function (k) { if (gz[k] >= 12 && +k >= gAb) gs[k] = 1; });
      var n = Object.keys(gs).length, alleG = Object.keys(gz).length;
      var vH = katBlock(sec) ? lp : v;
      if (maxGG && alleG > maxGG) vH('H1', sec, alleG + ' font sizes in total (' + Object.keys(gz).sort(function (a, b) { return a - b; }).join('/') + ')', '≤ ' + maxGG, 'merge near-equal sizes');
if (maxG && n > maxG) vH('H1', sec, n + ' font sizes' + (gAb ? ' ≥' + gAb + 'px' : '') + ' (' + Object.keys(gs).sort(function (a, b) { return a - b; }).join('/') + ')', '≤ ' + maxG, 'merge sizes: title, lead, text, small');
    });
    if (h2min) block.forEach(function (t) { if (t.tag === 'h2' && t.fs / bodyFs + 0.005 < h2min) v('H1', t.el, 'h2 ' + t.fs + 'px = ' + r1(t.fs / bodyFs) + '× Text', '≥ ' + h2min + '×', 'h2 to ≥ ' + Math.ceil(h2min * bodyFs) + 'px', 'H1h2|' + t.fs); });

    var inhaltSek = SEKS.filter(function (s) { return !rahmen(s) && !kat(s, 'abschnitt') && s.getBoundingClientRect().height > 120; });
    var mitGrafik = 0;
    inhaltSek.forEach(function (sec) {
      var sr = sec.getBoundingClientRect(), A = sr.width * sr.height, best = 0, bestEl = null, tops = [];
      var kand = Array.prototype.slice.call(sec.querySelectorAll('svg,img,canvas,video,picture,' + GSEL));
      Array.prototype.forEach.call(sec.getElementsByTagName('*'), function (e) {
        var bi = cs(e).backgroundImage; if (bi && bi !== 'none') kand.push(e);
        if (dekoMock(e) && e.parentElement && !dekoMock(e.parentElement) && e.textContent.trim()) kand.push(e);
      });
      kand.forEach(function (e) {
        if (!sichtbar(e)) return;
        var r = e.getBoundingClientRect();
        if ((e.tagName === 'svg' || e.tagName === 'IMG') && (r.width <= 64 || r.height <= 64)) return;
        if (e.tagName === 'svg' && e.parentElement.closest('svg')) return;
        var w = Math.min(r.right, sr.right) - Math.max(r.left, sr.left), h = Math.min(r.bottom, sr.bottom) - Math.max(r.top, sr.top);
        if (w <= 0 || h <= 0) return;
        var a = w * h; if (a >= A * 0.85) return;
        tops.push({ e: e, a: a });
        if (a > best) { best = a; bestEl = e; }
      });

      var summe = 0;
      tops.forEach(function (t) { if (!tops.some(function (u) { return u !== t && u.e.contains(t.e); })) summe += t.a; });
      var anteil = A ? Math.min(1, Math.max(best, summe) / A) : 0;
      if (anteil >= 0.03) mitGrafik++;
      if (anteilMin && anteil + 0.0005 < anteilMin && anteil >= 0.03) hw('V1', bestEl || sec, 'graphic area ' + Math.round(anteil * 100) + ' % of the section', 'guide value ' + Math.round(anteilMin * 100) + ' % (measured, not a target)', 'only check: are labels ≥ 12 px and the parts readable? A small graphic is right when its content is small; decorative icons do not count');
    });
    var abMin = cfg(C.grafik, 'abschnitte_mit_grafik_min_anteil') || 0;
    if (inhaltSek.length && abMin) {
      var q = mitGrafik / inhaltSek.length;
      if (q + 0.0005 < abMin) {
        var ohne = inhaltSek.filter(function (sec) { var sr = sec.getBoundingClientRect(); return !Array.prototype.some.call(sec.querySelectorAll('svg,img,canvas,video,' + GSEL), function (e) { var r = e.getBoundingClientRect(); return sichtbar(e) && (e.tagName !== 'svg' || (r.width > 64 && r.height > 64)) && r.width * r.height >= 0.03 * sr.width * sr.height; }); });
        hw('V1', null, Math.round(q * 100) + ' % of sections with a graphic (' + mitGrafik + '/' + inhaltSek.length + ')', 'without graphic: ' + (ohne.map(sekName).slice(0, 6).join(', ') || '–'), 'review: a graphic only where the statement shows something the product does or displays; argument, price, question, proof in words stay text', 'Info');
      }
    }
    TX.forEach(function (t) {
      if (!t.gr || t.fs >= beschrMin - 0.01 || t.el.closest('svg') && t.box.height < 4) return;
      var caps = t.s.textTransform === 'uppercase';
      if (caps && t.fs >= beschrMin - 2) return;
      if (C.grafik.beschriftung_ausnahme && t.fs >= 10.5 && (hatBox(t.el) || hatBox(t.el.parentElement)) && t.el.getBoundingClientRect().height < 32) return;
      v('V1', t.el, 'label ' + r1(t.fs) + 'px', '≥ ' + beschrMin + 'px', 'graphic label to ≥ ' + beschrMin + 'px (SVG: mind the viewBox scaling)', 'V1b|' + sig(t.el) + '|' + r1(t.fs));
    });

    function angeschnitten(t, a, q) {
      if (Math.max(q.top - t.box.top, t.box.bottom - q.bottom) > 1.5) return false;
      var er = t.el.getBoundingClientRect();
      if (t.box.left < er.left - 1.5 || t.box.right > er.right + 1.5) return false;
      for (var e = t.el; e && e !== a; e = e.parentElement) {
        if (/absolute|fixed/.test(cs(e).position)) return false;
        var p = e.parentElement; if (!p) return false;
        var ps = cs(p);
        if (/flex|grid/.test(ps.display) && !/column/.test(ps.flexDirection)) {
          var ks = kinder(p);
          if (ks.length >= 2 && ks.some(function (k) { var r = k.getBoundingClientRect(); return r.right > q.right + 1 || r.left < q.left - 1; })) return true;
        }
      }
      return false;
    }

    function dekoUeber(el) { for (var e = el; e && e !== document.body; e = e.parentElement) { var s = cs(e); if (/absolute|fixed/.test(s.position)) return s.pointerEvents === 'none'; } return false; }
    var de = document.documentElement;
    if (de.scrollWidth > innerWidth + 1) {
      var tat = [];
      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (e) {
        if (!sichtbar(e)) return; var r = e.getBoundingClientRect();
        if (r.right <= innerWidth + 1 && r.left >= -1) return;
        for (var a = e.parentElement; a && a !== document.body; a = a.parentElement) { var s = cs(a); if (s.overflowX !== 'visible') return; }
        var pr = e.parentElement.getBoundingClientRect(); if (pr.right > innerWidth + 1 && e.parentElement !== document.body) return;
        tat.push(e);
      });
      v('L1', tat[0] || null, 'page ' + de.scrollWidth + 'px wide', innerWidth + 'px', 'fix horizontal overflow' + (tat.length ? ': ' + tat.slice(0, 3).map(loc).join('; ') : ''));
    }
    Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (e) {
      var s = cs(e);
      if (s.display === 'inline' || s.overflowX !== 'visible' || e.closest('svg') || !e.clientWidth || !sichtbar(e)) return;
      if (/^(svg|IMG|CANVAS|VIDEO|INPUT|SELECT|TEXTAREA|BUTTON|TABLE|HTML|BODY)$/.test(e.tagName)) return;
      if (e.scrollWidth > e.clientWidth + 1 && hatBox(e) && SEKS.indexOf(e) < 0) {
        var ueber = Array.prototype.some.call(e.querySelectorAll('*'), function (k) { var ks = cs(k); if (ks.position === 'absolute' || ks.position === 'fixed') return false; var r = k.getBoundingClientRect(), er = e.getBoundingClientRect(); return r.right > er.right + 1 && r.width > 0 && sichtbar(k); });
        if (ueber) v('L1', e, 'content ' + e.scrollWidth + 'px in ' + e.clientWidth + 'px', 'fits in the box', 'set min-width:0 / overflow-wrap:anywhere / flex-wrap', 'L1o|' + sig(e));
      }
    });

    (function () {
      var SC = C.scroll || {}, flach = SC.flache_max || 120, tabSel = SC.tab_leiste || '.k-tabs';
      var ySel = null;
      function autorY() {
        if (ySel) return ySel; ySel = [];
        function lauf(rules) {
          for (var i = 0; i < rules.length; i++) {
            var r = rules[i];
            if (r.cssRules && r.media) { if (window.matchMedia(r.media.mediaText).matches) lauf(r.cssRules); continue; }
            if (r.cssRules && !r.selectorText) { try { lauf(r.cssRules); } catch (e) {} continue; }
            if (!r.style || !r.selectorText) continue;
            var oy = r.style.getPropertyValue('overflow-y'), o = r.style.getPropertyValue('overflow');
            var o2 = o ? o.trim().split(/\s+/) : [];
            if (/auto|scroll/.test(oy) || /auto|scroll/.test(o2[o2.length - 1] || '')) ySel.push(r.selectorText);
          }
        }
        Array.prototype.forEach.call(document.styleSheets, function (sh) { try { lauf(sh.cssRules); } catch (e) {} });
        return ySel;
      }
      function sollY(e) {
        if (/auto|scroll/.test(e.style.overflowY) || /auto|scroll/.test((e.style.overflow || '').split(/\s+/).pop())) return true;
        return autorY().some(function (sel) { try { return e.matches(sel); } catch (x) { return false; } });
      }
      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (e) {
        if (e.closest('svg') || /^(HTML|BODY|TEXTAREA|SELECT|IFRAME)$/.test(e.tagName)) return;
        var s = cs(e), ox = s.overflowX, oy = s.overflowY;
        if (e.matches(tabSel) && (ox !== 'visible' || oy !== 'visible') && sichtbar(e))
          v('L1', e, 'tab bar with overflow ' + ox + '/' + oy, 'overflow: visible – the bar never scrolls itself', 'put the bar in <div class="k-tabs-scroll"> (the wrapper scrolls horizontally, room for progress line and ring); remove overflow from the bar', 'L1k|' + sig(e));
        if (!/auto|scroll/.test(ox + oy) || !e.clientHeight || !sichtbar(e)) return;
        var ueber = e.scrollHeight - e.clientHeight;
        if (ueber <= 1) return;
        if (/auto|scroll/.test(oy)) {
          if (e.clientHeight >= flach && sollY(e)) return;
          v('L1', e, 'box scrolls vertically by accident (' + e.scrollHeight + 'px content in ' + e.clientHeight + 'px, overflow ' + ox + '/' + oy + ')', 'no vertical scroll', 'set overflow-y: hidden explicitly and plan the overhang (line, ring, shadow) with padding + an equal negative margin; tab bars in .k-tabs-scroll', 'L1s|' + sig(e));
        } else if (/auto|scroll/.test(ox) && /hidden|clip/.test(oy)) {
          v('L1', e, 'horizontal scroller clips ' + ueber + 'px of content vertically', '0 (overhang has room)', 'padding-block for the overhang (e.g. progress line under the pill) + an equal negative margin', 'L1s|' + sig(e));
        }
      });
    })();
    TX.forEach(function (t) {
      var er = t.el.getBoundingClientRect();
      if (t.box.right > er.right + 1.5 && !t.inline && !/nowrap/.test(t.s.whiteSpace) && cs(t.el).overflowX === 'visible' && !t.gr) v('L1', t.el, 'text sticks out ' + r1(t.box.right - er.right) + 'px out of the box', '0', 'overflow-wrap:anywhere or widen the box/adjust flex-shrink', 'L1t|' + sig(t.el));
      if (t.s.textOverflow === 'ellipsis' || t.s.webkitLineClamp && t.s.webkitLineClamp !== 'none' || inSzene(t.el)) return;
      for (var a = t.el; a && a !== document.body; a = a.parentElement) {
        var s = cs(a);
        if (/hidden|clip/.test(s.overflowX + s.overflowY)) {
          if (/auto|scroll/.test(s.overflowX + s.overflowY)) break;
          var q = a.getBoundingClientRect();
          var cut = Math.max(q.left - t.box.left, t.box.right - q.right, q.top - t.box.top, t.box.bottom - q.bottom);
          if (cut > 1.5 && angeschnitten(t, a, q)) break;
          if (cut > 1.5 && (t.box.width * t.box.height) > 0) { v('L1', t.el, 'text clipped by ' + r1(cut) + 'px', '0', 'make the box taller/wider or shorten the text; never overflow:hidden over text', 'L1c|' + sig(t.el)); break; }
        }
        if (/auto|scroll/.test(s.overflowX + s.overflowY)) break;
      }
    });
    var linien = [];

    function ellipsisBox(el) { for (var e = el, k = 0; e && k < 4; e = e.parentElement, k++) { var st = cs(e); if (st.textOverflow === 'ellipsis' && st.overflowX !== 'visible') return e.getBoundingClientRect(); } return null; }
    TX.forEach(function (t, i) {
      if (t.s.visibility === 'hidden') return;
      var eb = ellipsisBox(t.el);
      t.rects.forEach(function (r) {
        if (eb) { var l = Math.max(r.left, eb.left), rr = Math.min(r.right, eb.right); if (rr - l < 1) return; r = { left: l, right: rr, top: r.top, bottom: r.bottom, width: rr - l, height: r.height }; }
        linien.push({ r: r, i: i });
      });
    });
    linien.sort(function (a, b) { return a.r.top - b.r.top; });

    function verdeckt(oben, unten) {
      for (var e = oben.parentElement; e && e !== document.body; e = e.parentElement) {
        if (e.contains(unten)) return false;
        var st = cs(e); if (!/absolute|fixed/.test(st.position)) continue;
        var m = st.backgroundColor.match(/[\d.]+/g); var al = !m ? 0 : (m.length > 3 ? +m[3] : 1);

        if (al > 0.9 && ((st.position === 'fixed' && (parseInt(st.zIndex, 10) || 0) > 0) || (e.compareDocumentPosition(unten) & Node.DOCUMENT_POSITION_PRECEDING))) return true;
      }
      return false;
    }
    var ueberl = new Set();
    for (var i = 0; i < linien.length; i++) {
      for (var j = i + 1; j < linien.length && linien[j].r.top < linien[i].r.bottom; j++) {
        var a = linien[i], b = linien[j]; if (a.i === b.i) continue;
        var ea = TX[a.i].el, eb = TX[b.i].el; if (ea.contains(eb) || eb.contains(ea)) continue;
        var ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        var fa = TX[a.i], fb = TX[b.i];
        var minH = Math.min(fa.fs, fb.fs) * 0.5;
        if (ox > 2 && oy > minH && !dekoUeber(ea) && !dekoUeber(eb) && !inSzene(ea) && !inSzene(eb) && !verdeckt(ea, eb) && !verdeckt(eb, ea)) {
          var key = a.i < b.i ? a.i + '-' + b.i : b.i + '-' + a.i; if (ueberl.has(key)) continue; ueberl.add(key);
          v('L1', ea, 'text overlaps ' + loc(eb), 'no overlap', 'fix position/spacing (check absolute positioning, negative margins)');
        }
      }
    }

    (function () {
      function ring(k) {
        var ks = cs(k);
        if (['Top', 'Right', 'Bottom', 'Left'].some(function (d) { return px(ks['border' + d + 'Width']) >= 1 && ks['border' + d + 'Style'] !== 'none' && farbe(ks['border' + d + 'Color'])[3] > 0.04; })) return true;
        return (ks.boxShadow || 'none') !== 'none' && listen(ks.boxShadow).some(function (sh) {
          var z = (sh.replace(/rgba?\([^)]*\)|#[0-9a-f]+|[a-z]+\(.*?\)/gi, '').match(/-?[\d.]+px/g) || []).map(parseFloat);
          var f = sh.match(/rgba?\([^)]*\)/); var al = f ? farbe(f[0])[3] : 1;
          return z.length >= 4 && z[0] === 0 && z[1] === 0 && z[2] === 0 && z[3] >= 0.5 && al > 0.04;
        });
      }
      function spuren(v0) { return v0 && v0 !== 'none' ? v0.split(/\s+/).map(parseFloat).filter(function (x) { return !isNaN(x); }) : []; }
      Array.prototype.forEach.call(document.body.getElementsByTagName('*'), function (g) {
        var s = cs(g); if (!/grid/.test(s.display) || g.closest('svg') || kat(g, 'beschriftung') || !sichtbar(g)) return;
        var G = g.getBoundingClientRect(); if (G.height < 40) return;
        var ks = kinder(g).filter(sichtbar); if (ks.length < 2) return;
        var R = ks.map(function (k) { return k.getBoundingClientRect(); });
        var mock = inGrafik(g) || inSzene(g);
        if (!mock) ks.forEach(function (k, i) {
          var r = R[i], o = Math.max(G.top - r.top, r.bottom - G.bottom);
          if (o > 2) v('L1', k, 'grid cell sticks out ' + r1(o) + 'px beyond the ' + (G.top - r.top > r.bottom - G.bottom ? 'top' : 'bottom') + ' grid edge', 'all cells inside the grid', 'assign rows explicitly (grid-row) instead of height/overhang; remove fixed heights and negative margins in grid cells', 'L1r|' + sig(k));
        });
        var rows = spuren(s.gridTemplateRows), cols = spuren(s.gridTemplateColumns);
        if (rows.length >= 2 && cols.length >= 2) {
          var y0 = G.top + px(s.borderTopWidth) + px(s.paddingTop), x0 = G.left + px(s.borderLeftWidth) + px(s.paddingLeft);
          var zelle = function (r) { return Math.min(r.bottom, y0 + rows[0]) - Math.max(r.top, y0) > 2 && Math.min(r.right, x0 + cols[0]) - Math.max(r.left, x0) > 2; };
          if (!R.some(zelle)) {
            var spaeter = ks.filter(function (k, i) { return Math.abs(R[i].left - x0) <= 2 && R[i].top >= y0 + rows[0] - 1; })[0];
            if (spaeter) v('L1', g, 'hole in the grid: row 1 / column 1 empty, ' + loc(spaeter).split(' ')[0] + ' starts only in a later row', 'no empty cell before the first row (sparse packing)', 'anchor the placed card with grid-row (e.g. grid-row: 1 / span 2) or grid-auto-flow: dense', 'L1h|' + sig(g));
          }
        }
        var gap = Math.max(px(s.rowGap), px(s.columnGap));
        if (gap > 0.4 && gap <= 2 && (farbe(s.backgroundColor)[3] > 0.04 || s.backgroundImage !== 'none')) {
          var n = ks.filter(ring).length;
          if (n >= 2) v('L1', g, 'Doppel-Haarlinie: ' + n + ' cells with their own ring/border in a seam grid (seam ' + r1(gap) + 'px on the grid surface)', 'one line per seam: either seam on the grid surface or a ring per cell', 'in a seam grid, cells without ring/border (--k-card-shadow: none) and with an opaque surface', 'L1d|' + sig(g));
        }
      });
    })();

    var stroke = {};
    document.querySelectorAll('svg').forEach(function (sv) {
      if (sv.parentElement && sv.parentElement.closest('svg')) return;
      var r = sv.getBoundingClientRect();
      if (r.width > 40 || r.height > 40 || r.width < 6 || !sichtbar(sv)) return;
      var p = sv.parentElement, cy = (r.top + r.bottom) / 2, best = null;
      function kandRect(n) {
        var rg = document.createRange(); rg.selectNodeContents(n);
        var rs = Array.prototype.filter.call(rg.getClientRects(), function (q) { return q.width > 1 && q.height > 1; });
        return rs;
      }
      var cands = [];
      Array.prototype.forEach.call(p.childNodes, function (n) {
        if (n === sv) return;
        if (n.nodeType === 3 && /\S/.test(n.nodeValue)) cands.push(n);
        else if (n.nodeType === 1 && n.tagName !== 'svg' && !n.querySelector('svg,input,select,textarea') && /\S/.test(n.textContent) && sichtbar(n)) cands.push(n);
      });
      cands.forEach(function (n) {
        var rs = n.nodeType === 3 ? kandRect(n) : (function () { var out = []; var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); var t; while ((t = w.nextNode())) if (/\S/.test(t.nodeValue)) { out = out.concat(kandRect(t)); if (out.length) break; } return out; })();
        rs.forEach(function (q) {
          var gap = q.left >= r.right ? q.left - r.right : (r.left >= q.right ? r.left - q.right : -1);
          var oy = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top);
          if (gap < 0 || gap > 24 || oy <= 0) return;
          if (!best || gap < best.gap) best = { gap: gap, q: q, n: n };
        });
      });
      if (best && cs(p).pointerEvents !== 'none') {
        var tc = (best.q.top + best.q.bottom) / 2, d = r1(cy - tc);
        if (Math.abs(d) > 1.5) v('I1', sv, 'Icon ' + (d > 0 ? d + 'px too low' : (-d) + 'px too high') + ' to the text line', '±1,5px', 'align-items:center on the row, or icon box = line height (margin-top: (line-height − icon)/2)', 'I1|' + sig(p) + '|' + d);
      }
      var shape = sv.querySelector('path,line,polyline,polygon,circle,rect,ellipse');
      if (!shape) return;
      var ss = getComputedStyle(shape);
      if (ss.stroke === 'none' || !px(ss.strokeWidth)) return;
      var vb = sv.viewBox && sv.viewBox.baseVal, sc = (vb && vb.width) ? r.width / vb.width : 1;
      if (ss.vectorEffect === 'non-scaling-stroke') sc = 1;
      var eff = Math.round(px(ss.strokeWidth) * sc * 4) / 4, gr = Math.round(r.width);
      (stroke[gr] = stroke[gr] || []).push({ sv: sv, eff: eff });
    });
    Object.keys(stroke).forEach(function (g) {
      var arr = stroke[g], z = {}; arr.forEach(function (x) { z[x.eff] = (z[x.eff] || 0) + 1; });
      var ws = Object.keys(z).sort(function (a, b) { return z[b] - z[a]; }); if (ws.length < 2) return;
      arr.forEach(function (x) { if (String(x.eff) !== ws[0]) v('I1', x.sv, g + 'px icon stroke ' + x.eff + 'px', ws[0] + 'px like ' + z[ws[0]] + ' others', 'set stroke-width so that all ' + g + 'px icons have ' + ws[0] + 'px stroke', 'I1s|' + g + '|' + x.eff); });
    });

    var KO = C.komposition || {};
    if (W >= 1024 && (KO.max_lauf_kopf != null || KO.max_lauf_kopf_links != null)) {
      var NICHTKOPF = SEL.nicht_kopf;
      var inhaltK = SEKS.filter(function (s) { return !rahmen(s) && !fuss(s) && !katBlock(s) && s.getBoundingClientRect().height > 120; });
      var textBox = function (el, mitGrafik) {
        var rg = document.createRange(), box = null, w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), t;
        while ((t = w.nextNode())) {
          if (!/\S/.test(t.nodeValue) || !sichtbar(t.parentElement) || (!mitGrafik && inGrafik(t.parentElement))) continue;
          rg.selectNodeContents(t);
          Array.prototype.forEach.call(rg.getClientRects(), function (q) {
            if (q.width < 1 || q.height < 1) return;
            box = box ? { left: Math.min(box.left, q.left), top: Math.min(box.top, q.top), right: Math.max(box.right, q.right), bottom: Math.max(box.bottom, q.bottom) } : { left: q.left, top: q.top, right: q.right, bottom: q.bottom };
          });
        }
        if (box) { box.width = box.right - box.left; box.height = box.bottom - box.top; }
        return box;
      };
      var kopfArt = function (s) {
        var sr = s.getBoundingClientRect(), A = sr.width * sr.height;
        var hs = Array.prototype.filter.call(s.querySelectorAll(ZZR.has(s) ? 'h1,h2,h3,h4' : 'h1,h2'), function (x) { return sichtbar(x); });

        var h = hs.find(function (x) { return !inGrafik(x); }) || hs.find(function (x) { return x.closest('.m-head,.k-head'); });
        if (!h) return { art: '0' };
        var hGr = inGrafik(h);
        var kopf = h.closest('.m-head,.k-head');
        if (!kopf || !s.contains(kopf)) {
          kopf = h;
          var p = h.parentElement;
          if (p && p !== s && s.contains(p) && !p.querySelector(NICHTKOPF) && p.getBoundingClientRect().height < Math.min(400, sr.height * 0.6)) kopf = p;
        }
        var hb = textBox(kopf, hGr); if (!hb) return { art: '0' };
        var ob = null, obA = 0, obEl = null;
        Array.prototype.forEach.call(s.getElementsByTagName('*'), function (e) {
          if (e === kopf || kopf.contains(e) || e.contains(kopf)) return;
          var r = e.getBoundingClientRect();
          var w = Math.min(r.right, sr.right) - Math.max(r.left, sr.left), hh = Math.min(r.bottom, sr.bottom) - Math.max(r.top, sr.top);
          if (w <= 0 || hh <= 0) return;
          var a = w * hh; if (a < A * 0.08 || a <= obA) return;
          var ox = Math.min(r.right, hb.right) - Math.max(r.left, hb.left), oy = Math.min(r.bottom, hb.bottom) - Math.max(r.top, hb.top);
          if (ox > 0 && oy > 0 && ox * oy > hb.width * hb.height * 0.2) return;
          if (!sichtbar(e)) return;
          obA = a; obEl = e; ob = r;
        });
        var mitte = Math.abs((hb.left + hb.right) / 2 - (sr.left + sr.right) / 2) < 24 && hb.width < sr.width * 0.8 && cs(h).textAlign === 'center';
        if (ob) {
          var vo = Math.min(hb.bottom, ob.bottom) - Math.max(hb.top, ob.top);
          if (vo > Math.min(hb.height, ob.height) * 0.5) {
            if (hb.right <= ob.left + 12) return { art: 'SL', ob: obEl };
            if (hb.left >= ob.right - 12) return { art: 'SR', ob: obEl };
          }
        }
        if (mitte) return { art: 'Z', ob: obEl };
        if (hb.left > (sr.left + sr.right) / 2) return { art: 'R', ob: obEl };
        var gegen = Array.prototype.some.call(s.getElementsByTagName('*'), function (e) {
          if (kopf.contains(e) || e.contains(kopf) || (obEl && (obEl.contains(e) || e.contains(obEl)))) return false;
          var r = e.getBoundingClientRect();
          return r.left >= hb.right + 24 && r.top < hb.bottom && r.bottom > hb.top && r.width >= 24 && r.height >= 20 && sichtbar(e) && /\S/.test(e.textContent + (e.getAttribute('aria-label') || ''));
        });

        var tb = textBox(h, hGr);
        if (tb && kopf !== h && Array.prototype.some.call(kopf.querySelectorAll('p,div,a,span'), function (e) { if (h.contains(e) || e.contains(h)) return false; var q = e.getBoundingClientRect(); return q.width > 40 && q.left >= tb.right + 16 && q.top < tb.bottom && q.bottom > tb.top && /\S/.test(e.textContent); })) return { art: 'KS', ob: obEl };
        return { art: gegen ? 'KG' : 'OL', ob: obEl };
      };

      var objektVon = function (e) {
        if (!e) return 'text';
        if (e.matches('form') || e.querySelector('form')) return 'formular';
        if (e.matches('table') || e.querySelector('table')) return 'tabelle';
        if (e.querySelector('details,[data-k-accordion],.k-accordion')) return 'akkordeon';
        if (e.querySelector('[role=tablist]')) return 'tabs';
        if (e.querySelector('blockquote,.k-quote')) return 'zitat';
        if (e.matches('.k-window,[data-grafik]') || e.querySelector('.k-window,[data-grafik]')) return e.querySelectorAll('.k-card,li').length >= 3 ? 'karten-grafik' : 'fenster';
        if (e.querySelector('img,picture,video')) return 'medien';
        if (e.querySelectorAll('.k-card').length >= 2) return 'karten';
        if (e.querySelector('ul,ol')) return 'liste';
        return 'text';
      };

      var geruestVon = function (e) {
        if (!e) return 'stapel';
        for (var tiefe = 0; tiefe < 6; tiefe++) {
          var kk = Array.prototype.filter.call(e.children, function (c) { return sichtbar(c); });
          if (kk.length !== 1) break;
          var r0 = e.getBoundingClientRect(), r1x = kk[0].getBoundingClientRect();
          if (r1x.width * r1x.height < r0.width * r0.height * 0.7) break;
          e = kk[0];
        }
        if (e.matches('table') || e.querySelector('table')) return 'tabelle';
        var st = cs(e);
        if (/(auto|scroll)/.test(st.overflowX) && e.scrollWidth > e.clientWidth + 8) return 'scroller';
        if (e.matches(SEL.buehne) || (e.querySelector(SEL.buehne) && !/grid|flex/.test(st.display))) return 'buehne';
        var kids = Array.prototype.filter.call(e.children, function (c) { return sichtbar(c) && c.getBoundingClientRect().height > 24; });
        if (kids.length >= 2) {
          var t0 = kids[0].getBoundingClientRect().top, reihe = kids.filter(function (c) { return Math.abs(c.getBoundingClientRect().top - t0) < 6; }).length;
          if (reihe >= 2) {
            var hs2 = kids.map(function (c) { return Math.round(c.getBoundingClientRect().height); });
            return Math.max.apply(null, hs2) > Math.min.apply(null, hs2) * 1.6 ? 'bento' : 'raster';
          }
        }
        return 'stapel';
      };
      var arten = inhaltK.map(function (s) { var k = kopfArt(s); k.s = s; return k; });
      var folge = arten.map(function (k) { return k.art; }).join(' ');
      info.komposition = folge;
      var nK = arten.length, maxLauf = cfg(KO, 'max_lauf_kopf') || cfg(KO, 'max_lauf_kopf_links');

      arten.forEach(function (k) { k.g = geruestVon(k.ob); k.o = objektVon(k.ob); k.sig = k.art + '/' + k.g + '/' + k.o; });
      info.komposition = arten.map(function (k) { return k.sig; }).join(' ');
      if (KO.gleiche_nachbarn === false) for (var ni = 1; ni < arten.length; ni++) {
        var a0 = arten[ni - 1], a1 = arten[ni];
        if (a1.art !== '0' && a1.sig === a0.sig) lp('KO1', a1.s, 'two identical sections in a row (' + a1.sig + '): ' + sekName(a0.s) + ' → ' + sekName(a1.s), 'neighbours differ in head, skeleton or object', 'show the second section in another form (REPERTOIRE.md §3: candidates for the content shape) or merge both into one section with a switch', null, [a0.s, a1.s]);
      }
      var lauf = [];
      var laufMelden = function () {
        if (maxLauf && lauf.length > maxLauf) lp('KO1', lauf[maxLauf].s, lauf.length + ' sections in a row with head position ' + lauf[0].art + ' (' + lauf.map(function (k) { return sekName(k.s); }).join(', ') + ')', '≤ ' + maxLauf + ' in a row', 'from section ' + (maxLauf + 1) + ' on, choose the head position by the object: text beside the image when it explains it point by point (split/rail), centred over a symmetric object, head row with counterweight', null, lauf.map(function (k) { return k.s; }));
        lauf = [];
      };

      var flaecheK = function (s) { try { return lum(hintergrund(s).kand[0] || [255, 255, 255, 1]) < 0.05 ? 'dunkel' : 'hell'; } catch (e) { return s.matches('.k-on-dark,[data-bg="dark"]') ? 'dunkel' : 'hell'; } };
      arten.forEach(function (k, i) { k.lk = (i === 0 && inhaltK[0] === SEKS.filter(function (s) { return !rahmen(s) && !fuss(s); })[0]) ? 'hero' : k.art + '/' + flaecheK(k.s); });
      arten.forEach(function (k) { if (k.art !== '0' && k.lk !== 'hero' && lauf.length && lauf[0].lk === k.lk) lauf.push(k); else { laufMelden(); if (k.art !== '0' && k.lk !== 'hero') lauf.push(k); } });
      laufMelden();
      var olMax = cfg(KO, 'kopf_links_anteil_max'), nOL = arten.filter(function (k) { return k.art === 'OL'; }).length;
      if (olMax && nK >= 6 && nOL / nK > olMax + 0.0005) v('KO1', null, Math.round(nOL / nK * 100) + ' % of sections with the head left above the object (' + nOL + '/' + nK + ')', '≤ ' + Math.round(olMax * 100) + ' % (measured reference)', 'reshape sections into signature patterns (split/rail, bento, centred stage, carousel with head row) instead of stacking head + object');
      var jeN = cfg(KO, 'neben_je_abschnitte');
      var neben = arten.filter(function (k) { return k.art === 'SL' || k.art === 'SR'; });
      if (jeN && nK >= jeN && neben.length < Math.floor(nK / jeN)) v('KO1', null, neben.length + ' section' + (neben.length === 1 ? '' : 'e') + ' with text beside the image at ' + nK + ' sections', '≥ ' + Math.floor(nK / jeN) + ' (1 je ' + jeN + ', measured reference)', 'add a split with the head in the text column (T29 list tabs + preview, T7, T13 variant liste, T9; calculator/map as split 440 | 900), mirrored from the second (data-mirror)');
      if (KO.spiegeln) {
        var splits = arten.slice(1).filter(function (k) { return k.art === 'SL' || k.art === 'SR'; });
        for (var si = 1; si < splits.length; si++) if (splits[si].art === splits[si - 1].art) v('KO1', splits[si].s, 'split with text ' + (splits[si].art === 'SL' ? 'left' : 'right') + ' like the previous split ' + sekName(splits[si - 1].s), 'alternately mirrored (measured reference, komposition.spiegeln)', 'set data-mirror on the split (image ' + (splits[si].art === 'SL' ? 'left' : 'right') + ', text ' + (splits[si].art === 'SL' ? 'right' : 'left') + ')');
      }
      var sigAb = cfg(KO, 'signatur_ab_abschnitten'), sigIds = KO.signatur_ids || [];
      if (sigAb && nK >= sigAb && sigIds.length && !QUELLE) {
        var da = {};
        Array.prototype.forEach.call(document.querySelectorAll('[data-muster]'), function (e) { var id = (e.getAttribute('data-muster') || '').toLowerCase(); if (sigIds.indexOf(id) >= 0 && sichtbar(e)) da[id] = 1; });
        var hat = Object.keys(da), soll = Math.max(cfg(KO, 'signatur_min') || 3, Math.floor(nK * (cfg(KO, 'signatur_min_anteil') || 0)));

        var teilSel = KO.signatur_teile || '.k-window,.k-stage,.k-tabs--rail,.k-flow', abg = 0;
        arten.forEach(function (k) { var s = k.s, me = s.closest('[data-muster]') || s.querySelector('[data-muster]'), id = me ? (me.getAttribute('data-muster') || '').toLowerCase() : ''; if (sigIds.indexOf(id) >= 0) return; if (s.querySelector(teilSel)) abg++; });
        info.signatur = { muster: hat.length, abgeleitet: abg, soll: soll, abschnitte: nK, ids: hat };
        if (KO.signatur_als_befund && hat.length + abg < soll) v('KO1', null, hat.length + ' different signature patterns at ' + nK + ' sections (' + (hat.join(', ') || 'none') + ')', '≥ ' + soll + ' (max(' + (cfg(KO, 'signatur_min') || 3) + ', ' + Math.round((cfg(KO, 'signatur_min_anteil') || 0) * 100) + ' %); measured 43–75 %)', 'reshape content into signature patterns where the form fits: unequally important features → T8 bento, tasks with a view → T29, channels → T28/T9, stories with a figure → T22, tool × fields of use → T7 (COMPOSITION.md §14)');
      }
    }

    endzustand();
    var TXE = textElemente();
    var DI = C.dichte || {}, SP = C.split || {}, LR = C.leerraum || {}, GS = C.grafik_sinn || {}, TB = C.tabs || {}, SLB = C.selbstlauf || {}, FA = C.farbe || {};
    var GQ = 'svg,img,canvas,video,picture,' + GSEL;
    var inhaltS = SEKS.filter(function (s) { return !rahmen(s) && !fuss(s) && !katBlock(s) && s.getBoundingClientRect().height > 120; });
    function woerter(s) { return (s || '').split(/\s+/).filter(function (w) { return /[A-Za-z0-9À-ɏ]/.test(w); }).length; }
    function musterVon(s) { return musterId(s); }
    function vereinige(boxen) { var b = null; boxen.forEach(function (q) { b = b ? { left: Math.min(b.left, q.left), top: Math.min(b.top, q.top), right: Math.max(b.right, q.right), bottom: Math.max(b.bottom, q.bottom) } : { left: q.left, top: q.top, right: q.right, bottom: q.bottom }; }); if (b) { b.width = b.right - b.left; b.height = b.bottom - b.top; } return b; }
    function klebt(e, bis) { for (; e && e !== bis && e.nodeType === 1; e = e.parentElement) if (cs(e).position === 'sticky') return true; return false; }
    function direktText(e) { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true; return false; }

    function struktur(e, d) {
      if (d > 9) return '…';
      var c = Array.prototype.filter.call(e.classList || [], function (x) { return !/^(is-|js-|has-)/.test(x); }).sort().join('.');
      var ks = Array.prototype.filter.call(e.children, function (k) { return !/^(SCRIPT|STYLE|TEMPLATE)$/.test(k.tagName); });
      if (e.tagName === 'svg') { var q = e.getBoundingClientRect(); if (q.width <= 48 && q.height <= 48) return 'svg~'; }
      var extra = e.tagName === 'path' ? '#' + Math.round((e.getAttribute('d') || '').length / 24) : '';
      var teile = []; ks.forEach(function (k) { var t = struktur(k, d + 1); if (teile[teile.length - 1] !== t && teile[teile.length - 1] !== t + '*') teile.push(t); else teile[teile.length - 1] = t + '*'; });
      return e.tagName.toLowerCase() + (c ? '.' + c : '') + extra + (teile.length ? '(' + teile.join(',') + ')' : '');
    }
    function wortMenge(t) { var m = {}; (t || '').toLowerCase().split(/[^a-z0-9À-ɏ%]+/).forEach(function (w) { if (w.length >= 2) m[w] = 1; }); return m; }
    function jaccard(a, b) { var ka = Object.keys(a), kb = Object.keys(b), s = 0; ka.forEach(function (k) { if (b[k]) s++; }); var u = ka.length + kb.length - s; return u ? s / u : 1; }

    function grafikenIn(sec) {
      var sr = sec.getBoundingClientRect(), A = sr.width * sr.height;
      var kand = Array.prototype.filter.call(sec.querySelectorAll(GQ), function (e) {
        if (e.tagName !== 'svg' && e.closest('svg')) return false;
        var p = cs(e).position; if (p === 'absolute' || p === 'fixed') return false;
        var r = e.getBoundingClientRect(), a = r.width * r.height;
        return a >= A * 0.06 && a <= A * 0.85 && sichtbar(e);
      });
      return kand.filter(function (e) { return !kand.some(function (o) { return o !== e && o.contains(e); }); });
    }

    var wMax = cfg(DI, 'woerter_abschnitt_max'), wAus = DI.woerter_ausnahme_muster || [];
    var kzAb = cfg(DI, 'kennzahl_ab_px') || 30, kzMax = cfg(DI, 'kennzahlen_abschnitt_max'), kzStapel = cfg(DI, 'kennzahlen_gestapelt_max');
    inhaltS.forEach(function (sec) {
      var ts = TXE.filter(function (t) { return !t.gr && sec.contains(t.el); });
      var n = ts.reduce(function (a, t) { return a + woerter(t.txt); }, 0);

      var wMaxE = wMax;
      if (wMax) {
        var samml = Array.prototype.some.call(sec.querySelectorAll('ul,ol,tbody,div'), function (b) {
          var g = {}; return Array.prototype.some.call(b.children, function (c) { if (!sichtbar(c)) return false; var k = c.tagName + '.' + (c.classList[0] || ''); g[k] = (g[k] || 0) + 1; return g[k] >= 5; });
        });
        var sh = sec.getBoundingClientRect().height;
        if (samml && sh > 1000) wMaxE = Math.round(wMax * sh / 1000);
      }
      if (wMax && n > wMaxE && wAus.indexOf(musterVon(sec)) < 0) {

        lp('D1', sec, n + ' words in the section (without graphic text)', '≤ ' + wMaxE + (wMaxE > wMax ? ' (' + wMax + ' per 1000 px height, collection)' : '') + ' (a marketing section is skimmed)', 'change the form: prose block in --measure-prose, accordion, data-mehr or two sections; never cut content from the brief');
      }
      if (!kzMax && !kzStapel) return;
      var kz = ts.filter(function (t) { return t.fs >= kzAb - 0.5 && !/^h[12]$/.test(t.tag) && (/\d/.test(t.txt) || /mono/.test(t.ff) || t.el.closest('[data-zahl]')); }).map(function (t) { return { el: t.el, box: t.box }; });
      Array.prototype.forEach.call(sec.querySelectorAll('[data-zahl]'), function (z) { if (!inGrafik(z) && sichtbar(z) && !kz.some(function (k) { return z.contains(k.el) || k.el.contains(z); })) kz.push({ el: z, box: z.getBoundingClientRect() }); });

      var ergEl = sec.querySelector('[data-zahl="ergebnis"]');
      if (ergEl && sec.querySelector(DI.ergebnis_eingabe || 'input:not([type=hidden]),select,textarea,[role=slider],[role=spinbutton]')) kz = kz.filter(function (k) { return !(ergEl.contains(k.el) || k.el.contains(ergEl)); });
      if (kzMax && kz.length > kzMax) lp('D1', kz[kzMax].el, kz.length + ' big figures (≥ ' + kzAb + 'px) in the section', '≤ ' + kzMax + ' (several big numbers compete for the eye)', 'keep big only the figures that are the statement of their block; show the rest at text size (k-statstrip with k-title instead of k-sub1, value list k-kv, table k-compare) or as a chart – never drop proven numbers');
      if (kzStapel && W >= 1024) {
        kz.sort(function (a, b) { return a.box.left - b.box.left; });
        var gruppen = [];
        kz.forEach(function (k) { var g = gruppen[gruppen.length - 1]; if (g && Math.abs(k.box.left - g[0].box.left) <= 6) g.push(k); else gruppen.push([k]); });
        gruppen.forEach(function (g) {
          g.sort(function (a, b) { return a.box.top - b.box.top; });
          var stapel = g.filter(function (k, i) { return i === 0 || k.box.top >= g[i - 1].box.bottom - 2; });
          if (stapel.length > kzStapel) lp('D1', stapel[kzStapel].el, stapel.length + ' big figures stacked in one column', '≤ ' + kzStapel + ' stacked', 'figures side by side (stat row), as a table or chart instead of a column of giant numbers');
        });
      }
    });

    var splitInfo = [];
    if (W >= (cfg(SP, 'nur_ab_breite') || 1024) && (SP.textspalte_max || DI.spalte_woerter_max || LR.unter_grafik_max)) inhaltS.forEach(function (sec) {
      var sr = sec.getBoundingClientRect();
      var outer = grafikenIn(sec); if (!outer.length) return;
      var flaecheVon = function (e) { var q = e.getBoundingClientRect(); return q.width * q.height; };
      var G = outer.reduce(function (a, b) { return flaecheVon(b) > flaecheVon(a) ? b : a; });
      var g = G.getBoundingClientRect();
      if (g.width < sr.width * 0.3) return;

      var gRaster = null;
      for (var ge = G.parentElement; ge && ge !== sec; ge = ge.parentElement) { if (/grid/.test(cs(ge).display) && ge.children.length >= 3 && !ge.classList.contains('m-split')) { gRaster = ge; break; } }
      var frei = TXE.filter(function (t) {
        if (t.gr || !sec.contains(t.el) || G.contains(t.el)) return false;
        if (gRaster && gRaster.contains(t.el)) return false;
        for (var e = t.el; e && e !== sec; e = e.parentElement) {
          if (e.contains(G)) break;
          if (e.closest('[role=tab],[role=tablist],button,a')) continue;
          if (hatBox(e) && e.getBoundingClientRect().height > 40) return false;
        }
        return true;
      });
      var ueber = function (t) { return t.box.top < g.bottom && t.box.bottom > g.top; };
      var links = frei.filter(function (t) { return t.box.right <= g.left + 4; }), rechts = frei.filter(function (t) { return t.box.left >= g.right - 4; });
      var seite = links.filter(ueber).length >= rechts.filter(ueber).length ? 'L' : 'R';
      var col = seite === 'L' ? links : rechts, seeds = col.filter(ueber);
      if (seeds.length < 2) return;
      var x0 = Math.min.apply(null, seeds.map(function (t) { return t.box.left; })), x1 = Math.max.apply(null, seeds.map(function (t) { return t.box.right; }));

      var karteSplit = null;
      for (var ke = seeds[0].el.parentElement; ke && ke !== sec; ke = ke.parentElement) if (ke.contains(G)) { if (ke !== sec && hatBox(ke) && seeds.every(function (t) { return ke.contains(t.el); })) karteSplit = ke; break; }
      col = col.filter(function (t) { return t.box.right > x0 - 4 && t.box.left < x1 + 4 && t.box.top >= g.top - 320 && (!karteSplit || karteSplit.contains(t.el)); });
      var cb = vereinige(col.map(function (t) { return t.box; }));
      var gap = seite === 'L' ? g.left - cb.right : cb.left - g.right;
      var art = seite === 'L' ? 'text left | graphic right' : 'graphic left | text right';
      splitInfo.push(sekName(sec) + ' ' + art + ' Text ' + Math.round(cb.width) + '×' + Math.round(cb.height) + ' gap ' + Math.round(gap) + ' graphic ' + Math.round(g.left) + '–' + Math.round(g.right) + '×' + Math.round(g.height));
      var tMax = cfg(SP, 'textspalte_max'), lMin = cfg(SP, 'luecke_min'), bq = cfg(SP, 'grafik_zu_text_breite_min'), ktol = cfg(SP, 'kante_toleranz') || 8;
      if (tMax && cb.width > tMax + (cfg(SP, 'textspalte_toleranz') || 8)) v('S1', col[0].el, 'text column ' + Math.round(cb.width) + 'px breit (' + art + ')', '≤ ' + tMax + 'px (measured)', 'limit the text column to max-width ' + tMax + 'px; the graphic gets the rest up to the container edge (COMPOSITION.md §15)');
      if (lMin && gap < lMin - 1) v('S1', G, 'gap text→graphic ' + Math.round(gap) + 'px (' + art + ')', '≥ ' + lMin + 'px (measured)', 'enlarge the gap: narrower text column (≤ ' + tMax + ') and the graphic at the container edge – the rest becomes air');
      if (SP.container) {
        var gut = cfg(SP, 'gutter') || 40;
        var kanten = SP.container.map(function (c) { var ce = Math.min(c, W - 2 * gut); return seite === 'L' ? (W + ce) / 2 : (W - ce) / 2; });
        var fern = seite === 'L' ? g.right : g.left;
        var naechsteK = kanten.reduce(function (a, b) { return Math.abs(b - fern) < Math.abs(a - fern) ? b : a; });
        var nahK = (SP.container || []).map(function (c) { var ce = Math.min(c, W - 2 * gut); return seite === 'L' ? (W - ce) / 2 : (W + ce) / 2; });
        var blockR = col.filter(function (t) { return !t.inline; }).map(function (t) { return t.el.getBoundingClientRect(); });
        var nah = seite === 'L' ? Math.min.apply(null, blockR.map(function (q) { return q.left; }).concat([cb.left])) : Math.max.apply(null, blockR.map(function (q) { return q.right; }).concat([cb.right])), nk = nahK.reduce(function (a, b) { return Math.abs(b - nah) < Math.abs(a - nah) ? b : a; });
        var rand = cfg(SP, 'textkante_toleranz') || 48;
        if (Math.abs(nk - nah) > rand) v('S1', col[0].el, 'split uses ' + Math.round(Math.abs(fern - nah)) + ' von ' + Math.round(Math.abs(naechsteK - nk)) + 'px of the content width: text column ends ' + Math.round(Math.abs(nk - nah)) + 'px before the edge (' + art + ')', 'Text ≤ ' + rand + 'px at its own container edge, graphic at the other (measured)', 'split at full content width: grid-template-columns ' + (seite === 'L' ? 'minmax(0,' + (tMax ? tMax + 'px' : '<split.textspalte_max>') + ') 1fr' : '1fr minmax(0,' + (tMax ? tMax + 'px' : '<split.textspalte_max>') + ')') + ' with gap ≥ ' + (lMin || 48) + '; text at the outer edge, air belongs in the gap');

        var randSel = cfg(SP, 'randlos_selektor') || '.m-t1__art, [data-randlos]';
        var vw = document.documentElement.clientWidth || W, randlos = G.closest(randSel) && (seite === 'L' ? Math.min(Math.abs(W - fern), Math.abs(vw - fern)) : Math.abs(fern)) <= ktol;
        if (!randlos && Math.abs(naechsteK - fern) > ktol) v('S1', G, 'graphic ends at ' + Math.round(fern) + 'px, ' + Math.round(Math.abs(naechsteK - fern)) + 'px ' + (Math.abs(fern - W / 2) < Math.abs(naechsteK - W / 2) ? 'before' : 'behind') + ' the container edge ' + Math.round(naechsteK) + ' (' + art + ')', '± ' + ktol + 'px at the container edge (measured)', 'extend the graphic column to the container edge (no max-width/margin on stage or window; the split uses 100 % of the content width)');
      }
      if (bq && g.width < bq * cb.width - 1) v('S1', G, 'graphic ' + Math.round(g.width) + 'px = ' + r1(g.width / cb.width) + '× text column ' + Math.round(cb.width) + 'px', '≥ ' + bq + '× (measured)', 'wider graphic, narrower text column – the wide side always carries the graphic');
      var fq = cfg(DI, 'grafik_zu_text_flaeche_min');
      if (fq && g.width * g.height < fq * cb.width * cb.height) v('D1', G, 'graphic ' + Math.round(g.width) + '×' + Math.round(g.height) + ' smaller than the text column beside it ' + Math.round(cb.width) + '×' + Math.round(cb.height), 'graphic area ≥ ' + fq + '× text area (measured)', 'taller graphic or another form (stack text above the graphic, accordion) – never cut content');
      var swMax = cfg(DI, 'spalte_woerter_max'), sbMax = cfg(DI, 'spalte_bloecke_max');
      var nw = col.reduce(function (a, t) { return a + woerter(t.txt); }, 0), tabs = [], bl = 0;
      col.forEach(function (t) { var tb = t.el.closest('[role=tab]'); if (tb) { if (tabs.indexOf(tb) < 0) tabs.push(tb); return; } if (t.el.closest('button,a,[role=button]') || t.inline) return; bl++; });
      bl += Math.min(tabs.length, 5);
      if (swMax && nw > swMax) lp('D1', col[0].el, 'text column beside the graphic ' + nw + ' words', '≤ ' + swMax + ' (measured)', 'the text should end before the graphic (else an empty hole, D2): change the form – stack text above the graphic or points as an accordion; never cut content');
      if (sbMax && bl > sbMax) lp('D1', col[Math.min(col.length - 1, sbMax)].el, 'text column beside the graphic ' + bl + ' text blocks (heads, paragraphs, points, tabs)', '≤ ' + sbMax + ' (measured)', 'change the form: points as an accordion or as their own grid under the split; never a long column of heads and numbers');
      var uMax = cfg(LR, 'unter_grafik_max');
      if (uMax != null) {
        var gb = outer.filter(function (e) { var q = e.getBoundingClientRect(); return q.right > g.left + 4 && q.left < g.right - 4; }).reduce(function (a, e) { return Math.max(a, e.getBoundingClientRect().bottom); }, g.bottom);
        if (cb.bottom - gb > uMax && !klebt(G, sec)) v('D2', G, 'under the graphic ' + Math.round(cb.bottom - gb) + 'px empty, text column continues (' + art + ')', '≤ ' + uMax + 'px (measured)', 'run the graphic to the end of the text column (taller stage, scene content from the brief) or put the text in another form (stacked, accordion); else fade the graphic out (mask) – no empty space under the image');
      }
    });

    var bandMax = cfg(LR, 'band_max'), rMax = cfg(LR, 'rahmen_unten_max');
    if (W >= 1024 && (bandMax || rMax)) inhaltS.forEach(function (sec) {
      var sr = sec.getBoundingClientRect();
      if (bandMax) {
        var iv = [];
        Array.prototype.forEach.call(sec.getElementsByTagName('*'), function (e) {
          if (e.tagName !== 'svg' && e.closest('svg')) return;
          if (!(direktText(e) || /^(svg|IMG|CANVAS|VIDEO|INPUT|SELECT|TEXTAREA|BUTTON|PICTURE|IFRAME)$/.test(e.tagName) || hatBox(e))) return;
          var r = e.getBoundingClientRect();
          if (r.height >= sr.height * 0.9 && r.width >= sr.width * 0.9) return;
          if (!sichtbar(e)) return;
          var t = Math.max(r.top, sr.top), b = Math.min(r.bottom, sr.bottom); if (b - t >= 1) iv.push([t, b]);
        });
        iv.sort(function (a, b) { return a[0] - b[0]; });
        var bis = null, maxL = 0, wo = 0;
        iv.forEach(function (x) { if (bis != null && x[0] - bis > maxL) { maxL = x[0] - bis; wo = bis; } bis = bis == null ? x[1] : Math.max(bis, x[1]); });
        if (maxL > bandMax) v('D2', sec, 'empty band ' + Math.round(maxL) + 'px in the section (from ' + Math.round(wo - sr.top) + 'px below the top edge)', '≤ ' + bandMax + 'px inside (measured)', 'close the gap: move content up, remove min-height/fixed heights, let the graphic fill – air belongs in the section edges, not the middle');
      }
      if (rMax) Array.prototype.forEach.call(sec.querySelectorAll(SEL.rahmen), function (f) {
        if (!hatBox(f) || !sichtbar(f)) return;
        var fr = f.getBoundingClientRect(); if (fr.height < 160) return;
        for (var a = f; a && a !== sec.parentElement; a = a.parentElement) { var sa = cs(a); if ((sa.maskImage && sa.maskImage !== 'none') || (sa.webkitMaskImage && sa.webkitMaskImage !== 'none')) return; }
        if (Array.prototype.some.call(f.querySelectorAll('*'), function (e) { var se = cs(e); return (se.maskImage && se.maskImage !== 'none') || (se.webkitMaskImage && se.webkitMaskImage !== 'none') || ((se.position === 'absolute') && /gradient/.test(se.backgroundImage) && e.getBoundingClientRect().bottom >= fr.bottom - 2); })) return;
        var top = Infinity, bot = -Infinity;
        Array.prototype.forEach.call(f.getElementsByTagName('*'), function (e) {
          if (e.tagName !== 'svg' && e.closest('svg')) return;
          if (e.closest('.k-blobs,[class*="blob"]')) return;
          if (!(direktText(e) || /^(svg|IMG|CANVAS|VIDEO|INPUT|SELECT|TEXTAREA|BUTTON|PICTURE)$/.test(e.tagName) || hatBox(e))) return;
          if (!sichtbar(e)) return;
          var r = e.getBoundingClientRect(); if (r.bottom <= fr.top || r.top >= fr.bottom) return;
          top = Math.min(top, r.top); bot = Math.max(bot, Math.min(r.bottom, fr.bottom));
        });

        if (f.matches(FP_FENSTER)) fpDeckend(f, fpR(f)).forEach(function (c) { top = Math.min(top, c.t); bot = Math.max(bot, Math.min(c.b, fr.bottom)); });
        if (bot < 0) return;
        var fs = cs(f), unten = fr.bottom - px(fs.borderBottomWidth) - bot, oben = top - fr.top - px(fs.borderTopWidth);
        if (unten > rMax && unten > oben + 24) v('D2', f, 'graphic frame bottom ' + Math.round(unten) + 'px empty (top ' + Math.round(oben) + 'px)', '≤ ' + rMax + 'px or a fade (measured)', 'fill the frame to the bottom (more rows, table runs to the edge) or fade out at the bottom (--mask-fade / .k-fade); never fix the frame height');
      });
    });

    if (GS.gleiche_zellen_min) {
      var zMin = GS.gleiche_zellen_min, minEl = GS.zelle_grafik_min_elemente || 4, gemeldet = [];
      serien.forEach(function (sr) {
        if (sr.items.length < zMin || inhaltS.indexOf(sr.sec) < 0 || inGrafik(sr.p) || gemeldet.indexOf(sr.p) >= 0) return;
        var tops = sr.items.map(function (k) { return Math.round(k.getBoundingClientRect().top); });
        if (!tops.some(function (t, i) { return tops.indexOf(t) !== i; })) return;
        var sigs = sr.items.map(function (k) {
          if (!sichtbar(k)) return null;
          var gr = Array.prototype.find.call(k.querySelectorAll(GQ), function (e) { if (e.tagName !== 'svg' && e.closest('svg')) return false; var q = e.getBoundingClientRect(); return q.width >= 64 && q.height >= 48 && e.getElementsByTagName('*').length >= minEl && sichtbar(e); });
          if (!gr) return null;
          var t0 = TXE.find(function (t) { return gr.contains(t.el); }), sg = cs(gr);
          return struktur(gr, 0) + '|' + sg.backgroundColor + '|' + (t0 ? t0.ff + ' ' + t0.s.color : '');
        });
        var z = {}; sigs.forEach(function (s) { if (s) z[s] = (z[s] || 0) + 1; });
        var top = Object.keys(z).sort(function (a, b) { return z[b] - z[a]; })[0];
        if (top && z[top] >= zMin && z[top] * 2 >= sr.items.length) {
          gemeldet.push(sr.p);
          v('V2', sr.items[sigs.indexOf(top)], z[top] + ' von ' + sr.items.length + ' cells with identically built graphics', 'each cell its own kind of graphic', 'show each cell its own statement: list with avatars, toggle list, tick matrix, ring/gauge, chart – with real content from the brief (GRAPHICS.md §16)');
        }
      });
    }
    if (GS.skelett_fokus_min) inhaltS.forEach(function (sec) {
      var gs = grafikenIn(sec); if (!gs.length) return;
      var F = gs.reduce(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return rb.width * rb.height > ra.width * ra.height ? b : a; });
      var skel = 0, txt = 0;
      Array.prototype.forEach.call(F.getElementsByTagName('*'), function (e) {
        if (e.closest('svg') || e.children.length || direktText(e)) return;
        var r = e.getBoundingClientRect(); if (r.height < 3 || r.height > 16 || r.width < 16) return;
        var s = cs(e); if (!(farbe(s.backgroundColor)[3] > 0.04 || /skel/.test(e.className))) return;
        if (!sichtbar(e)) return;
        skel++;
      });
      TXE.forEach(function (t) { if (F.contains(t.el) && woerter(t.txt)) txt++; });
      if (skel >= GS.skelett_fokus_min && skel > txt) v('V2', F, 'focus graphic of ' + skel + ' placeholder bars and only ' + txt + ' real texts', 'skeleton bars only in background layers; real content in focus (more text than bars)', 'fill the focus window with realistic rows from the brief (names, amounts, times, status); bars only in the offset background window');
    });

    if (GS.buehne_fuellung_min || GS.skelett_grafik_anteil) (function () {
      var bsel = GS.buehne_selektor || '[data-grafik],.k-stage', bmin = GS.buehne_min_px || [120, 80], kpx = GS.skelett_kasten_px || 24;
      var kand = Array.prototype.filter.call(document.querySelectorAll(bsel), function (g) {
        if (g.parentElement && g.parentElement.closest(bsel)) return false;
        if (g.closest('[data-katalog~="beschriftung"]') || (NUR && !imBereich(g))) return false;

        if (Array.prototype.some.call(g.querySelectorAll('h1,h2,h3,blockquote,form,input,a[href],button'), function (e) { return !e.closest('[aria-hidden="true"]') && sichtbar(e); })) return false;
        var q = g.getBoundingClientRect(); return q.width >= bmin[0] && q.height >= bmin[1] && sichtbar(g);
      });
      var dbg = [];
      kand.forEach(function (g) {
        var R = g.getBoundingClientRect(), A = R.width * R.height, box = null, ink = 0, skel = 0, txt = 0, motiv = false, mmin = GS.buehne_motiv_px || 64;
        function nimm(q) {
          var l = Math.max(q.left, R.left), t = Math.max(q.top, R.top), r = Math.min(q.right, R.right), b = Math.min(q.bottom, R.bottom);
          if (r - l < 1 || b - t < 1) return;
          box = box ? { l: Math.min(box.l, l), t: Math.min(box.t, t), r: Math.max(box.r, r), b: Math.max(box.b, b) } : { l: l, t: t, r: r, b: b };
        }
        var tw = document.createTreeWalker(g, NodeFilter.SHOW_TEXT), n, rg = document.createRange();
        while ((n = tw.nextNode())) {
          if (!/[A-Za-z0-9À-ɏ]/.test(n.nodeValue) || !sichtbar(n.parentElement)) continue;
          rg.selectNodeContents(n); var q = rg.getBoundingClientRect(); if (q.width < 1) continue;
          txt++; nimm(q);
        }
        Array.prototype.forEach.call(g.getElementsByTagName('*'), function (e) {
          if (e.closest('svg') && e.tagName !== 'svg') return;
          if (!sichtbar(e)) return;
          var q = e.getBoundingClientRect(), medien = /^(svg|IMG|CANVAS|VIDEO|PICTURE)$/.test(e.tagName) || (e.tagName === 'PRE' && textkunst(e));

          if (!medien) medien = ['::before', '::after'].some(function (ps) { var z = getComputedStyle(e, ps); return z.content !== 'none' && /gradient/.test(z.backgroundImage) && q.width >= 16 && q.height >= 16; });
          var boxig = !medien && hatBox(e), dt = direktText(e);
          if (!medien && !boxig && !dt) return;
          ink++;
          if (medien || (boxig && q.width * q.height < A * 0.9)) nimm(q);
          if (medien) { if (q.width >= mmin && q.height >= mmin) motiv = true; return; }
          var leer = !/[A-Za-z0-9À-ɏ]/.test(e.textContent) && !e.querySelector('svg,img,canvas,video,picture');
          var steuer = e.matches && e.matches('[role=switch],[aria-checked],[aria-pressed],input,button,select,.k-switch,.k-dot,.k-seg__opt');
          var istSkel = !steuer && (/(^|\s)k-skel/.test(e.className) ||
            (boxig && leer && !e.children.length && q.height >= 3 && q.height <= 16 && q.width >= 16) ||
            (boxig && leer && q.width > kpx && q.height > kpx && q.width * q.height < A * 0.9));

          if (istSkel && !/(^|\s)k-skel/.test(e.className) && e.parentElement) {
            var gs = Array.prototype.filter.call(e.parentElement.children, function (k) { return !/[A-Za-z0-9À-ɏ]/.test(k.textContent) && hatBox(k); });
            if (gs.length >= 3) {
              var bb = gs.map(function (k) { var z = k.getBoundingClientRect(); return [Math.round(z.bottom), z.height]; });
              var hs = bb.map(function (x) { return x[1]; });
              if (bb.every(function (x) { return Math.abs(x[0] - bb[0][0]) <= 2; }) && Math.max.apply(null, hs) - Math.min.apply(null, hs) > 4) istSkel = false;
            }
          }
          if (istSkel) skel++;
        });
        var fuell = box ? (box.r - box.l) * (box.b - box.t) / A : 0;
        if (window.__PRUEF_DEBUG) { dbg.push(loc(g) + ' f=' + fuell.toFixed(2) + ' skel=' + skel + '/' + ink + ' txt=' + txt); g.setAttribute('data-pruef-v2', 'f=' + fuell.toFixed(2) + ' skel=' + skel + '/' + ink + ' txt=' + txt + (motiv ? ' motiv' : '')); }
        var fmin = cfg(GS, 'buehne_fuellung_min'), san = GS.skelett_grafik_anteil, tmin = GS.skelett_grafik_texte_min || 4, wmax = GS.buehne_wenig_teile_max || 7;
        if (san && ink && skel / ink >= san && txt < tmin)
          lp('V2', g, 'skeleton graphic: ' + skel + ' von ' + ink + ' visible parts are bars/empty boxes, only ' + txt + ' real texts', '< ' + Math.round(san * 100) + ' % skeleton and ≥ ' + tmin + ' real texts (mini scene with names, values, states)', 'build a real mini scene from the brief (table rows, status chips, values) – even a "bad" state is shown as a real scene (GRAPHICS.md)');

        else if (fmin && fuell < fmin && ink <= wmax && !motiv)
          lp('V2', g, 'stage too empty: content fills ' + Math.round(fuell * 100) + ' % of the stage (' + Math.round(R.width) + '×' + Math.round(R.height) + '), only ' + ink + ' visible parts, no motif', '≥ ' + Math.round(fmin * 100) + ' % (guide value ≥ 40 %)', 'enlarge the scene or shrink the stage; no single chip/tag in a large empty area');
      });
      if (window.__PRUEF_DEBUG) info.v2_buehne = dbg;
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
