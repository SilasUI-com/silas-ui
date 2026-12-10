# button – Buttons, icon button, play, link CTA

All buttons 36 high. Primary: orange, radius 2, 6/12, lead font 16 (cream label 3.1:1 ⚑ kept for brand fidelity). Secondary: white with a hairline ring, radius 4, 6/14, Inter 14/500. Hover darkens or fades; nothing lifts.

CSS. `@replaces` raw `<button>` / styled `<a>`.

## When to use
| Class | When |
|---|---|
| `.k-btn--primary` | the main action of a view – at most one per section, never decorative |
| `.k-btn--secondary` | nav CTA, "read more" on dark bands, white object on beige |
| `.k-btn--quiet` | secondary action inside a light section |
| `.k-icon-btn` | pager arrows, close, compact tool actions |
| `.k-play` | on a photo or video poster |
| `.k-cta-link` | text CTA under a card or panel ("Learn more →") |
| `.k-media-link` | hero video teaser on dark; the thumb (`img.k-media-link__thumb`, 134 × 84) is always a real frame of the video, never an empty grey box |

## Copy-paste HTML
**Primary · secondary · quiet · disabled**
```html
<div class="k-cluster k-cluster--md" data-katalog="varianten">
 <a class="k-btn k-btn--primary" href="#">Book a walkthrough</a>
 <a class="k-btn k-btn--secondary" href="#">Get started</a>
 <button class="k-btn k-btn--quiet" type="button">Read more</button>
 <button class="k-btn k-btn--secondary" type="button" disabled>Disabled</button>
</div>
```

**On dark**
```html
<div class="k-demo__dark k-on-dark k-cluster k-cluster--md">
 <a class="k-btn k-btn--primary" href="#">Book a walkthrough</a>
 <a class="k-btn k-btn--secondary" href="#">Read more</a>
 <a class="k-cta-link" href="#">See the audit log <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
</div>
```

**Icon buttons (pager) · link CTA**
```html
<div class="k-demo__pad k-cluster k-cluster--md">
 <button class="k-icon-btn" type="button" aria-label="Previous"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button>
 <button class="k-icon-btn" type="button" aria-label="Next"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
 <a class="k-cta-link" href="#">Learn more <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 <a class="k-cta-link k-cta-link--ink" href="#">All cases <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 <button class="k-btn k-btn--secondary k-btn--sm" type="button">Export CSV</button>
 <button class="k-btn k-btn--quiet k-btn--sm" type="button">Filter</button>
</div>
```

**Play on a photo · video link on dark**
```html
<div class="k-demo__dark k-on-dark k-stack">
 <button class="k-play" type="button"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1.003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg> Watch the story</button>
 <a class="k-media-link" href="#"><img class="k-media-link__thumb" src="images/268/consultant-presents-a-proposal.webp" width="268" height="179" alt="" aria-hidden="true" loading="lazy" decoding="async"><span class="k-media-link__text"><span>How a payments team cut its review queue in half</span><span class="k-media-link__go"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1.003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg> Watch video</span></span></a>
</div>
```

## Do / Don't
- Do: one orange action per view; everything else white, quiet or text.
- Do: hover = tone (orange darkens, white goes one step darker, ink links fade to 70 %, the accent `k-cta-link` deepens toward the text colour so it stays ≥ 4.5:1).
- Don't: shadows that grow, lifts, scale on hover.
- Don't: orange text in `--accent` (3.1:1) – use `.k-cta-link` (`--accent-text`).
