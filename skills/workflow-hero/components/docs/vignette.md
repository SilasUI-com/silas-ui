# Vignettes and glyphs 

Small product scenes for tiles, bento cells, dashboard cards and the dark band. Recipes and measured values: `rules/GRAPHICS.md`. Every vignette is `aria-hidden="true"` (the message is in the title/text next to it), sits in a container with `data-k-play data-grafik` (reveal, loops only while visible, counts as a graphic) and uses only tokens. Always write the content **new and neutral** for the page's topic – the examples below are placeholders.

**These vignettes are worked examples, not templates** (`rules/GRAPHICS.md` G.4): use a vignette only if its job fits exactly (same content type AND same message, e.g. a ranking for "who leads"). Otherwise compose the scene anew from the basic forms (frame + object + rows + accent + motion, table content type → scene type in G.3) and write it down as a scene comment before `[data-grafik]`. The same class sequence with different words is adapted, not composed.

Shared rules: one focus · 2–3 supporting layers · one soft edge (mask) · 35–55 % air · ≤ 8 readable words · truncatable text with `.k-trunc` · labels ≥ 12 px.

## Glyphs `.k-glyph`
Own filled set, 16 shapes in `components/glyphs/` (names and meaning ). Layers: `k-glyph__b` base shape (tone), `k-glyph__l` light detail, `k-glyph__d` dark accent, `k-glyph__w` white, `k-glyph__s` light line. Color via `data-tone="1"…"8"` (→ `--g-N`, `-light`, tone ink). Sizes: default 24, `--sm` 16, `--md` 32, `--lg` 40 (or `--k-glyph`). `--ghost` = resting (0.35), `--mono` = single-color ink.
When: in the focus of every vignette, on discs, in rows instead of an icon tile. Line icons (Lucide) only for controls.
Insert: copy the content of the SVG file into `<svg class="k-glyph" data-tone="2" viewBox="0 0 24 24" aria-hidden="true">…</svg>` (the CSS overrides the fallback colors in the file).
```html
<svg class="k-glyph k-glyph--md" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg>
```

## Tile `.k-vtile` and glow `.k-vglow`
Gray stage for a vignette (radius 8, ring). `--tile` = 67: 44 (670 × 440), `--end` = content stands at the bottom and runs out, `--white`, `--stretch`. `.k-vtile__card` = white card on the tile (dashboard vignette on a stage), `--flush` without inner padding. `.k-vglow` = soft color glow 384 / 20 % / 0.4 / blur 90 behind the focus (`--k-glow`, `--k-glow-y`, tone via `data-tone`) – **only where the measured reference has a glow in the same tile type** (measured: build/setup tile purple at the bottom, check line); role, history and status tiles are flat #F6F6F9. Mobile: the tile grows along (≥ 400), nothing gets clipped.

## 1 Ranking with leaders `.k-vig-rank`
When: "Who/what leads?" – 3 leaders + 3–5 more. Slots: value (mono), disc with glyph (leader `--lg`, `is-first`), name; list: disc `--sm`, name, value. Motion: reveal per entry (40 ms offset).
```html
<article class="k-card k-card--white">
 <div class="k-card__body"><h3 class="k-card__title">Orders per location</h3><p class="k-card__text">Which locations are busiest right now?</p></div>
 <div class="k-card__visual" data-k-play data-grafik>
<div class="k-vig k-vig-rank" aria-hidden="true">
 <div class="k-vig-rank__top" data-ungleich>
 <span class="k-vig-rank__lead" data-reveal><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">812</span><span class="k-vdisc"><svg class="k-glyph" data-tone="4" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3.5" y="7" width="17" height="13.5" rx="3.6"/></g><g class="k-glyph__l"><rect x="2.5" y="3.5" width="19" height="5.5" rx="2.75"/><rect x="10.4" y="9" width="3.2" height="6.4" rx="1.1"/></g><g class="k-glyph__d"><rect x="10.4" y="3.5" width="3.2" height="5.5"/></g></svg></span><span class="k-vt k-vt--ui k-trunc">South</span></span>
 <span class="k-vig-rank__lead is-first" data-reveal><span class="k-vt k-vt--ui k-vt--num">1,240</span><span class="k-vdisc k-vdisc--lg"><svg class="k-glyph" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg></span><span class="k-vt k-vt--ui k-trunc">North</span></span>
 <span class="k-vig-rank__lead" data-reveal><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">534</span><span class="k-vdisc"><svg class="k-glyph" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><circle cx="12" cy="12" r="9.5"/></g><g class="k-glyph__l"><path fill-rule="evenodd" d="M12 2.5c2.4 0 4.3 4.25 4.3 9.5s-1.93 9.5-4.3 9.5S7.7 17.25 7.7 12 9.6 2.5 12 2.5Zm0 1.9c-1.23 0-2.4 3.4-2.4 7.6s1.17 7.6 2.4 7.6 2.4-3.4 2.4-7.6-1.17-7.6-2.4-7.6Z"/><rect x="2.8" y="10.95" width="18.4" height="2.1" rx="1.05"/></g></svg></span><span class="k-vt k-vt--ui k-trunc">Harbor</span></span>
 </div>
 <ul class="k-vig-rank__list">
 <li class="k-vig-rank__row" data-reveal><span class="k-vdisc k-vdisc--sm"><svg class="k-glyph" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="4.5" width="18" height="16.5" rx="5"/></g><g class="k-glyph__l"><rect x="5.5" y="9.75" width="13" height="8.75" rx="2.75"/></g><g class="k-glyph__d"><rect x="7" y="2.5" width="2.6" height="5" rx="1.3"/><rect x="14.4" y="2.5" width="2.6" height="5" rx="1.3"/></g><g class="k-glyph__b"><circle cx="9.25" cy="13.25" r="1.5"/></g></svg></span><span class="k-vt k-vt--ui k-vt--reg k-trunc">West</span><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">310</span></li>
 <li class="k-vig-rank__row" data-reveal><span class="k-vdisc k-vdisc--sm"><svg class="k-glyph" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__l"><path d="M3 7.6A3.6 3.6 0 0 1 6.6 4h2.86c.96 0 1.88.4 2.55 1.1L13.4 6.5h4A3.6 3.6 0 0 1 21 10.1V17a3.6 3.6 0 0 1-3.6 3.6H6.6A3.6 3.6 0 0 1 3 17Z"/></g><g class="k-glyph__b"><rect x="3" y="9" width="18" height="12" rx="3.6"/></g><g class="k-glyph__l"><rect x="6" y="15.6" width="5" height="2.2" rx="1.1"/></g></svg></span><span class="k-vt k-vt--ui k-vt--reg k-trunc">Center</span><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">268</span></li>
 <li class="k-vig-rank__row" data-reveal><span class="k-vdisc k-vdisc--sm"><svg class="k-glyph" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="4.5" y="2.5" width="15" height="19" rx="4.5"/></g><g class="k-glyph__l"><rect x="7.75" y="7" width="8.5" height="2.2" rx="1.1"/><rect x="7.75" y="11" width="6" height="2.2" rx="1.1"/></g><g class="k-glyph__w"><circle cx="15.25" cy="16.25" r="2.25"/></g><g class="k-glyph__d"><circle cx="15.25" cy="16.25" r="1"/></g></svg></span><span class="k-vt k-vt--ui k-vt--reg k-trunc">East</span><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">221</span></li>
 <li class="k-vig-rank__row" data-reveal><span class="k-vdisc k-vdisc--sm"><svg class="k-glyph" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg></span><span class="k-vt k-vt--ui k-vt--reg k-trunc">Old Town</span><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">174</span></li>
 <li class="k-vig-rank__row" data-reveal><span class="k-vdisc k-vdisc--sm"><svg class="k-glyph" data-tone="8" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="3" width="18" height="18" rx="5.5"/></g><g class="k-glyph__l"><rect x="6.5" y="8" width="11" height="2.1" rx="1.05"/><rect x="6.5" y="13.9" width="11" height="2.1" rx="1.05"/></g><g class="k-glyph__w"><circle cx="14.4" cy="9.05" r="2.3"/><circle cx="9.6" cy="14.95" r="2.3"/></g></svg></span><span class="k-vt k-vt--ui k-vt--reg k-trunc">Warehouse</span><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vt--num">96</span></li>
 </ul>
</div>
 </div>
</article>
```

## 2 Metric + delta + row bars `.k-vfig` · `.k-vbar`
When: a total and its breakdown. Slots: metric (30/36), delta (`--up` for good), 4–6 rows with `--v` = value ÷ maximum × 100, glyph, label, secondary value, main value. Motion: bars grow 500 ms ease-enter, row reveal.
```html
<div class="k-card__visual" data-k-play data-grafik>
<div class="k-vig k-stack k-gap-5" aria-hidden="true">
 <p class="k-vfig"><span class="k-vfig__num">41.2k</span><span class="k-vfig__delta">+12 %</span></p>
 <ul class="k-vbars">
 <li class="k-vbar" style="--v:100" data-reveal><svg class="k-glyph" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="4.5" y="2.5" width="15" height="19" rx="4.5"/></g><g class="k-glyph__l"><rect x="7.75" y="7" width="8.5" height="2.2" rx="1.1"/><rect x="7.75" y="11" width="6" height="2.2" rx="1.1"/></g><g class="k-glyph__w"><circle cx="15.25" cy="16.25" r="2.25"/></g><g class="k-glyph__d"><circle cx="15.25" cy="16.25" r="1"/></g></svg><span class="k-vbar__label k-trunc">Invoice checks</span><span class="k-vbar__sub">4,120</span><span class="k-vbar__val">41,200</span></li>
 <li class="k-vbar" style="--v:65" data-reveal><svg class="k-glyph" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg><span class="k-vbar__label k-trunc">Quotes</span><span class="k-vbar__sub">2,380</span><span class="k-vbar__val">26,800</span></li>
 <li class="k-vbar" style="--v:35" data-reveal><svg class="k-glyph" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="4.5" width="18" height="16.5" rx="5"/></g><g class="k-glyph__l"><rect x="5.5" y="9.75" width="13" height="8.75" rx="2.75"/></g><g class="k-glyph__d"><rect x="7" y="2.5" width="2.6" height="5" rx="1.3"/><rect x="14.4" y="2.5" width="2.6" height="5" rx="1.3"/></g><g class="k-glyph__b"><circle cx="9.25" cy="13.25" r="1.5"/></g></svg><span class="k-vbar__label k-trunc">Scheduling</span><span class="k-vbar__sub">1,910</span><span class="k-vbar__val">14,300</span></li>
 <li class="k-vbar" style="--v:24" data-reveal><svg class="k-glyph" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3.5" y="7" width="17" height="13.5" rx="3.6"/></g><g class="k-glyph__l"><rect x="2.5" y="3.5" width="19" height="5.5" rx="2.75"/><rect x="10.4" y="9" width="3.2" height="6.4" rx="1.1"/></g><g class="k-glyph__d"><rect x="10.4" y="3.5" width="3.2" height="5.5"/></g></svg><span class="k-vbar__label k-trunc">Stock reconciliation</span><span class="k-vbar__sub">860</span><span class="k-vbar__val">9,700</span></li>
 <li class="k-vbar" style="--v:15" data-reveal><svg class="k-glyph" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><path d="M12 3.5c5 0 9 3.4 9 7.75S17 19 12 19c-1 0-1.96-.13-2.86-.38l-3.86 1.73c-.72.32-1.45-.42-1.1-1.13l1.12-2.67C3.86 15.2 3 13.3 3 11.25 3 6.9 7 3.5 12 3.5Z"/></g><g class="k-glyph__l"><circle cx="8.4" cy="11.25" r="1.45"/><circle cx="12" cy="11.25" r="1.45"/><circle cx="15.6" cy="11.25" r="1.45"/></g></svg><span class="k-vbar__label k-trunc">Callbacks</span><span class="k-vbar__sub">540</span><span class="k-vbar__val">6,100</span></li>
 </ul>
</div>
</div>
```

## 3 Arc with legend `.k-vig-gauge`
When: share "healthy/at risk/broken". Slots: `data-k-gauge="109 14 5"` (values), `data-k-gauge-colors` (roles `success warning danger` or `g-1`…`g-8`), center (percent + "x of y"), legend. The wrapper runs into the card edge (`--k-bleed`, default `--card-pad`). Motion: segments one after another (300 ms, 150 ms apart).
```html
<div class="k-card__visual" data-k-play data-grafik>
<div class="k-vig k-vig-gauge" aria-hidden="true">
 <div class="k-vgauge k-mask-x">
 <svg class="k-vgauge__svg" data-k-gauge="109 14 5" data-k-gauge-colors="success warning danger" focusable="false"></svg>
 <div class="k-vgauge__mid"><span class="k-vgauge__num">85 %</span><span class="k-vt--meta">109 of 128 workflows</span></div>
 </div>
 <ul class="k-vlegend" data-ungleich>
 <li><span class="k-vdot"></span>Stable <b>109</b></li>
 <li><span class="k-vdot k-vdot--warn"></span>Unusual <b>14</b></li>
 <li><span class="k-vdot k-vdot--fail"></span>Failing <b>5</b></li>
 </ul>
</div>
</div>
```

## 4 Activity stack `.k-vig-activity`
When: "one builds, everyone uses" – history + tool + reach. Slots: 3–5 cards in the stack (avatar, sentence, meta), window (title with glyph, section "Connections" with 4 discs + skeleton, "Skills" as skeleton), pill with avatar group. Motion: cycle every 2.8 s (a new card arrives at the top, ghost via mask), the pill floats.
```html
<div class="k-vtile k-vtile--tile" data-k-play data-grafik>
<span class="k-vglow" style="--k-glow-y:78%"></span>
<div class="k-vig k-vig-activity" aria-hidden="true">
 <div class="k-vig-activity__feed k-mask-t">
 <ul data-k-cycle="2800" data-k-cycle-dir="up">
 <li class="k-vcard"><span class="k-avatar k-avatar--sm k-avatar--1">JB</span><span class="k-vcard__text"><span class="k-vt k-trunc">Weekly warehouse report created</span><span class="k-vt--meta k-trunc">1 hr ago · Jonas Brandt</span></span></li>
 <li class="k-vcard"><span class="k-avatar k-avatar--sm k-avatar--4">SK</span><span class="k-vcard__text"><span class="k-vt k-trunc">December dunning list prepared</span><span class="k-vt--meta k-trunc">3 hrs ago · Selin Kaya</span></span></li>
 <li class="k-vcard"><span class="k-avatar k-avatar--sm k-avatar--6">TW</span><span class="k-vcard__text"><span class="k-vt k-trunc">Delivery notes matched with orders</span><span class="k-vt--meta k-trunc">5 hrs ago · Timo Wendt</span></span></li>
 <li class="k-vcard"><span class="k-avatar k-avatar--sm k-avatar--2">MR</span><span class="k-vcard__text"><span class="k-vt k-trunc">Quote for Lenz drafted</span><span class="k-vt--meta k-trunc">yesterday · Mara Roth</span></span></li>
 </ul>
 </div>
 <div class="k-vig-activity__win k-mask-b">
 <div class="k-vwin k-vwin--compact">
 <div class="k-vwin__bar"><span class="k-vwin__dots"><span></span><span></span><span></span></span></div>
 <div class="k-vwin__head"><svg class="k-glyph k-glyph--sm" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg><span class="k-vt k-vt--ui k-vt--head">Invoice assistant</span></div>
 <div class="k-vwin__sec">
 <span class="k-vt--sec">Connections</span>
 <div class="k-vwin__grid">
 <span class="k-vwin__item" data-reveal><span class="k-vdisc k-vdisc--xs"><svg class="k-glyph" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg></span><span class="k-skel k-skel--fill" style="--w:80px"></span></span>
 <span class="k-vwin__item" data-reveal><span class="k-vdisc k-vdisc--xs"><svg class="k-glyph" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="4.5" width="18" height="16.5" rx="5"/></g><g class="k-glyph__l"><rect x="5.5" y="9.75" width="13" height="8.75" rx="2.75"/></g><g class="k-glyph__d"><rect x="7" y="2.5" width="2.6" height="5" rx="1.3"/><rect x="14.4" y="2.5" width="2.6" height="5" rx="1.3"/></g><g class="k-glyph__b"><circle cx="9.25" cy="13.25" r="1.5"/></g></svg></span><span class="k-skel k-skel--fill" style="--w:96px"></span></span>
 <span class="k-vwin__item" data-reveal><span class="k-vdisc k-vdisc--xs"><svg class="k-glyph" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__l"><path d="M3 7.6A3.6 3.6 0 0 1 6.6 4h2.86c.96 0 1.88.4 2.55 1.1L13.4 6.5h4A3.6 3.6 0 0 1 21 10.1V17a3.6 3.6 0 0 1-3.6 3.6H6.6A3.6 3.6 0 0 1 3 17Z"/></g><g class="k-glyph__b"><rect x="3" y="9" width="18" height="12" rx="3.6"/></g><g class="k-glyph__l"><rect x="6" y="15.6" width="5" height="2.2" rx="1.1"/></g></svg></span><span class="k-skel k-skel--fill" style="--w:64px"></span></span>
 <span class="k-vwin__item" data-reveal><span class="k-vdisc k-vdisc--xs"><svg class="k-glyph" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="3" width="18" height="18" rx="5.5"/></g><g class="k-glyph__l"><rect x="6.9" y="12.2" width="2.7" height="5" rx="1.35"/><rect x="10.65" y="9.2" width="2.7" height="8" rx="1.35"/><rect x="14.4" y="6.6" width="2.7" height="10.6" rx="1.35"/></g></svg></span><span class="k-skel k-skel--fill" style="--w:96px"></span></span>
 </div>
 </div>
 <div class="k-vwin__sec">
 <span class="k-vt--sec">Skills</span>
 <span class="k-vwin__item"><span class="k-skel k-skel--fill k-skel--dot"></span><span class="k-skel k-skel--fill" style="--w:112px"></span></span>
 <span class="k-vwin__item"><span class="k-skel k-skel--fill k-skel--dot"></span><span class="k-skel k-skel--fill" style="--w:144px"></span></span>
 </div>
 </div>
 </div>
 <span class="k-vpill k-vpill--float"><span class="k-avatar-group"><span class="k-avatar k-avatar--sm k-avatar--3">IK</span><span class="k-avatar k-avatar--sm k-avatar--5">LP</span><span class="k-avatar k-avatar--sm k-avatar--1">DN</span></span>In use by 27 people</span>
</div>
</div>
```

## 5 Role chips `.k-vig-roles`
When: permissions, plans, levels – one option in detail, the others as chips. Slots: 3–5 `.k-vrole` (line icon, name, plus), body (sentence + 2–3 checkmarks). `is-open` = open. Motion: every 3.2 s the next one opens (300 ms ease-enter, radius 32 → 12, plus rotates 45°).
```html
<div class="k-vtile k-vtile--tile" data-k-play data-grafik>

<ul class="k-vig k-vig-roles" data-k-roles="3200" aria-hidden="true">
 <li class="k-vrole"><div class="k-vrole__head"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.562 3.266a.5.5 0 0 1.876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1.798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1.798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg><span class="k-vrole__name">Owner</span><span class="k-vrole__plus"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span></div><div class="k-vrole__body"><div class="k-vrole__inner"><p>Full control over the workflow.</p><ul><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Change everything, including triggers</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Grant access</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Transfer or delete</li></ul></div></div></li>
 <li class="k-vrole is-open"><div class="k-vrole__head"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0.623.622l4.353-1.32a2 2 0 0 0.83-.497z"/><path d="m15 5 4 4"/></svg><span class="k-vrole__name">Edit</span><span class="k-vrole__plus"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span></div><div class="k-vrole__body"><div class="k-vrole__inner"><p>May make changes without being the owner.</p><ul><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Adjust templates and rules</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Create own triggers</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Share with more people</li></ul></div></div></li>
 <li class="k-vrole"><div class="k-vrole__head"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0.696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg><span class="k-vrole__name">View</span><span class="k-vrole__plus"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span></div><div class="k-vrole__body"><div class="k-vrole__inner"><p>Sees runs and results.</p><ul><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Read history and log</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Download results</li></ul></div></div></li>
 <li class="k-vrole"><div class="k-vrole__head"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/></svg><span class="k-vrole__name">Use only</span><span class="k-vrole__plus"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg></span></div><div class="k-vrole__body"><div class="k-vrole__inner"><p>Starts the workflow in their own chat.</p><ul><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Make own requests</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>See no settings</li></ul></div></div></li>
</ul>
</div>
```

## 6 App window with click `.k-vig-browser`
App window without an address bar: never a browser frame (checker GR1). When: "does work in other interfaces". Slots: sidebar (skeleton), head row (skeleton + status chip + click target A/B), three fields, table (real column heads, skeleton cells), totals. Cursor: `--x/--y` = target in %, `--dx/--dy` = start offset. Motion: cursor path 9.6 s, click at 38 %, "Send" → "✓ Sent" at 41 %. Tile `--end`, so the window runs out at the bottom.
```html
<div class="k-vtile k-vtile--tile k-vtile--end" data-k-play data-grafik>
<div class="k-vig k-vig-browser k-mask-b" aria-hidden="true">
 <div class="k-vwin">
 <div class="k-vwin__bar"><span class="k-vwin__dots"><span></span><span></span><span></span></span></div>
 <div class="k-vig-browser__body">
 <div class="k-vig-browser__side"><span class="k-skel" style="--w:44px"></span><span class="k-skel" style="--w:36px"></span><span class="k-skel" style="--w:52px"></span><span class="k-skel" style="--w:30px"></span><span class="k-skel" style="--w:40px"></span><span class="k-skel" style="--w:46px"></span></div>
 <div class="k-vig-browser__main">
 <div class="k-vig-browser__row" data-reveal>
 <span class="k-cluster k-gap-2"><span class="k-vt">Invoice to Huber</span><span class="k-vtag">Draft</span></span>
 <span class="k-vbtn k-vbtn--sm k-vpress"><span class="k-vclick"><span class="k-vclick__a">Send</span><span class="k-vclick__b k-cluster k-gap-1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Sent</span></span></span>
 </div>
 <div class="k-vig-browser__fields" data-reveal>
 <span class="k-vfield k-vfield--line"><span class="k-vt k-vt--reg">Huber GmbH</span><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></span>
 <span class="k-vfield k-vfield--line"><span class="k-vt k-vt--reg k-vt--num">INV-2026-114</span></span>
 <span class="k-vfield k-vfield--line"><span class="k-vt k-vt--reg k-vt--num">12/12/2026</span></span>
 </div>
 <div class="k-vtable" data-reveal>
 <div class="k-vtable__row k-vtable__head"><span class="k-vt--meta">Item</span><span class="k-vt--meta">Qty</span><span class="k-vt--meta">Price</span><span class="k-vt--meta">Amount</span></div>
 <div class="k-vtable__row"><span class="k-vt k-vt--reg k-trunc">Burner B-200</span><span class="k-vt k-vt--reg k-vt--num">2</span><span class="k-vt k-vt--reg k-vt--num">480</span><span class="k-vt k-vt--reg k-vt--num">960.00</span></div>
 <div class="k-vtable__row"><span class="k-vt k-vt--reg k-trunc">Circulation pump P3</span><span class="k-vt k-vt--num">1</span><span class="k-vt k-vt--reg k-vt--num">312</span><span class="k-vt k-vt--num">312.00</span></div>
 <div class="k-vtable__row"><span class="k-vt k-vt--reg k-trunc">Installation</span><span class="k-vt k-vt--reg k-vt--num">3</span><span class="k-vt k-vt--reg k-vt--num">65</span><span class="k-vt k-vt--reg k-vt--num">195.00</span></div>
 </div>
 <div class="k-vtotals" data-reveal>
 <div><span class="k-vt--meta">Net</span><span class="k-vt k-vt--reg k-vt--num">1,467.00</span></div>
 <div><span class="k-vt--meta">Tax</span><span class="k-vt k-vt--reg k-vt--num">278.73</span></div>
 <div><span class="k-vt--meta k-vt--ink">Total</span><span class="k-vt k-vt--num">1,745.73</span></div>
 </div>
 </div>
 </div>
 </div>
 <span class="k-vcursor" style="--x:88;--y:15;--dx:-150px;--dy:110px"><svg class="k-vcursor__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.6 3.3 19.5 10.2c.85.4.78 1.6-.1 1.9l-6 2-2.6 5.9c-.37.83-1.58.75-1.84-.12L3.2 4.7c-.25-.85.6-1.6 1.4-1.4Z"/></svg><svg class="k-glyph k-glyph--sm" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg></span>
</div>
</div>
```

## 7 Status chip `.k-vig-status`
When: a check/reconciliation in the background. Slots: glyph row (one active, the rest `--ghost`), pill with `.k-vswap` (A: spinner + sentence, B: sentence + checkmark), 5 guide lines `--h`. Motion: spinner, swap in the cursor cycle.
```html
<div class="k-vig k-vig-status" aria-hidden="true">
 <div class="k-vig-status__row"><svg class="k-glyph k-glyph--ghost" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg><svg class="k-glyph" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg><svg class="k-glyph k-glyph--ghost" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="4.5" width="18" height="16.5" rx="5"/></g><g class="k-glyph__l"><rect x="5.5" y="9.75" width="13" height="8.75" rx="2.75"/></g><g class="k-glyph__d"><rect x="7" y="2.5" width="2.6" height="5" rx="1.3"/><rect x="14.4" y="2.5" width="2.6" height="5" rx="1.3"/></g><g class="k-glyph__b"><circle cx="9.25" cy="13.25" r="1.5"/></g></svg><svg class="k-glyph k-glyph--ghost" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="3" width="18" height="18" rx="5.5"/></g><g class="k-glyph__l"><rect x="6.9" y="12.2" width="2.7" height="5" rx="1.35"/><rect x="10.65" y="9.2" width="2.7" height="8" rx="1.35"/><rect x="14.4" y="6.6" width="2.7" height="10.6" rx="1.35"/></g></svg><svg class="k-glyph k-glyph--ghost" data-tone="4" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="4.5" y="2.5" width="15" height="19" rx="4.5"/></g><g class="k-glyph__l"><rect x="7.75" y="7" width="8.5" height="2.2" rx="1.1"/><rect x="7.75" y="11" width="6" height="2.2" rx="1.1"/></g><g class="k-glyph__w"><circle cx="15.25" cy="16.25" r="2.25"/></g><g class="k-glyph__d"><circle cx="15.25" cy="16.25" r="1"/></g></svg><svg class="k-glyph k-glyph--ghost" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__l"><path d="M3 7.6A3.6 3.6 0 0 1 6.6 4h2.86c.96 0 1.88.4 2.55 1.1L13.4 6.5h4A3.6 3.6 0 0 1 21 10.1V17a3.6 3.6 0 0 1-3.6 3.6H6.6A3.6 3.6 0 0 1 3 17Z"/></g><g class="k-glyph__b"><rect x="3" y="9" width="18" height="12" rx="3.6"/></g><g class="k-glyph__l"><rect x="6" y="15.6" width="5" height="2.2" rx="1.1"/></g></svg><svg class="k-glyph k-glyph--ghost" data-tone="8" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><circle cx="12" cy="12" r="9.5"/></g><g class="k-glyph__l"><circle cx="12" cy="9.6" r="3.3"/><path d="M6.2 17.7c1.2-2.45 3.3-3.7 5.8-3.7s4.6 1.25 5.8 3.7A7.6 7.6 0 0 1 12 20.4a7.6 7.6 0 0 1-5.8-2.7Z"/></g></svg></div>
 <span class="k-vpill k-vpill--sm k-vig-status__chip"><span class="k-vswap"><span class="k-vswap__a"><span class="k-vspin"></span>Reconciling transactions</span><span class="k-vswap__b">All 48 transactions matched<span class="k-vok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span></span></span>
 <div class="k-vguides"><span style="--h:36px"></span><span style="--h:64px"></span><span style="--h:48px"></span><span style="--h:72px"></span><span style="--h:40px"></span></div>
</div>
```

## 8 Vault pill `.k-vig-vault`
When: hidden values (passwords, keys). Slots: glyph `schloss` (lock), 5–8 asterisks with `--i`. Motion: pulse 3.6 s, each character 300 ms later.
Alone in a cell stage (≈ 240 × 200) the pill covers only ~12 %: there it stands above a `.k-vpanel` with 2–3 masked entries (name left, `•••• 4F2A` as `.k-vt--meta` right) in `.k-vig.k-stack.k-gap-3.k-vcenter` (gap pill → list = --g-stack 12) – ONE focus (pill) + one supporting layer (list), no seal, no figures (pattern t12).
```html
<span class="k-vpill" aria-hidden="true"><svg class="k-glyph k-glyph--sm" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__d"><path d="M7.4 10.5V8.1a4.6 4.6 0 0 1 9.2 0v2.4h-2.5V8.1a2.1 2.1 0 0 0-4.2 0v2.4Z"/></g><g class="k-glyph__b"><rect x="4.5" y="9.5" width="15" height="12" rx="4.25"/></g><g class="k-glyph__l"><circle cx="12" cy="14.6" r="1.8"/><rect x="11.15" y="15" width="1.7" height="3.4" rx=".85"/></g></svg><span class="k-vig k-vig-vault"><svg class="k-icon" style="--i:0" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg><svg class="k-icon" style="--i:1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg><svg class="k-icon" style="--i:2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg><svg class="k-icon" style="--i:3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg><svg class="k-icon" style="--i:4" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg><svg class="k-icon" style="--i:5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/></svg></span></span>
```

## 9 Handoff with caret `.k-vig-handoff`
When: a person takes over briefly (log, approval). Slots: person (avatar + name), card with a field (`data-k-type` = half the value + `.k-vcaret`), placeholder field, dark button, note with glyph and name in the tone color. Motion: typing/deleting 90 ms, caret blinks 1 s.
```html
<div class="k-vig k-vig-handoff" aria-hidden="true">
 <span class="k-vig-handoff__who"><span class="k-avatar k-avatar--sm k-avatar--4">IK</span><span class="k-vt">Ilka</span></span>
 <div class="k-vig-handoff__card">
 <span class="k-vfield"><span data-k-type="ilka@lawfirm-">ilka@lawfirm-<span class="k-vcaret"></span></span></span>
 <span class="k-vfield k-vfield--ph">Password</span>
 <span class="k-vbtn">Continue</span>
 </div>
 <span class="k-vig-handoff__note" data-tone="1"><svg class="k-glyph k-glyph--sm" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg><span class="k-vt k-vt--reg k-vt--muted"><b>Receipt checker</b> is waiting for you</span></span>
</div>
```

## 10 History that fades `.k-vig-timeline`
When: log, recording, feed. Slots: head (record dot + word with animated dots), 5–7 rows: mini preview (`.k-vthumb`), title (≤ 20 characters so it fits narrow too), time. The track carries `.k-mask-steps`, the list `.k-blur-steps` and `data-k-cycle`. Narrow (< 360): the preview gives way to the title. Motion: cycle every 2.4 s, the list slides 500 ms ease-shift.
```html
<div class="k-vig k-vig-timeline" aria-hidden="true">
 <div class="k-vig-timeline__head"><span class="k-vrec"><span class="k-vdot"></span></span><span class="k-vt k-vt--ui k-vt--reg k-vt--muted k-vdots">Recording</span></div>
 <div class="k-vig-timeline__track k-mask-steps">
 <ul class="k-vrows k-blur-steps" data-k-cycle="2400">
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:22px"></span><span class="k-skel k-skel--4" style="--w:28px"></span><span class="k-skel k-skel--4" style="--w:18px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">Receipt 114 booked</span><span class="k-vt--meta k-vt--num k-trunc">2:31</span></span></li>
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:30px"></span><span class="k-skel k-skel--4" style="--w:16px"></span><span class="k-skel k-skel--4" style="--w:24px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">Form filled in</span><span class="k-vt--meta k-vt--num k-trunc">2:07</span></span></li>
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:18px"></span><span class="k-skel k-skel--4" style="--w:26px"></span><span class="k-skel k-skel--4" style="--w:20px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">Statement loaded</span><span class="k-vt--meta k-vt--num k-trunc">1:43</span></span></li>
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:24px"></span><span class="k-skel k-skel--4" style="--w:18px"></span><span class="k-skel k-skel--4" style="--w:28px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">Bank portal opened</span><span class="k-vt--meta k-vt--num k-trunc">1:19</span></span></li>
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:20px"></span><span class="k-skel k-skel--4" style="--w:30px"></span><span class="k-skel k-skel--4" style="--w:16px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">PDF saved</span><span class="k-vt--meta k-vt--num k-trunc">0:55</span></span></li>
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:28px"></span><span class="k-skel k-skel--4" style="--w:18px"></span><span class="k-skel k-skel--4" style="--w:22px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">Search filled in</span><span class="k-vt--meta k-vt--num k-trunc">0:31</span></span></li>
 <li class="k-vrow"><span class="k-vthumb"><span class="k-skel"></span><span class="k-skel k-skel--4" style="--w:22px"></span><span class="k-skel k-skel--4" style="--w:24px"></span><span class="k-skel k-skel--4" style="--w:18px"></span></span><span class="k-vrow__text"><span class="k-vt k-vt--ui k-vt--reg k-trunc">Login confirmed</span><span class="k-vt--meta k-vt--num k-trunc">0:07</span></span></li>
 </ul>
 </div>
</div>
```

## 11 Node cluster `.k-vig-hub`
When: connections, sources, team around a center. Slots: center (disc `--lg`, glow), 4–6 nodes (`--x/--y` in %), wires in the SVG `viewBox 0 0 100 100` (`M50 50 C…` to each node; `--dash` quiet, `is-active` + `data-tone` flows), pill with live dot. Motion: active wires flow 2 s, the dot pulses.
```html
<div class="k-vtile k-vtile--tile" data-k-play data-grafik>
<div class="k-vig k-vig-hub" aria-hidden="true">
 <svg class="k-vig-hub__wires" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
 <path class="k-vwire" d="M50 50C33 50 33 20 17 20"/><path class="k-vwire is-active" data-tone="1" d="M50 50C33 50 33 50 15 50"/><path class="k-vwire k-vwire--dash" d="M50 50C33 50 33 80 17 80"/>
 <path class="k-vwire k-vwire--dash" d="M50 50C67 50 67 20 83 20"/><path class="k-vwire" d="M50 50C67 50 67 50 85 50"/><path class="k-vwire is-active" data-tone="6" d="M50 50C67 50 67 80 83 80"/>
 </svg>
 <span class="k-vig-hub__node" style="--x:17;--y:20"><span class="k-vdisc k-vdisc--md k-vdisc--lift"><svg class="k-glyph" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg></span></span>
 <span class="k-vig-hub__node" style="--x:15;--y:50"><span class="k-vdisc k-vdisc--md k-vdisc--lift"><svg class="k-glyph" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="4.5" width="18" height="16.5" rx="5"/></g><g class="k-glyph__l"><rect x="5.5" y="9.75" width="13" height="8.75" rx="2.75"/></g><g class="k-glyph__d"><rect x="7" y="2.5" width="2.6" height="5" rx="1.3"/><rect x="14.4" y="2.5" width="2.6" height="5" rx="1.3"/></g><g class="k-glyph__b"><circle cx="9.25" cy="13.25" r="1.5"/></g></svg></span></span>
 <span class="k-vig-hub__node" style="--x:17;--y:80"><span class="k-vdisc k-vdisc--md k-vdisc--lift"><svg class="k-glyph" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__l"><path d="M3 7.6A3.6 3.6 0 0 1 6.6 4h2.86c.96 0 1.88.4 2.55 1.1L13.4 6.5h4A3.6 3.6 0 0 1 21 10.1V17a3.6 3.6 0 0 1-3.6 3.6H6.6A3.6 3.6 0 0 1 3 17Z"/></g><g class="k-glyph__b"><rect x="3" y="9" width="18" height="12" rx="3.6"/></g><g class="k-glyph__l"><rect x="6" y="15.6" width="5" height="2.2" rx="1.1"/></g></svg></span></span>
 <span class="k-vig-hub__node" style="--x:83;--y:20"><span class="k-vdisc k-vdisc--md k-vdisc--lift"><svg class="k-glyph" data-tone="4" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="3" width="18" height="18" rx="5.5"/></g><g class="k-glyph__l"><rect x="6.9" y="12.2" width="2.7" height="5" rx="1.35"/><rect x="10.65" y="9.2" width="2.7" height="8" rx="1.35"/><rect x="14.4" y="6.6" width="2.7" height="10.6" rx="1.35"/></g></svg></span></span>
 <span class="k-vig-hub__node" style="--x:85;--y:50"><span class="k-vdisc k-vdisc--md k-vdisc--lift"><svg class="k-glyph" data-tone="8" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><path d="M12 3.5c5 0 9 3.4 9 7.75S17 19 12 19c-1 0-1.96-.13-2.86-.38l-3.86 1.73c-.72.32-1.45-.42-1.1-1.13l1.12-2.67C3.86 15.2 3 13.3 3 11.25 3 6.9 7 3.5 12 3.5Z"/></g><g class="k-glyph__l"><circle cx="8.4" cy="11.25" r="1.45"/><circle cx="12" cy="11.25" r="1.45"/><circle cx="15.6" cy="11.25" r="1.45"/></g></svg></span></span>
 <span class="k-vig-hub__node" style="--x:83;--y:80"><span class="k-vdisc k-vdisc--md k-vdisc--lift"><svg class="k-glyph" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="4.5" y="2.5" width="15" height="19" rx="4.5"/></g><g class="k-glyph__l"><rect x="7.75" y="7" width="8.5" height="2.2" rx="1.1"/><rect x="7.75" y="11" width="6" height="2.2" rx="1.1"/></g><g class="k-glyph__w"><circle cx="15.25" cy="16.25" r="2.25"/></g><g class="k-glyph__d"><circle cx="15.25" cy="16.25" r="1"/></g></svg></span></span>
 <span class="k-vig-hub__core" data-tone="2"><span class="k-vdisc k-vdisc--lg k-vdisc--lift"><svg class="k-glyph" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="11.2" y="3.6" width="1.6" height="3.6" rx=".8"/><rect x="2.2" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="19.4" y="11.1" width="2.4" height="4.4" rx="1.2"/><rect x="3.8" y="6.4" width="16.4" height="14.1" rx="6.2"/></g><g class="k-glyph__l"><circle cx="12" cy="3.2" r="1.9"/><rect x="6.6" y="9.7" width="10.8" height="7.2" rx="3.6"/></g><g class="k-glyph__d"><circle cx="9.9" cy="13.3" r="1.25"/><circle cx="14.1" cy="13.3" r="1.25"/></g></svg></span></span>
 <span class="k-vig-hub__label"><span class="k-vpill k-vpill--sm"><span class="k-vdot k-vdot--live"></span>6 sources connected</span></span>
</div>
</div>
```

## 12 Line chart `.k-vline`
When: actual vs. plan (large card in the dark band, dashboard). Slots: two polylines (`pathLength="1"`), dots, dashed budget and guide line, hint pill (`--x/--y`), axis. Motion: the current line wipes in from the left in 500 ms (clip-path, no dash pattern – see Robustness).
```html
<div class="k-vig k-vline" aria-hidden="true">
 <svg class="k-vline__svg" viewBox="0 0 600 160" focusable="false">
 <line class="k-vline__budget" x1="0" y1="58" x2="600" y2="58"/>
 <line class="k-vline__guide" x1="300" y1="0" x2="300" y2="160"/>
 <polyline class="k-vline__prev" pathLength="1" points="0,126 75,123 150,121 225,119 300,117 375,114 450,111 525,108 600,105"/>
 <polyline class="k-vline__cur" data-tone="3" pathLength="1" points="0,132 75,116 150,106 225,94 300,82 375,66 450,52 525,40 600,30"/>
 <g class="k-vline__dots k-vline__dots--prev"><circle cx="75" cy="123" r="4.5"/><circle cx="225" cy="119" r="4.5"/><circle cx="375" cy="114" r="4.5"/><circle cx="525" cy="108" r="4.5"/></g>
 <g class="k-vline__dots" data-tone="3"><circle cx="75" cy="116" r="4.5"/><circle cx="225" cy="94" r="4.5"/><circle cx="375" cy="66" r="4.5"/><circle cx="525" cy="40" r="4.5"/></g>
 </svg>
 <span class="k-vline__flag" style="--x:33;--y:22"><span class="k-vpill k-vpill--sm"><span class="k-vdot k-vdot--warn"></span>Over plan</span></span>
 <span class="k-vt--meta k-vline__tag" style="--y:24">Budget</span>
 <div class="k-vline__axis"><span>Jul</span><span>Aug</span><span class="is-on">Sep</span><span>Oct</span><span>Nov</span></div>
</div>
```

## 13 Roles `.k-vig-team` (dark cell)
When: roles, permissions, teams. Slots: head (1 word) + person stack `.k-avatar-group` (3) + "+N", grid 2 × 3 glyph + word; rows 3–4 at.55, 5–6 at.2 with.5 px blur (ghost stairs) – the edge fades out, nothing ends empty.
```html
<div class="k-vig-team" aria-hidden="true"><div class="k-vig-team__head"><span class="k-vt k-vt--ui">Admin</span><span class="k-cluster"><span class="k-avatar-group"><span class="k-avatar k-avatar--sm k-avatar--2">MR</span><span class="k-avatar k-avatar--sm k-avatar--4">JB</span><span class="k-avatar k-avatar--sm k-avatar--6">SK</span></span><span class="k-vt--meta k-vig-team__more">+4</span></span></div><div class="k-vig-team__grid"><span data-reveal><svg class="k-glyph k-glyph--sm" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg><span class="k-vt k-vt--reg k-trunc">Inbox</span></span><span data-reveal><svg class="k-glyph k-glyph--sm" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="4.5" width="18" height="16.5" rx="5"/></g><g class="k-glyph__l"><rect x="5.5" y="9.75" width="13" height="8.75" rx="2.75"/></g><g class="k-glyph__d"><rect x="7" y="2.5" width="2.6" height="5" rx="1.3"/><rect x="14.4" y="2.5" width="2.6" height="5" rx="1.3"/></g><g class="k-glyph__b"><circle cx="9.25" cy="13.25" r="1.5"/></g></svg><span class="k-vt k-vt--reg k-trunc">Calendar</span></span><span data-reveal><svg class="k-glyph k-glyph--sm" data-tone="5" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__l"><path d="M3 7.6A3.6 3.6 0 0 1 6.6 4h2.86c.96 0 1.88.4 2.55 1.1L13.4 6.5h4A3.6 3.6 0 0 1 21 10.1V17a3.6 3.6 0 0 1-3.6 3.6H6.6A3.6 3.6 0 0 1 3 17Z"/></g><g class="k-glyph__b"><rect x="3" y="9" width="18" height="12" rx="3.6"/></g><g class="k-glyph__l"><rect x="6" y="15.6" width="5" height="2.2" rx="1.1"/></g></svg><span class="k-vt k-vt--reg k-trunc">Files</span></span><span data-reveal><svg class="k-glyph k-glyph--sm" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="3" width="18" height="18" rx="5.5"/></g><g class="k-glyph__l"><rect x="6.9" y="12.2" width="2.7" height="5" rx="1.35"/><rect x="10.65" y="9.2" width="2.7" height="8" rx="1.35"/><rect x="14.4" y="6.6" width="2.7" height="10.6" rx="1.35"/></g></svg><span class="k-vt k-vt--reg k-trunc">Reports</span></span><span data-reveal><svg class="k-glyph k-glyph--sm" data-tone="4" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="4.5" y="2.5" width="15" height="19" rx="4.5"/></g><g class="k-glyph__l"><rect x="7.75" y="7" width="8.5" height="2.2" rx="1.1"/><rect x="7.75" y="11" width="6" height="2.2" rx="1.1"/></g><g class="k-glyph__w"><circle cx="15.25" cy="16.25" r="2.25"/></g><g class="k-glyph__d"><circle cx="15.25" cy="16.25" r="1"/></g></svg><span class="k-vt k-vt--reg k-trunc">Receipts</span></span><span data-reveal><svg class="k-glyph k-glyph--sm" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><path d="M14.9 15.6a1.6 1.6 0 0 1 2.26 0l3.6 3.6a1.6 1.6 0 0 1-2.26 2.26l-3.6-3.6a1.6 1.6 0 0 1 0-2.26Z"/><circle cx="10.5" cy="10.5" r="7.75"/></g><g class="k-glyph__l"><circle cx="10.5" cy="10.5" r="4.9"/></g><g class="k-glyph__w"><circle cx="8.6" cy="8.7" r="1.3"/></g></svg><span class="k-vt k-vt--reg k-trunc">Search</span></span></div></div>
```

## 14 Sign-in `.k-vig-signin` (dark cell)
When: sign-, access, directories. Slots: 3–4 rows glyph + text (14, muted), exactly one with `is-on` as a pill (surface + ring, ink, 500).
```html
<div class="k-vig k-vig-signin" aria-hidden="true"><span class="k-vig-signin__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><circle cx="12" cy="12" r="9.5"/></g><g class="k-glyph__l"><path fill-rule="evenodd" d="M12 2.5c2.4 0 4.3 4.25 4.3 9.5s-1.93 9.5-4.3 9.5S7.7 17.25 7.7 12 9.6 2.5 12 2.5Zm0 1.9c-1.23 0-2.4 3.4-2.4 7.6s1.17 7.6 2.4 7.6 2.4-3.4 2.4-7.6-1.17-7.6-2.4-7.6Z"/><rect x="2.8" y="10.95" width="18.4" height="2.1" rx="1.05"/></g></svg>Sign in with company account</span><span class="k-vig-signin__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="2.5" y="5" width="19" height="14.5" rx="4.5"/></g><g class="k-glyph__l"><path d="M5.4 8.6c0-.95 1.07-1.5 1.84-.95L12 11.1l4.76-3.45c.77-.55 1.84 0 1.84.95 0.38-.18.73-.49.95l-4.9 3.56a2.1 2.1 0 0 1-2.42 0L5.89 9.55a1.17 1.17 0 0 1-.49-.95Z"/></g></svg>Sign in with email code</span><span class="k-vig-signin__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><circle cx="12" cy="12" r="9.5"/></g><g class="k-glyph__l"><circle cx="12" cy="9.6" r="3.3"/><path d="M6.2 17.7c1.2-2.45 3.3-3.7 5.8-3.7s4.6 1.25 5.8 3.7A7.6 7.6 0 0 1 12 20.4a7.6 7.6 0 0 1-5.8-2.7Z"/></g></svg>Sign in with passkey</span><span class="k-vig-signin__row is-on" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__d"><path d="M7.4 10.5V8.1a4.6 4.6 0 0 1 9.2 0v2.4h-2.5V8.1a2.1 2.1 0 0 0-4.2 0v2.4Z"/></g><g class="k-glyph__b"><rect x="4.5" y="9.5" width="15" height="12" rx="4.25"/></g><g class="k-glyph__l"><circle cx="12" cy="14.6" r="1.8"/><rect x="11.15" y="15" width="1.7" height="3.4" rx=".85"/></g></svg>Sign in with directory</span></div>
```

## 15 Options with status `.k-vig-models` (dark cell)
When: what is allowed (tools, models, channels). Slots: 4–5 rows glyph + name + `.k-vok`/`.k-vok--no`; one row `is-on` (surface `--k-v-fill`, name light 500), the other names muted.
```html
<div class="k-vig-models" aria-hidden="true"><span class="k-vig-models__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><path d="M11 4.1c.27-1.07 1.73-1.07 2 0l.83 3.33a3.6 3.6 0 0 0 2.64 2.64l3.33.83c1.07.27 1.07 1.73 0 2l-3.33.83a3.6 3.6 0 0 0-2.64 2.64L13 19.9c-.27 1.07-1.73 1.07-2 0l-.83-3.33a3.6 3.6 0 0 0-2.64-2.64L4.2 13.1c-1.07-.27-1.07-1.73 0-2l3.33-.83a3.6 3.6 0 0 0 2.64-2.64Z"/></g><g class="k-glyph__l"><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="5" r="1.9"/></g></svg><span class="k-vt k-trunc">Assistant Basic</span><span class="k-vok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span><span class="k-vig-models__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="1" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><path d="M12 3.5c5 0 9 3.4 9 7.75S17 19 12 19c-1 0-1.96-.13-2.86-.38l-3.86 1.73c-.72.32-1.45-.42-1.1-1.13l1.12-2.67C3.86 15.2 3 13.3 3 11.25 3 6.9 7 3.5 12 3.5Z"/></g><g class="k-glyph__l"><circle cx="8.4" cy="11.25" r="1.45"/><circle cx="12" cy="11.25" r="1.45"/><circle cx="15.6" cy="11.25" r="1.45"/></g></svg><span class="k-vt k-trunc">Assistant Plus</span><span class="k-vok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span><span class="k-vig-models__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="6" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><rect x="3" y="3" width="18" height="18" rx="5.5"/></g><g class="k-glyph__l"><rect x="6.9" y="12.2" width="2.7" height="5" rx="1.35"/><rect x="10.65" y="9.2" width="2.7" height="8" rx="1.35"/><rect x="14.4" y="6.6" width="2.7" height="10.6" rx="1.35"/></g></svg><span class="k-vt k-trunc">Analytics</span><span class="k-vok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span><span class="k-vig-models__row" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="4" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><circle cx="12" cy="12" r="9.5"/></g><g class="k-glyph__l"><path fill-rule="evenodd" d="M12 2.5c2.4 0 4.3 4.25 4.3 9.5s-1.93 9.5-4.3 9.5S7.7 17.25 7.7 12 9.6 2.5 12 2.5Zm0 1.9c-1.23 0-2.4 3.4-2.4 7.6s1.17 7.6 2.4 7.6 2.4-3.4 2.4-7.6-1.17-7.6-2.4-7.6Z"/><rect x="2.8" y="10.95" width="18.4" height="2.1" rx="1.05"/></g></svg><span class="k-vt k-trunc">Third-party</span><span class="k-vok k-vok--no"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span></span><span class="k-vig-models__row is-on" data-reveal><svg class="k-glyph k-glyph--sm" data-tone="3" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><path d="M14.9 15.6a1.6 1.6 0 0 1 2.26 0l3.6 3.6a1.6 1.6 0 0 1-2.26 2.26l-3.6-3.6a1.6 1.6 0 0 1 0-2.26Z"/><circle cx="10.5" cy="10.5" r="7.75"/></g><g class="k-glyph__l"><circle cx="10.5" cy="10.5" r="4.9"/></g><g class="k-glyph__w"><circle cx="8.6" cy="8.7" r="1.3"/></g></svg><span class="k-vt k-trunc">Trial</span><span class="k-vok k-vok--no"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></span></span></div>
```

## 16/17 removed: no drawn seals

"Shield in a ring" and "lock in a star wreath" imitated audit and privacy seals and are dropped. A trust cell shows control UI (`.k-vig-models`: checkpoints with checkmarks) or text plus a figure (`.k-window.k-mini` with `.k-mrows`, e.g. "Contracts 14 / 14"). Real seals only as the user's image file in the `.k-certs` slot.

## 18 Line chart `.k-vig-spark` (dark cell, card)
When: usage, history, report. Slots: label + delta, metric (mono 20), line with area (tone 18 %), two dashed guide lines, axis with 3 labels. The line draws itself when it becomes visible (500 ms `--ease-enter`), the area follows.
```html
<div class="k-vig-spark" data-tone="2" aria-hidden="true"><div class="k-vig-spark__head"><span class="k-vt--meta">Runs per week</span><span class="k-vt--meta k-vt--num">+12 %</span></div><span class="k-vig-spark__fig">1,284</span><svg viewBox="0 0 200 72" preserveAspectRatio="none" focusable="false"><line class="k-vig-spark__grid" x1="0" y1="24" x2="200" y2="24"/><line class="k-vig-spark__grid" x1="0" y1="48" x2="200" y2="48"/><path class="k-vig-spark__area" d="M0,72 L0.0,62 L22.2,58 L44.4,64 L66.7,50 L88.9,54 L111.1,40 L133.3,44 L155.6,30 L177.8,34 L200.0,18 L200,72 Z"/><polyline class="k-vig-spark__line" pathLength="1" points="0.0,62 22.2,58 44.4,64 66.7,50 88.9,54 111.1,40 133.3,44 155.6,30 177.8,34 200.0,18"/></svg><div class="k-vig-spark__axis"><span class="k-vt--meta">Wk 40</span><span class="k-vt--meta">Wk 44</span><span class="k-vt--meta">Wk 49</span></div></div>
```

## Small parts for cells
For dark bands, first the six cell vignettes 13–18 (a different one per cell; check: no identical sibling cells). Besides: `.k-vpanel` (small panel: `__head`, `__row`, `__grid`) · `.k-vring` (glyph in a dashed ring, arc circles in 14 s) · `.k-vorbit` (12 dots around a glyph, pulse staggered) · `.k-vcols` (3 mini columns with value and label, grow) · `.k-vbracket` (pill between two hairlines) · `.k-vdiscs` (overlapping discs, `is-front`) · `.k-vok`/`--no` (check/cross disc) · `.k-vtag` (status chip 20) · `.k-vfield`/`--line`/`--ph`, `.k-vbtn`/`--sm` (form in the mock, not a real form). Examples: pattern T12 (cells), T8 (bento).

## App windows with their own face (for T9)
`.k-window--tint` + `data-tone` colors the title bar (tone mixed into ink, white ≥ 4.5: 1), `.k-vsearch` = search field in it. Components per place: chat `.k-vmsgs`/`.k-vmsg` (+ `.k-vat`, `.k-vreact`, `.k-vreplies`, `.k-vtabsline`), mail `.k-vmail` (`__list`, `__item`, `__read`, `__reply`), approvals as panels (`.k-mrows--gap` with `.k-mrow--card` + `.k-cal`, never a device frame), spreadsheet `.k-vsheet` (`is-h`, `is-n`, `is-new`, `is-cur`). Every window in a row gets a different layout and a different tone.

## Timeline with marks (for T15)
`.k-timeline--marks` on the `ol` + per station `.k-timeline__dot.k-vmark` with one of the six mark shapes (clover, triangle, square, drop, diamond, spark) and `data-tone`; `--k-progress` = length of the colored line (clip-path, color stop per station from `data-tone`, base line continuous without end fades – as measured); `is-off` = not reached yet (gray)..

## Idle loops per scene type (tokens `--loop-*`)
Every `[data-grafik]` (graphic) keeps moving after its entrance: exactly one loop per scene, matching the content (rule GRAPHICS G.1a; checker M7). All pause outside the viewport and on hover (`.is-live` on `[data-k-play]`) and rest in their end state with reduced motion.

| Scene type | Helper | Note |
|---|---|---|
| List, new entries | `data-k-cycle="2400"` | runs in `.k-cycle-clip` (set by ), never slides over the window bar or the mock heading |
| List with a fixed order (months, ranks, steps) | `data-k-walk` | `.is-on` moves every `--loop-step`; color via `--k-walk-bg` |
| Metric in the mock | `data-k-tick` | on the element that carries ONLY the number; ≤ `--loop-tick-range` above the start, then back; never outside `[data-grafik]` |
| Bar chart | `data-k-breathe` | on the container of `.k-vbar`, `.k-vcols`, `.k-mbars` (or direct children); ± `--loop-breathe-amp`; `="x"` for horizontal bars |
| Flow, map, wire | `data-k-travel` | on `path`/`line`/`polyline` (or an SVG with an `.is-active` wire); dot `--loop-travel-dot` in tone `--k-tone` |
| Line chart | `data-k-redraw` | on `polyline`/`path`; redraws every `--loop-redraw` |
| Setting in the mock | `data-k-switch` | container with `.k-switch__input`; `data-k-switch-target="<selector>"` gets `.is-on` (preview follows) |
| Status | `.k-vdot--live` | pulse `--dur-pulse` |
| Before window (`.k-window--mono`) | `.k-vdot--wait` | slow gray pulse `--loop-wait` |
| Document, input | `data-k-type` + `.k-vcaret` | types, deletes, starts again |
| Click, operation | `.k-vcursor` / `.k-vclick` | path `--dur-cursor` |

```html
<div class="k-window k-mini" data-k-play data-grafik aria-hidden="true">
 <div class="k-window__bar">…</div>
 <div class="k-window__section">
 <p class="k-window__h">Runs <span class="k-mrow__val" data-k-tick>1,284</span></p>
 <div class="k-mbars" data-k-breathe><span style="--v:34"></span><span style="--v:61"></span><span style="--v:84" class="is-hi"></span></div>
 </div>
</div>
```

## Robustness

- Vignettes are container-robust: lines and paths live in the viewBox (no measured pixels); the timeline measures only at width > 0 and recalculates on every size change (ResizeObserver) – also in a tab panel that opens later; the entrance replays on opening (`k:change`).
- Overlapping parts (`.k-avatar-group`, `.k-vcard` stacks, `.k-vpill--float` above the window, every group with `[data-ueberlapp]` (overlap)) enter opaque with a wipe from below, never with opacity < 1; the automatic idle loop (`data-k-loop`) never highlights them.
- Drawn lines (`.k-vline__cur`, `.k-vig-spark__line`, every `[data-k-draw]`) wipe in left → right (clip-path), never stroke drawing on `non-scaling-stroke`. `pathLength="1"` in the markup does no harm but is no longer needed.
- Details and thresholds: docs/graphic.md "Robustness".

## Do / Don't
- Do: ghost via mask; glyph in focus; skeleton instead of filler text; one cursor per scene.
- Don't: `opacity` on readable text; three equally loud chips without a focus; hard line ends in empty space; texts, names or logos of the reference.
