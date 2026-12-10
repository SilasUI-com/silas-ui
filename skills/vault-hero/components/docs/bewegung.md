# Components · bewegung

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Motion

Signature: the headline rises word by word on a spring, lead and button follow. On scroll: a 16 px rise in 400 ms.

### Word-by-word rise + follow-up parts

```html
<h3 class="k-d3" data-k-woerter>Clarity for every number</h3>
<p class="k-lead k-muted" data-k-folge="1">The lead follows after 520 ms.</p>
<div data-k-folge="2">
 <a class="k-cta" href="#">
 Book a meeting
 <span class="k-knob">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </span>
 </a>
</div>
```

### Scroll rise, siblings staggered by 80 ms

```html
<div class="k-tile" data-k-reveal></div>
<div class="k-tile" data-k-reveal></div>
<div class="k-tile" data-k-reveal></div>
```
