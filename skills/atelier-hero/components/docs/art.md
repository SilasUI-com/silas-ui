# art – Art slot, photo, video

The slot behind a mock: `data-art="bild"` takes the user's image, `"verlauf"` (default fallback) paints soft light on a material from the brand tones – eased linear ramps as the base plus one organic light field (an SVG alpha mask of displaced, blurred shapes filled with the tokens: light top left, shadow bottom right, no circles, no bright centre), fine gra, and a slow drift of the field as idle loop (runs only while visible and not hovered, still under reduced motion), `"flach"` is a plain surface. `data-dim` dims the art over the dark base so a light mock reads. The source art is never shipped.

CSS. `@replaces` background images in page CSS.

## When to use
| Class | When |
|---|---|
| `.k-art` `data-art="bild"` | the user has a suitable texture or brand image (best mood); `img.k-art__img` or `--art-src` with `.k-art--detail` for a zoomed crop |
| `data-art="verlauf"` | no image (default): gradients from `--art-1…3` (+ `-light`), `--shade`, `--accent`; `data-verlauf` = licht (default) · welle (calm bands) · tiefe (dark heroes); brand swap re-tints |
| `data-art="flach"` | last resort: plain surface |
| `data-dim` | a light mock sits on the art (dim on the dark base) |
| `.k-art__mock` | place the mock: `data-anker="mitte"` (hero, stages) or `"unten"` (step cards). `mitte` follows the stage up to `--mock-w-max` (620); each child keeps its own width, centred: a mock card `--mock-w`, a window / call / `k-nscene` (main + satellite) the full room, a phone `--phone-w`. Never set widths in page CSS. |
| `.k-photo` / `.k-video` | real people and places from the user (`data-foto`) |

## Copy-paste HTML
**Relief tones 1 · 2 · 3**
```html
<div class="k-card-grid k-card-grid--tight k-card-grid--3"><div class="k-art" data-art="verlauf" data-tone="1" style="height:200px"></div><div class="k-art" data-art="verlauf" data-verlauf="welle" data-tone="2" style="height:200px"></div><div class="k-art" data-art="verlauf" data-verlauf="tiefe" data-tone="3" style="height:200px"></div></div>
```

**Dimmed on dark + mock (centre anchor)**
```html
<div class="k-art" data-art="verlauf" data-verlauf="tiefe" data-tone="3" data-dim data-grafik style="height:360px"><div class="k-art__mock k-mini" data-anker="mitte" data-k-play><div class="k-mockcard">
 <div class="k-mockcard__head"><p class="k-mockcard__title">Supplier invoices · week 49</p><p class="k-mockcard__meta">412 lines</p></div>
 <ul class="k-mockcard__rows">
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3307</span><span class="k-mrow__amt">€1,860.00</span><span class="k-status k-status--success">Paid</span></li>
 <li class="k-mrow is-flag" data-reveal="rise"><span class="k-mrow__ref">INV-3311</span><span class="k-mrow__amt">€74.90</span><span class="k-status k-status--danger">VAT missing</span></li>
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3318</span><span class="k-mrow__amt">€2,415.30</span><span class="k-status k-status--success">Paid</span></li>
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3320</span><span class="k-mrow__amt">€508.00</span><span class="k-status">Due Fri</span></li>
 <li class="k-mrow is-flag" data-reveal="rise"><span class="k-mrow__ref">INV-3324</span><span class="k-mrow__amt">€96.40</span><span class="k-status k-status--danger">Billed twice</span></li>
 </ul>
</div></div></div>
```

**Plain fallback · user image slot**
```html
<div class="k-card-grid k-card-grid--tight k-card-grid--2"><div class="k-art" data-art="flach" data-grafik style="height:200px"><div class="k-art__mock k-mini" data-anker="unten"><ol class="k-terminal" data-k-play><li class="k-terminal__line k-terminal__line--cmd" data-reveal>/close</li><li class="k-terminal__line k-terminal__line--ok" data-reveal>✓ 407 of 412 lines explained</li><li class="k-terminal__line k-terminal__line--warn" data-reveal>✦ 5 credit notes requested</li></ol></div></div><div class="k-art" data-art="bild" data-tone="1" data-grafik style="height:200px"><div class="k-art__mock k-mini" data-anker="unten"><ol class="k-terminal" data-k-play><li class="k-terminal__line k-terminal__line--cmd" data-reveal>/notify</li><li class="k-terminal__line" data-reveal>› 5 suppliers asked</li><li class="k-terminal__line k-terminal__line--ok" data-reveal>✓ 2 replies in</li></ol></div></div></div>
```

**Photo slot · video poster**
```html
<div class="k-stack"><div class="k-photo" data-foto style="--photo-ratio:4/3"><img class="k-art__img" src="texture/plaster-2.webp" width="640" height="640" alt=""></div><a class="k-video" href="#" data-foto><img src="texture/plaster-5.webp" width="640" height="640" alt=""><button class="k-play" type="button"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1.003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg> Watch the story</button></a></div>
```

## Do / Don't
- Do: every art slot carries a mock; crop to a detail so the art reads as material.
- Do: images as WebP at slot size with width/height.
- Don't: ship the source's artwork or stock look-alikes of it.
- Don't: put text straight on art without a card.
