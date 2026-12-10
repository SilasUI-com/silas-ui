# Figures (figure)

Metric in mono 400, metric row, delta, price with unit and note on one baseline, before → after. Digits are always equal width.

Load: tokens.css, brand file,,. Everything is also in the bundle `components.css` + `components.js`. Icons: `<svg class="k-icon" viewBox="0 0 24 24">` + paths from `icons/<name>.svg` (never draw your own).

## Metric (label above the number)

When: head row with 1–2 metrics next to an H2.

Number setting: **always wrap the decimal separator in `<span class="k-stat__sep">.</span>`** – otherwise it takes a full mono cell and reads like "97. 4". Thousands separators stay full cells (measured "346,301+"). Unit `.k-stat__unit` 4 next to the number. In a card graphic, what follows (chips, bars, list) keeps a 24 gap (`.k-card__visual >.k-stat + *`).

```html
<div class="k-stat"><p class="k-stat__label">Runs per month</p><p class="k-stat__value">4<span class="k-stat__sep">.</span>8M</p></div>
```

## Metric row with dividers

When: 2–4 numbers side by side. Mobile 2 × 2.

```html
<div class="k-stat-row k-stat-row--lines">
 <div class="k-stat"><p class="k-stat__label">Teams</p><p class="k-stat__value">12,400</p></div>
 <div class="k-stat"><p class="k-stat__label">Hours saved</p><p class="k-stat__value">380k</p></div>
 <div class="k-stat"><p class="k-stat__label">Success rate</p><p class="k-stat__value">99<span class="k-stat__sep">.</span>2<span class="k-stat__unit">%</span></p></div>
</div>
```

## Metric tiles

When: numbers as tiles on a gray surface (grid 12).

```html
<div class="k-stat-row k-stat-row--tiles">
 <div class="k-stat"><p class="k-stat__label">Response time</p><p class="k-stat__value">4<span class="k-stat__unit">min</span></p></div>
 <div class="k-stat"><p class="k-stat__label">Tickets per day</p><p class="k-stat__value">1,870</p></div>
 <div class="k-stat"><p class="k-stat__label">Solved automatically</p><p class="k-stat__value">64<span class="k-stat__unit">%</span></p></div>
</div>
```

## Metric below the quote (label below)

When: in quote cells and case cards. Mono 36, label 14 below.

```html
<div class="k-stat k-stat--sm k-stat--below"><p class="k-stat__value">+€1.5M</p><p class="k-stat__label">more revenue in 3 months</p></div>
```

## Delta (better · worse · same)

When: change next to a number or in mocks.

```html
<div class="k-cluster">
 <span class="k-delta k-delta--up"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>+12.4 %</span>
 <span class="k-delta k-delta--down"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/></svg>−3.1 %</span>
 <span class="k-delta k-delta--flat"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg>±0 %</span>
</div>
```

## Price + unit + note (one baseline)

When: pricing cards, plan head (compact), custom prices (text).

```html
<div class="k-stack">
 <p class="k-price k-price--lg"><span class="k-price__amount">€39</span><span class="k-price__unit">/ month</span><span class="k-price__note">billed yearly</span></p>
 <p class="k-price"><span class="k-price__amount">€0.02</span><span class="k-price__unit">per run</span><span class="k-price__note">from 20,000 runs</span></p>
 <p class="k-price k-price--text"><span class="k-price__amount">Custom</span><span class="k-price__unit">for companies</span></p>
 <p class="k-price k-price--compact"><span class="k-price__amount">€39 / month</span></p>
</div>
```

## Before → after

When: effect of a change in case cards or next to graphics.

```html
<div class="k-cluster k-gap-12">
 <p class="k-change"><span class="k-change__before">5 days</span><span class="k-change__arrow"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span><span class="k-change__after">4 hrs</span><span class="k-change__label">to a finished quote</span></p>
 <p class="k-change"><span class="k-change__before">38 %</span><span class="k-change__arrow"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span><span class="k-change__after">91 %</span><span class="k-change__label">tickets solved the same day</span></p>
</div>
```

## Motion

None: numbers stand immediately, no counting up.

## Derived / measured

Measured: metric mono 60/300 (kit: 400) (mobile 40), label 12 muted above, gap 8; in a quote mono 36/300 + label 14 below; price in the plan head 14 muted. Derived: delta pill (status text colors ≥ 4.5:1 on a 10 % tint), large price in mono, before → after (both mono 36/300, before muted and struck through).

## Do / Don't

- Do: real numbers with units; one notation per page, matching the page language (English: 1,284 · 99.2 %).
- Do: price, unit and note in one.k-price – then they sit on one baseline.
- Don't: count numbers up or fade them.
- Don't: set the mono metric in bold or in 300; the kit uses 400 (weights only 400/500/600).
- Don't: more than 4 metrics in a row.
