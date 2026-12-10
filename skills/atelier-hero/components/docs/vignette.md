# vignette – Vignettes (finished scenes)

V1 cluster (dark panel on full-strength art) · V2 ledger (white card on dimmed art) · V3 case (case card, swatches, stat strip) · V4 step terminal (see card) · V5 scope terminal (see card) · V6 flow (see graphic) · V7 board (end state of the scene). Recipes: rules/GRAPHICS.md.

CSS. `@replaces` new hand-made scenes.

## When to use
| Class | When |
|---|---|
| `.k-vig-cluster` | a person and an agent working on one item (hero on dark) |
| `.k-vig-ledger` | a list of records being checked (hero, light card on dimmed art) |
| `.k-vig-case` | one case followed to its result, with outcome figures |
| `.k-vig-board` | many loose items organised into one board; still form of T9 |

## Copy-paste HTML
**V1 cluster**
```html
<div class="k-art k-vig-cluster" data-art="verlauf" data-tone="1" data-grafik data-k-play><div class="k-vig-cluster__group k-mini k-on-dark" data-reveal="rise"><span class="k-namechip">Ines Duarte<small>AP lead</small></span><div class="k-darkpanel"><div class="k-darkpanel__body"><div class="k-days" style="--n:5"><span class="k-days__day is-done">Mon<span class="k-days__track"></span></span><span class="k-days__day is-done">Tue<span class="k-days__track"></span></span><span class="k-days__day is-now">Wed<span class="k-days__track"></span></span><span class="k-days__day">Thu<span class="k-days__track"></span></span><span class="k-days__day">Fri<span class="k-days__track"></span></span></div></div><div class="k-darkpanel__foot" data-k-loop><span class="k-dots"><i></i><i></i><i></i></span>Reading reply<span class="is-accent">Due 2d</span></div></div></div></div>
```

**V2 ledger**
```html
<div class="k-art k-vig-ledger" data-art="verlauf" data-verlauf="tiefe" data-tone="3" data-dim data-grafik data-k-play><div class="k-vig-ledger__group k-mini"><p class="k-tag k-on-dark" data-reveal="rise"><span class="k-tag__box"></span>Batch 49 · 5 Dec</p><div class="k-mockcard">
 <div class="k-mockcard__head"><p class="k-mockcard__title">Supplier invoices · week 49</p><p class="k-mockcard__meta">412 lines</p></div>
 <ul class="k-mockcard__rows">
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3307</span><span class="k-mrow__amt">€1,860.00</span><span class="k-status k-status--success">Paid</span></li>
 <li class="k-mrow is-flag" data-reveal="rise"><span class="k-mrow__ref">INV-3311</span><span class="k-mrow__amt">€74.90</span><span class="k-status k-status--danger">VAT missing</span></li>
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3318</span><span class="k-mrow__amt">€2,415.30</span><span class="k-status k-status--success">Paid</span></li>
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3320</span><span class="k-mrow__amt">€508.00</span><span class="k-status">Due Fri</span></li>
 <li class="k-mrow is-flag" data-reveal="rise"><span class="k-mrow__ref">INV-3324</span><span class="k-mrow__amt">€96.40</span><span class="k-status k-status--danger">Billed twice</span></li>
 </ul>
</div><p class="k-vig-ledger__sum" data-reveal="rise"><span><b>407</b> matched</span><span>5 under review</span></p></div></div>
```

**V3 case**
```html
<div class="k-vig-case" data-grafik data-k-play><div class="k-art k-art--swatch" data-art="verlauf" data-tone="1"></div><div class="k-art k-art--swatch" data-art="verlauf" data-verlauf="licht" data-tone="1" data-seed="4"></div><div class="k-vig-case__group k-mini"><p class="k-tag" data-reveal><span class="k-tag__box"></span>Refund · RF-2210</p><div class="k-mockcard k-mockcard--sm" data-reveal><div class="k-mockcard__head"><p class="k-mockcard__title">Refund · €64.20</p><p class="k-mockcard__meta">Open 1d</p></div><ol class="k-feed"><li class="k-feed__item"><span class="k-feed__dot k-feed__dot--success"></span><div class="k-feed__body"><p class="k-feed__title">Order found</p><p class="k-feed__sub">Charged twice on 3 Dec</p></div></li><li class="k-feed__item"><span class="k-feed__dot k-feed__dot--accent"></span><div class="k-feed__body"><p class="k-feed__title">Refund requested</p><p class="k-feed__sub">Waiting for processor</p></div></li><li class="k-feed__item"><span class="k-feed__dot"></span><div class="k-feed__body"><p class="k-feed__title">Customer told</p><p class="k-feed__sub">Email drafted</p></div></li></ol></div></div><dl class="k-stattiles k-stattiles--card k-mini" data-reveal><div class="k-stattile"><dt class="k-stattile__label">open</dt><dd class="k-stattile__value">23</dd></div><div class="k-stattile"><dt class="k-stattile__label">in SLA</dt><dd class="k-stattile__value">97%</dd></div><div class="k-stattile"><dt class="k-stattile__label">proven</dt><dd class="k-stattile__value">100%</dd></div></dl></div>
```

**V7 board (still)**
```html
<div class="k-stage k-on-dark" data-grafik data-k-play style="background:var(--dark-deep)"><div class="k-vig-board"><div class="k-frag" data-reveal><p class="k-frag__tag">Ticket 5512</p><p class="k-frag__text">“Refund from last week not arrived.”</p></div><div class="k-frag k-frag--light"><p class="k-frag__tag">Ledger · batch 49</p><p class="k-frag__mono is-accent">INV-3311 €74.90 ?</p></div><div class="k-frag"><p class="k-frag__tag">Due</p><p class="k-frag__mono">1d 6h left</p><span class="k-frag__track"><span></span></span></div><div class="k-frag is-closed"><p class="k-frag__tag">Case closed · RF-2210</p><p class="k-frag__text">€64.20 refunded, customer told, evidence attached.</p></div></div></div>
```

## Do / Don't
- Do: swap content, keep the layering (art → card → strip).
- Do: every vignette has `data-grafik` + `data-k-play` and reveals its rows.
- Don't: copy the demo content; write the brief's own records.
- Don't: two vignettes of the same kind next to each other.
