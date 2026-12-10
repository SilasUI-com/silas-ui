# Components · basis

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Base · Type

A light serif for statements, a calm grotesque for titles and text. Every size with negative tracking.

### Hero · 160 / 0.79 · 360

```html
<p class="k-hero">Clarity for your wealth</p>
```

### D3 · 72 · Page head

```html
<p class="k-d3">Taxes that think ahead</p>
```

### D1 · 56 · Section head

```html
<p class="k-d1">Advice with fixed deadlines</p>
```

### Quote · 32 / 1.3

```html
<p class="k-quote">“Since we switched, our year-end accounts arrive two weeks earlier.”</p>
```

### Figure · Grotesque 120 · 480

```html
<p class="k-stat">
 48
 <sup>+</sup>
</p>
```

### Title T1 · 28 · 480 / T0 · 24

```html
<p class="k-t1">Year-end accounts without rework</p>
<p class="k-t0">Ongoing bookkeeping</p>
```

### Lead · 20 / Text · 16 / Small · 12

```html
<p class="k-lead k-measure-lead">One team for tax, accounts and succession that knows your numbers.</p>
<p class="k-body k-muted k-measure">We handle bookkeeping, payroll and year-end, and call you before a deadline gets tight.</p>
<p class="k-small k-muted">As of 6 December</p>
```

## Base · Surfaces and band

White page, warm tile, a hairline between sections, a deep green band of fine paper in window light.

### --page

```html
```

### --surface-subtle (tile)

```html
<div class="k-tile"></div>
```

### --surface-hover

```html
<div style="height:96px;border-radius:var(--r);background:var(--surface-hover)"></div>
```

### --card (raised)

```html
<div class="k-raised" style="height:96px;border-radius:var(--r);box-shadow:var(--shadow-pop)"></div>
```

### Art surface (band E with art colours, same in both modes) · only under text, e.g. a story card; a photo slot takes the placeholder of its media type

```html
<div class="k-kunstflaeche"></div>
```

### Hairline between sections

```html
<p class="k-body">Section A</p>
<hr class="k-rule">
<p class="k-body">Section B</p>
```
