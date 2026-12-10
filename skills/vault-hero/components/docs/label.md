# Components · label

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Labels

No capitals, no letter-spaced kickers: the voice stays a quiet grotesque, a short dash as the separator. Pills, chips and status hug their content in any parent grid, in graphics too – good: a chip as wide as its word; bad: a chip stretched to the column width.

### Eyebrow above a page head

```html
<p class="k-eyebrow">Services at a glance</p>
```

### Meta line

```html
<p class="k-meta">
 <span>Tax law</span>
 <span>12 March</span>
 <span>6 min</span>
</p>
```

### Chips

```html
<div class="k-cluster">
 <span class="k-chip">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
 <path d="M14 2v4a2 2 0 0 0 2 2h4" />
 </svg>
 Balance sheet 2025
 </span>
 <span class="k-chip k-chip--quiet">Payroll</span>
 <button class="k-chip" type="button" aria-pressed="true">Succession</button>
</div>
```

### Status (secondary colours)

```html
<div class="k-cluster">
 <span class="k-status k-status--ok">Submitted</span>
 <span class="k-status k-status--neg">Deadline missed</span>
 <span class="k-status k-status--info">Under review</span>
 <span class="k-status k-status--neutral">Draft</span>
</div>
```

### Figures with a sign

```html
<p class="k-body">
 <span class="k-figure-pos">+4.2%</span>
 ·
 <span class="k-figure-neg">−1.8%</span>
</p>
```

### Announcement bar · on the page / on the band

```html
<div class="k-announce">
 <a href="#">
 New office hours from January
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </a>
 <button class="k-announce__close" type="button" aria-label="Close">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M18 6 6 18" />
 <path d="m6 6 12 12" />
 </svg>
 </button>
</div>
<div class="k-announce k-announce--band">
 <a href="#">
 New office hours from January
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </a>
 <button class="k-announce__close" type="button" aria-label="Close">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M18 6 6 18" />
 <path d="m6 6 12 12" />
 </svg>
 </button>
</div>
```
