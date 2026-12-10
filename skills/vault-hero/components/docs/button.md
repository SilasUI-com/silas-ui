# Components · button

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Buttons

Every control is a pill. Colour changes in 200 ms; the arrow knob fills, nothing moves.

### Primary · 32

```html
<div class="k-cluster">
 <a class="k-btn k-btn--primary" href="#">Book a meeting</a>
 <a class="k-btn k-btn--primary" href="#" aria-disabled="true">Disabled</a>
</div>
```

### Primary large · 44 / Outline

```html
<div class="k-cluster">
 <a class="k-btn k-btn--primary k-btn--lg" href="#">First meeting</a>
 <a class="k-btn k-btn--outline k-btn--lg" href="#">Log in</a>
</div>
```

### Text CTA with arrow knob

```html
<div class="k-cluster">
 <a class="k-cta" href="#">
 Book a meeting
 <span class="k-knob">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </span>
 </a>
 <a class="k-cta k-cta--muted" href="#">
 See pricing
 <span class="k-knob">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </span>
 </a>
</div>
```

### Round · 40 (carousel, close)

```html
<div class="k-cluster">
 <button class="k-iconbtn" type="button" aria-label="Previous quote" disabled>
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m15 18-6-6 6-6" />
 </svg>
 </button>
 <button class="k-iconbtn" type="button" aria-label="Next quote">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m9 18 6-6-6-6" />
 </svg>
 </button>
 <button class="k-iconbtn" type="button" aria-label="Close">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M18 6 6 18" />
 <path d="m6 6 12 12" />
 </svg>
 </button>
</div>
```

### Links: footer / quiet / inline

```html
<div class="k-stack">
 <a class="k-link k-body k-strong" href="#">Services</a>
 <a class="k-link k-link--muted k-body k-strong" href="#">Contact</a>
 <p class="k-body">
 Details are in the
 <a class="k-inline-link" href="#">gifting fact sheet</a>
.
 </p>
</div>
```

### States (app build): pressed, loading, destructive

```html
<button class="k-btn k-btn--primary" type="submit">Save changes</button> 
<button class="k-btn k-btn--outline" type="button" aria-busy="true">Sending test mail</button> 
<button class="k-btn k-btn--gefahr" type="button">Pause shop</button> 
<button class="k-btn k-btn--gefahr" type="button" disabled>Close shop</button> 
```
