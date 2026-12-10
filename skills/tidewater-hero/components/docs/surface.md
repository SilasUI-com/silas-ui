# Surface – sunken slab, dark band, hairline card, testimonial, closing pair

Depth on the light page comes from tone steps and hairlines, never shadows.

`@replaces: grey section background, dark feature band, card, testimonial block, final CTA block`

## When to use / not for
| Class | When |
|---|---|
| `.k-slab` (`--docked`) | full-bleed sunken tone; `--docked` tucks under the stage above it (key features, value rows) |
| `.k-slab--card` | rounded inset slab (model/integration strip) |
| `.k-slab__rule` | each block inside a slab starts with a hairline + dot label |
| `.k-band` | one per page: label top-left, head top of row 2 left (4 columns), body right; light in dark mode |
| `.k-card` (`--link`, `--page`) | hairline white card; link cards change tone on hover (no lift) |
| `.k-quote` | label column left, white quote card right (sub-1 quote, company logo mark or portrait, name, mono role) |
| `.k-close` | closing pair: `.k-tile-dark` (5 columns) + second tile (7 columns) |
| not for | a second dark band on the same page; shadows on cards |

## Copy-paste HTML
```html
<div class="k-band">
 <div class="k-band__head"><span class="k-label">Why teams switch</span><h2 class="k-h2">Work that finishes overnight</h2></div>
 <div class="k-band__body"><div class="k-feats"></div></div>
</div>
<div class="k-quote"><span class="k-label k-quote__label">Customer story</span>
 <figure class="k-quote__card"><span class="k-quote__mark k-demo-logo t-a" data-k-mark="m5" role="img" aria-label="Mirelo (placeholder logo)"><svg …/></span><blockquote class="k-quote__text">“…”</blockquote>
 <figcaption class="k-quote__who"><span class="k-quote__name">Name</span><span class="k-quote__role">Role, Company</span></figcaption></figure></div>
<div class="k-card"><div class="k-card__top"><span class="k-label k-label--plain">Guide</span><span class="k-small">6 min</span></div><p class="k-title">Title</p><p class="k-body">Text</p></div>
```

## Do / Don't
- Do keep the band's label → head gap at one section step (`--section-y`).
- Do put the quoted company's logo mark (svg only) in `.k-quote__mark`, or for a person without a company their portrait: `<span class="k-quote__mark k-ava"><img src="…/components/images/avatar/x.webp" width="40" height="40" alt="" data-k-laden></span>` (skeleton tone, fade-). Demo pages use the demo logos (`components/logos/`, never twice on one page) and portraits (`components/images/avatar/`); no monograms, no grey boxes.
- Don't put a stage inside the band; the band carries icons and text only.
