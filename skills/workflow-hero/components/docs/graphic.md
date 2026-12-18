# Graphic basics (graphic)

The visual language: rebuilt product UI in windows on a gray stage, a workflow canvas of nodes and wires, blobs, cursor, ticker and carousel. Pastel tones (data-tone="1"…"8" → --g-1…--g-8) exist only in here. Every graphic gets data-k-play: then its rows appear one after another when it becomes visible, and its loops run only while it is on screen.

Finer scenes (glyphs, masks, skeleton, cursor click, row bars, arc, gradient, node cluster) are in `docs/vignette.md`, the recipes with measured values in `rules/GRAPHICS.md`.

Load: tokens.css, brand file,,,, (.k-tick), (carousel cards),;. Everything is also in the bundle `components.css` + `components.js`. Icons: `<svg class="k-icon" viewBox="0 0 24 24">` + paths from `icons/<name>.svg` (never draw your own).

## Stage + two app windows (sidebar, rail, rows, bars, cursor)

When: a large product image in the hero or as the one object of a section. Main window offset to the right, second window overlaps at the bottom left. Axes per stage via `style`: `--duo-main-w` (auto ≈ 84 %, 57–84 %), `--duo-main-min-h` (480, 0–480), `--duo-second-w` (55 %, 55–91 %); rules for legal positions in `rules/GRAPHICS.md` §23. Mobile: stacked, sidebar hidden.

```html
<div class="k-stage k-stage--duo" data-k-play>
 <div class="k-window k-mini">
 <div class="k-window__bar"><span class="k-window__dot"></span><span class="k-window__dot"></span><span class="k-window__dot"></span></div>
 <div class="k-window__body k-window__body--side-rail">
 <div class="k-window__side">
 <span class="k-glabel k-glabel--muted"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg>New agent</span>
 <ul class="k-mside">
 <li class="k-mside__group">Sales</li>
 <li class="k-mside__item is-active"><span class="k-gtile" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>Quote assistant</li>
 <li class="k-mside__item"><span class="k-gtile" data-tone="3"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span>Lead research</li>
 <li class="k-mside__group">Service</li>
 <li class="k-mside__item"><span class="k-gtile" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg></span>Ticket sorter</li>
 <li class="k-mside__item"><span class="k-gtile" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg></span>Receipt checker</li>
 </ul>
 </div>
 <div class="k-window__main">
 <span class="k-gtile k-gtile--md" data-tone="2" data-reveal><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
 <p class="k-h3" data-reveal>Quote assistant</p>
 <div class="k-cluster k-gap-1" data-reveal><span class="k-mchip k-mchip--line"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>Inbox</span><span class="k-mchip k-mchip--line"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg>Table</span><span class="k-mchip k-mchip--line">+2</span></div>
 </div>
 <div class="k-window__rail">
 <p class="k-window__h">Tools <span class="k-mchip">4</span></p>
 <ul class="k-mrows">
 <li class="k-mrow"><span class="k-gtile" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span><span class="k-mrow__label">Inbox</span><span class="k-mrow__val"></span><span class="k-mrow__dot"></span></li>
 <li class="k-mrow"><span class="k-gtile" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg></span><span class="k-mrow__label">Table</span><span class="k-mrow__val"></span><span class="k-mrow__dot"></span></li>
 <li class="k-mrow"><span class="k-gtile" data-tone="3"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></span><span class="k-mrow__label">Calendar</span><span class="k-mrow__val"></span><span class="k-mrow__dot"></span></li>
 <li class="k-mrow"><span class="k-gtile" data-tone="4"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span><span class="k-mrow__label">Documents</span><span class="k-mrow__val"></span><span class="k-mrow__dot"></span></li>
 </ul>
 </div>
 </div>
 </div>
 <div class="k-window k-window--soft k-mini">
 <div class="k-window__bar"><span class="k-window__dot"></span><span class="k-window__dot"></span><span class="k-window__dot"></span></div>
 <div class="k-window__split">
 <div class="k-window__section">
 <p class="k-window__h">Runs <span class="k-mrow__sub">last 18 days</span></p>
 <div class="k-mbars" data-tone="1"><span style="--v:34"></span><span style="--v:42"></span><span style="--v:38"></span><span style="--v:55"></span><span style="--v:48"></span><span style="--v:61"></span><span style="--v:58"></span><span style="--v:66"></span><span style="--v:52"></span><span style="--v:70"></span><span style="--v:64"></span><span style="--v:76"></span><span style="--v:72"></span><span style="--v:84" class="is-hi"></span><span style="--v:80" class="is-hi"></span><span style="--v:92" class="is-hi"></span><span style="--v:88" class="is-hi"></span><span style="--v:96" class="is-hi"></span></div>
 <div class="k-maxis"><span>Nov 12</span><span>Nov 21</span><span>Nov 29</span></div>
 </div>
 <div class="k-window__section">
 <p class="k-window__h">Today</p>
 <ul class="k-mrows">
 <li class="k-mrow"><span class="k-gtile" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="m9 15 2 2 4-4"/></svg></span><span class="k-mrow__label">Quotes created</span><span class="k-mrow__val">128</span><span></span></li>
 <li class="k-mrow"><span class="k-gtile" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><span class="k-mrow__label">Requests sorted</span><span class="k-mrow__val">1,284</span><span></span></li>
 <li class="k-mrow"><span class="k-gtile" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span><span class="k-mrow__label">Approvals</span><span class="k-mrow__val">37</span><span></span></li>
 <li class="k-mrow"><span class="k-gtile" data-tone="4"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg></span><span class="k-mrow__label">Time saved</span><span class="k-mrow__val">41 hrs</span><span></span></li>
 </ul>
 </div>
 </div>
 </div>
 <div class="k-cursor" style="--x:66;--y:30"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.037 4.688a.495.495 0 0 1.651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/></svg><span class="k-cursor__label">Mara</span></div>
</div>
```

## Workflow canvas (nodes, ports, wires)

When: explaining workflows: trigger → steps → result. Node center --x/--y and width --w in %; wire from x+w/2 to x−w/2 in viewBox 0–100. data-k-play="steps" makes the nodes appear one after another. Mobile: vertical cha.

```html
<div class="k-flow" data-k-play="steps" data-tone="2">
 <svg class="k-flow__wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <path class="k-flow__wire is-active" d="M23 50 C26 50 26 28 29 28"/>
 <path class="k-flow__wire" d="M23 50 C26 50 26 72 29 72"/>
 <path class="k-flow__wire is-active" d="M51 28 C55.5 28 55.5 50 60 50"/>
 <path class="k-flow__wire" d="M51 72 C55.5 72 55.5 50 60 50"/>
 </svg>
 <div class="k-node k-node--trigger" data-tone="1" style="--x:13;--y:50;--w:20">
 <span class="k-node__port k-node__port--in"></span>
 <span class="k-gtile" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
 <span class="k-node__text"><span class="k-node__title">New request</span><span class="k-node__meta">Inbox · trigger</span></span>

 <span class="k-node__port k-node__port--out"></span>
 </div>
 <div class="k-node is-running" data-tone="2" style="--x:40;--y:28;--w:22">
 <span class="k-node__port k-node__port--in"></span>
 <span class="k-gtile" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/></svg></span>
 <span class="k-node__text"><span class="k-node__title">Understand request</span><span class="k-node__meta">Model · 1.2 s</span></span>
 <span class="k-node__state k-pulse"></span>
 <span class="k-node__port k-node__port--out"></span>
 </div>
 <div class="k-node" data-tone="6" style="--x:40;--y:72;--w:22">
 <span class="k-node__port k-node__port--in"></span>
 <span class="k-gtile" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg></span>
 <span class="k-node__text"><span class="k-node__title">Look up customer</span><span class="k-node__meta">Table · row 128</span></span>
 <span class="k-node__state k-tick"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span>
 <span class="k-node__port k-node__port--out"></span>
 </div>
 <div class="k-node" data-tone="4" style="--x:72;--y:50;--w:24">
 <span class="k-node__port k-node__port--in"></span>
 <span class="k-gtile" data-tone="4"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span>
 <span class="k-node__text"><span class="k-node__title">Draft quote</span><span class="k-node__meta">waiting for approval</span></span>

 <span class="k-node__port k-node__port--out"></span>
 </div>
</div>
```

## Pastel wash `.k-wash`

When (measured, `rules/GRAPHICS.md` §27): on pages that are 960 (or narrower) throughout, behind **all** stages and the closing card – there the stage is a framed image in a reading column (measured product, solution and changelog pages: 9 of 9 stages). Never on 1360 pages: there stages are grid cells and gray (home, company, pricing, customer, comparison pages). One surface per page; the pattern type (T21, T28, T29, T30, derived) does not decide. Built from `--g-*-light` (diagonal bands −14 … −24°, blur 24, light glow at the top right), at rest – no drift. As the first child of the stage/card:

```html
<div class="k-stage k-art-host" data-k-play>
 <div class="k-wash" aria-hidden="true"></div>
 …windows…
</div>
```

Host: the parent of `.k-wash` and `.k-blobs` carries `.k-art-host` (art island: light roles in both modes, `position: relative`, glass button on art). `components.js` adds the class on start where it is missing; for art inserted later call `kGrafik.hosts(scope)`. Never write `:has(>.k-wash)` or similar with an open subject: it restyles the whole page on every DOM insertion.

Rule (applies by function, not by pattern type): gradients and soft color surfaces only with the technique of the measured reference and only per the page rule above. Your own pastel image may replace the wash (`img` cover, radius of the surface).

## Blob background with readable labels

When: only where the measured reference shows round, soft color surfaces in the same pattern type (stages and cards of the measured reference carry a pastel image → `.k-wash`). Three blurred pastel surfaces drift in 8 s; labels lie opaquely on top.

```html
<div class="k-stage k-art-host" data-k-play style="min-height:240px">
 <div class="k-blobs"><span></span><span></span><span></span></div>
 <span class="k-glabel k-glabel--float" style="--x:12;--y:24"><span class="k-glabel__dot" data-tone="2"></span>Request understood</span>
 <span class="k-glabel k-glabel--float" style="--x:46;--y:52;animation-delay:-1.4s"><span class="k-glabel__dot" data-tone="6"></span>Customer found</span>
 <span class="k-glabel k-glabel--dark k-glabel--float" style="--x:70;--y:22;animation-delay:-2.8s">Quote ready</span>
</div>
```

## Icon ticker

When: a small row above a hero title (hero T1) and above the closing title (T16) – the measured reference uses the same group in both places, nowhere else. Window 128 × 32, four slots of 28 (gap 6): edge | full | full | edge. Every `--ticker-step` (900 ms) everything moves one slot to the left (500 ms `--ease-shift`): the track glides, the left edge slot shrinks to 0, the middle becomes an edge (6/11, rotates to its base rotation × 0.826), the right edge grows to 1 and straightens up, a new one grows from 0 on the right. Origin always toward the center, no opacity, no blinking; after one round the track jumps back invisibly ( doubles the content). Content: 6–8 own soft glyphs (`.k-glyph`: filled, corners rounded in the path, no stroke, tone via `data-tone`). Reduced motion: stands in the rest state. Logo marquees:.k-marquee.

```html
<div class="k-ticker" data-k-play aria-hidden="true">
 <div class="k-ticker__track">
 <span class="k-ticker__slot" data-tone="4"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M10.2 6.7Q12 3.5 13.8 6.7L19.2 16.3Q21 19.5 17.4 19.5L6.6 19.5Q3 19.5 4.8 16.3z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="5"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 1 1 0-17z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="3"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M8.5 4h7A4.5 4.5 0 0 1 20 8.5v7a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 15.5v-7A4.5 4.5 0 0 1 8.5 4z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="6"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M10.1 4.4Q12 2.5 13.9 4.4L19.6 10.1Q21.5 12 19.6 13.9L13.9 19.6Q12 21.5 10.1 19.6L4.4 13.9Q2.5 12 4.4 10.1z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="2"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M11 3.5h2a2 2 0 0 1 2 2V9h3.5a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H15v3.5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V15H5.5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2H9V5.5a2 2 0 0 1 2-2z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="7"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M3.5 17a8.5 8.5 0 0 1 17 0 2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="1"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M10.51 4.26Q12 3.4 13.49 4.26L17.96 6.84Q19.45 7.7 19.45 9.42L19.45 14.58Q19.45 16.3 17.96 17.16L13.49 19.74Q12 20.6 10.51 19.74L6.04 17.16Q4.55 16.3 4.55 14.58L4.55 9.42Q4.55 7.7 6.04 6.84z"/></svg></span></span>
 <span class="k-ticker__slot" data-tone="8"><span class="k-ticker__turn"><svg class="k-glyph" viewBox="0 0 24 24" focusable="false"><path d="M11.36 4.61Q12 3 12.64 4.61L13.91 7.84Q14.55 9.45 16.16 10.09L19.39 11.36Q21 12 19.39 12.64L16.16 13.91Q14.55 14.55 13.91 16.16L12.64 19.39Q12 21 11.36 19.39L10.09 16.16Q9.45 14.55 7.84 13.91L4.61 12.64Q3 12 4.61 11.36L7.84 10.09Q9.45 9.45 10.09 7.84z"/></svg></span></span>
 </div>
</div>
```

## Status: pulse, shimmer, readable labels

When: states in mocks: running (pulse), working (shimmer), done (checkmark). Labels opaque, 13 px – only inside a graphic (stage, window, canvas); outside it, the role label 12/500 applies.

```html
<div class="k-stage k-cluster k-gap-3" data-k-play>
 <span class="k-glabel"><span class="k-pulse"></span>Running</span>
 <span class="k-glabel"><span class="k-shimmer">Agent is working …</span></span>
 <span class="k-glabel"><span class="k-tick"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span>Done</span>
 <span class="k-glabel k-glabel--muted"><span class="k-glabel__dot" data-tone="4"></span>Waiting for approval</span>
 <span class="k-glabel k-glabel--dark">New</span>
</div>
```

## Carousel (step 500 ms)

When: many equal-ranking cards in a row. Arrows on the right in the head move by one card (500 ms `--ease-shift`, measured); every rest position starts at a card (no clamping to "end flush"). From tablet up draggable with mouse/pen/finger: the track follows 1: 1 (transform only), damped at the ends, snaps with the same step; a drag never triggers a click. Pattern extras: arrow keys, trackpad swipe, focus brings hidden cards into view. Mobile: native swipe with snapping.

```html
<div class="k-head-block k-carousel" data-k-carousel>
 <div class="k-head-row">
 <div class="k-head"><p class="k-head__eyebrow k-eyebrow">Templates</p><h2 class="k-head__title k-h2">Ready-made workflows to start</h2></div>
 <div class="k-head-row__aside">
 <button class="k-icon-btn" type="button" data-k-prev aria-label="Previous card"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button>
 <button class="k-icon-btn" type="button" data-k-next aria-label="Next card"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
 </div>
 </div>
 <div class="k-carousel__viewport">
 <div class="k-carousel__track">
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Answer requests</h3>
 <p class="k-card__text">Reply drafts from knowledge and history.</p>
 </div>
 </article>
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Check receipts</h3>
 <p class="k-card__text">Match invoices against orders.</p>
 </div>
 </article>
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Schedule meetings</h3>
 <p class="k-card__text">Send proposals, record acceptances.</p>
 </div>
 </article>
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Research leads</h3>
 <p class="k-card__text">Company profiles from public sources.</p>
 </div>
 </article>
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Fill reports</h3>
 <p class="k-card__text">Collect numbers and update tables.</p>
 </div>
 </article>
 </div>
 </div>
</div>
```

## Motion

Mock rows: opacity 0 → 1, y 8 → 0, blur 2 → 0 in 300 ms (.22,1,.36,1), 40 ms offset, once; step sequence 350 ms, 300 ms apart; blobs 8 s, cursor 7.2/9.6/11.4 s, pulse 2 s, active wire `.k-flow__wire.is-active` flows (dash 5, 500 ms linear – measured on the reference), ticker step 500 ms (.77,0,.175,1) every 900 ms (slots scale/rotate simultaneously), carousel 500 ms (.77,0,.175,1); everything pauses outside the viewport and stands still with reduced motion.

## Robustness

What you can rely on when building:
- **Container-robust:** `.k-flow`, `.k-stage--duo`, `.k-window` and `.k-carousel` adapt to their OWN width ( sets `.is-kompakt` / `.is-schmal` (compact / narrow) via ResizeObserver), not to the viewport width. In a 340 px card or tab stage they show the same compact form as on mobile: workflow as a vertical cha, two windows stacked (below 600), window single-column (below 480) or without rail (below 800), carousel 2.15 cards (below 900) or native swipe (below 600). Thresholds = where the wide layout breaks, not device classes.
- **Redraw on show:** measured parts (ticker, carousel, two-window reserve, marquee, T13 distributor) never measure while hidden (width 0) and recalculate as soon as they get a size. When a tab panel or accordion entry opens (`k:change`), the entrance of its graphics replays (`window.kGrafik.replay(panel)` for custom toggles).
- **`[data-ueberlapp]`** (overlapping): on a group whose parts lie on top of each other (or on the overlapping part itself). Its `[data-reveal]` parts enter with the same timing, but opaquely: a wipe from below (clip-path), never opacity < 1 – otherwise what lies behind shows through. Automatic for `.k-avatar-group`, the front window of `.k-stage--duo`, `.k-vpill--float`, `.k-glabel--float`, `.k-stage__frei`, `.k-vig-activity`, `.k-vcard`. Loops on such parts only via scale/ring/brightness.
- **`[data-k-draw]`:** on an SVG path/polyline or on the whole `<svg>`: the line wipes in left → right on entrance, one continuous stroke without a stop. Never `stroke-dasharray` drawing on `vector-effect: non-scaling-stroke` (it turns dashed); stroke drawing only with `pathLength="1"` on scaling lines. Flowing dash patterns (active wire, route) remain intended.
- **Marquee seamless at any width:** the set is repeated until one copy ≥ strip; it runs by exactly one copy width; wider → rebuilt.
- **Scroll containers:** every horizontally scrolling container sets `overflow-y: hidden` (tab bars only inside `.k-tabs-scroll`).

## Derived / measured

Measured: stage #f6f6f9 radius 8 with line, window radius 8 with --shadow-floating, title bar 36 with three dots, second window offset and overlapping; reveal values, curves and loops. Derived: workflow canvas (nodes in window style, ports 8, wires 1.5 in line color 30 %, active wire in tone with a 2 s pulse of the stroke opacity), label size 13 (measured 9–12 ⚑), tone color mixed 60 % toward ink for ≥ 4.5:1.

## Do / Don't

- Do: exactly one product piece per graphic and at most one loop (blob, cursor or pulse).
- Do: states are not a data series. Status dot `.k-mrow__dot` and pulse `.k-pulse` take `data-state` (ok = default, also running/live · warn · fail · info · done), never `data-tone`. Cursor, click wave, the marked/new/current row or cell and the chosen tab take `--sel`/`--sel-bg` (primary family) and ignore `data-tone`. Active wire / running node: fall back to `--sel`; `data-tone` only to repeat the family of the node.
- Do: real data in mocks (names, numbers, times) – empty rows look empty.
- Do: labels ≥ 13 px on an opaque surface (.k-glabel,.k-mrow), contrast ≥ 4.5:1.
- Don't: reveal on headings, text or whole cards – only the inner parts of graphics.
- Don't: pastel as page or card surface; blobs only in stages and media frames.
- Don't: draw icons or rebuild third-party product screens; insert Lucide paths.

## Free space on the stage `.k-stage__frei` and map/route `.k-vmap`
- **`.k-stage__frei`** (free): position your own element absolutely directly on `.k-stage` (otherwise the stage forces every child to `position: relative`). Position via `--k-frei-top/-right/-bottom/-left` with tokens (e.g. `var(--stage-pad)`). Never covers content of the main window. `.k-vpill--float` and `.k-vcursor` are also exempt (stay absolute, also in `.k-card__media`).
- **Two windows:** measures the front window (`--k-duo-h`) and reserves space at the bottom of the main window – the front window never lies on rows. Mobile: stacked, gap `--g-stack`.
- **Map `.k-vmap`** (SVG): `.k-vmap__road` / `.k-vmap__minor` (calm, `--map-road-w` / `--map-road-minor-w`), `.k-vmap__route` (tone, `--map-route-w`, flows = idle loop), `.k-vmap__place` (circle, radius from `--map-place`, pulses).

```html
<svg class="k-vmap" viewBox="0 0 320 180" aria-hidden="true">
 <path class="k-vmap__road" d="M0 120 H320"/><path class="k-vmap__minor" d="M90 0 V180"/>
 <path class="k-vmap__route" d="M20 120 H90 V40 H260"/><circle class="k-vmap__place" cx="260" cy="40" r="6"/>
</svg>
```
