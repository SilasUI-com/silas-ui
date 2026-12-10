# disclosure – Vertical tabs, accordion, slider with pager

Vertical tab list (280 wide): hairline between items, the active one shows its description, the stage beside it shows its panel. Accordion for FAQs and the phone form. Slider (3+ items): three fixed slots – active 720 (quote 26/34), neighbours 640 at 45 % (quote 22/30); every card in the row equally tall and the stage as tall as the longest quote, so nothing jumps. A move crossfades the whole row: old out with 48 px shift, new in from 48 px, 500 ms signature curve, simultaneous (measured live). Width and type size belong to the slot and never animate; click a neighbour to bring it to the centre; counter switches at once; pager 36 + counter. No autoplay. Tab stage: old panel out 200 ms (y -6) while the new one comes in 350 ms (y 10) – no gap.

CSS. `@replaces` own tab/accordion markup, `details`.

## When to use
| Class | When |
|---|---|
| `.k-vtabs` (`role="tablist"`) | several topics, one shown at a time on a stage beside the list |
| `.k-accordion` | FAQ; the phone form of a vertical tab list; `data-einzeln` keeps one open |
| `.k-slider` + `.k-pager` | equal items (quotes, stories) with one in focus; 1 item → no pager (CSS) |

## Copy-paste HTML
**Vertical tabs + panels**
```html
<div style="display:grid;grid-template-columns:minmax(0,280px) 1fr;gap:var(--sp-8)">
 <div class="k-vtabs" role="tablist" aria-label="Areas">
 <button class="k-vtab" role="tab" id="vt1" aria-selected="true" aria-controls="vp1"><span class="k-vtab__title">Supplier payments</span><span class="k-vtab__desc"><span>Chase missing approvals, match invoices to orders and release payment runs on time.</span></span></button>
 <button class="k-vtab" role="tab" id="vt2" aria-selected="false" tabindex="-1" aria-controls="vp2"><span class="k-vtab__title">Refund handling</span><span class="k-vtab__desc"><span>Check eligibility, issue the refund and tell the customer when it lands.</span></span></button>
 <button class="k-vtab" role="tab" id="vt3" aria-selected="false" tabindex="-1" aria-controls="vp3"><span class="k-vtab__title">Month-end close</span><span class="k-vtab__desc"><span>Clear open items so the books close without a backlog.</span></span></button>
 </div>
 <div>
 <div class="k-tabpanel" role="tabpanel" id="vp1" aria-labelledby="vt1"><p class="k-body">Panel 1: the stage shows one graphic per tab.</p></div>
 <div class="k-tabpanel" role="tabpanel" id="vp2" aria-labelledby="vt2" hidden><p class="k-body">Panel 2: a different graphic, never the same picture twice.</p></div>
 <div class="k-tabpanel" role="tabpanel" id="vp3" aria-labelledby="vt3" hidden><p class="k-body">Panel 3: switching morphs (fade, 4 px, blur 2).</p></div>
 </div>
</div>
```

**Accordion**
```html
<ul class="k-accordion" data-einzeln>
 <li class="k-accordion__item is-open"><button class="k-accordion__btn" type="button" aria-expanded="true">Can agents move money? <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="k-accordion__panel"><div><p class="k-accordion__body">Only within the limits you set. Anything above a limit waits for a named approver.</p></div></div></li>
 <li class="k-accordion__item"><button class="k-accordion__btn" type="button" aria-expanded="false">Where is our data stored? <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="k-accordion__panel"><div><p class="k-accordion__body">In the region you choose, encrypted at rest and in transit.</p></div></div></li>
 <li class="k-accordion__item"><button class="k-accordion__btn" type="button" aria-expanded="false">How long does setup take? <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="k-accordion__panel"><div><p class="k-accordion__body">Most teams connect their first system in a week.</p></div></div></li>
</ul>
```

**Slider + pager**
```html
<div><div class="k-slider" tabindex="0" aria-roledescription="carousel" style="--slide-w:260px;--slide-w-active:300px">
 <div class="k-slider__track">
 <article class="k-slide is-active"><div class="k-card k-card--quote"><p class="k-card__quote">“The queue we dreaded on Mondays is gone.”</p><div class="k-person"><span class="k-person__ph" aria-hidden="true"></span><div class="k-person__text"><p class="k-person__name">Ana Vries</p><p class="k-person__role">Head of Operations</p></div></div></div></article>
 <article class="k-slide"><div class="k-card k-card--quote"><p class="k-card__quote">“Every exception now arrives with its evidence.”</p><div class="k-person"><span class="k-person__ph" aria-hidden="true"></span><div class="k-person__text"><p class="k-person__name">Tomás Ortega</p><p class="k-person__role">Finance Lead</p></div></div></div></article>
 <article class="k-slide"><div class="k-card k-card--quote"><p class="k-card__quote">“Approvals take minutes instead of days.”</p><div class="k-person"><span class="k-person__ph" aria-hidden="true"></span><div class="k-person__text"><p class="k-person__name">Lena Marsh</p><p class="k-person__role">Controller</p></div></div></div></article>
 </div></div>
 <div class="k-pager"><button class="k-icon-btn" type="button" aria-label="Previous"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button><p class="k-counter">01 / 03</p><button class="k-icon-btn" type="button" aria-label="Next"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button></div>
</div>
```

## Do / Don't
- Do: every panel shows a different graphic.
- Do: switch through the morph helper (components.js), never a hard swap.
- Don't: autoplay or progress bars (the source has neither).
- Don't: pill tabs – the source's tab language is the vertical list.
