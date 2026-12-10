# card – Cards: step, dark trust, quote

Step card: surface, r4, inner 16 (gap 24), art band 300 (380 tall) with a terminal flush on its bottom edge. Dark trust card: white 5 % on the dark band, visual on top, text at the bottom, gap 6 between cards. Quote card: surface, pad 40, head font 26/34.

CSS. `@replaces` ad-hoc boxes.

## When to use
| Class | When |
|---|---|
| `.k-card--step` | a process step whose result can be shown (terminal or mock on the art band) |
| `.k-card--dark` | trust/security points on a dark band; cards side by side with `.k-card-grid--tight` |
| `.k-card--quote` | a named customer quote; in a slider or alone |
| `.k-card-grid` | equal cards; `--cols` sets the count, gap 24 (tight 6 for one composite object) |

## Copy-paste HTML
**Step cards (art band + terminal)**
```html
<div class="k-card-grid k-card-grid--2">
 <article class="k-card k-card--step"><div class="k-card__body"><p class="k-stepno">01</p><h3 class="k-card__title">Collect</h3><p class="k-card__text">Invoices arrive by mail, portal and scan; the agent reads each one and files it against its order.</p></div><div class="k-card__visual k-art" data-art="verlauf" data-tone="1" data-grafik><ol class="k-terminal" data-k-play>
 <li class="k-terminal__line k-terminal__line--cmd" data-reveal>/intake</li>
 <li class="k-terminal__line k-terminal__line--mute" data-reveal>└ 63 supplier invoices since Monday</li>
 <li class="k-terminal__line" data-reveal>› 58 matched to a purchase order</li>
 <li class="k-terminal__line" data-reveal>› 5 missing a goods receipt</li>
 <li class="k-terminal__line k-terminal__line--warn" data-reveal>✦ 5 queries sent · replies due Thu</li>
</ol></div></article>
 <article class="k-card k-card--step"><div class="k-card__body"><p class="k-stepno">02</p><h3 class="k-card__title">Resolve</h3><p class="k-card__text">Anything that does not match becomes a case with the evidence attached and an owner.</p></div><div class="k-card__visual k-art" data-art="verlauf" data-verlauf="welle" data-tone="2" data-grafik><ol class="k-terminal" data-k-play><li class="k-terminal__line k-terminal__line--cmd" data-reveal>/resolve</li><li class="k-terminal__line" data-reveal>› INV-3311 · VAT number missing</li><li class="k-terminal__line" data-reveal>› INV-3324 · billed twice</li><li class="k-terminal__line k-terminal__line--accent" data-reveal>‖ credit note · waiting for supplier</li></ol></div></article>
</div>
```

**Dark trust cards (gap 6 = one object)**
```html
<div class="k-demo__dark k-on-dark"><div class="k-card-grid k-card-grid--tight k-card-grid--2">
 <article class="k-card k-card--dark"><div class="k-card__proof"><ol class="k-terminal" data-k-play><li class="k-terminal__line k-terminal__line--cmd" data-reveal>/limits</li><li class="k-terminal__line k-terminal__line--ok" data-reveal>✓ read: ledger, inbox</li><li class="k-terminal__line k-terminal__line--ok" data-reveal>✓ pay: up to €2,000</li><li class="k-terminal__line k-terminal__line--mute" data-reveal>✕ cannot: add suppliers</li></ol></div><div class="k-card__body"><h3 class="k-card__title">Scoped access</h3><p class="k-card__text">Choose which systems and actions each agent may use. Nothing happens outside that scope.</p></div></article>
 <article class="k-card k-card--dark"><div class="k-card__proof k-mini" data-grafik><div class="k-fcard k-region" data-k-play> … region picker (native.md) … </div></div><div class="k-card__body"><h3 class="k-card__title">Certified security</h3><p class="k-card__text">Audited controls, encryption at rest and in transit.</p></div></article>
</div></div>
```

**Quote card** – the person beside a quote: the person's real photo (`.k-person__img`, a 128 px WebP). No stand-ins: never initials, a silhouette or a tonal tile in a person or logo slot. `.k-person__initials` stays only for small avatars (< 40 px) inside app mocks when no photo exists – the package has portraits in `images/avatar-128/`, use them first.
```html
<article class="k-card k-card--quote"><span class="k-wordmark k-wordmark--plain k-card__wordmark" data-logo><span class="k-demo-logo t-b" data-k-mark="m2" role="img" aria-label="halden (placeholder logo)"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40" fill="none" aria-hidden="true"><g><path fill="currentColor" d="M0 36.2188C0.873674 37.5331 1.81891 38.7954 2.83105 40H0V36.2188Z"/><path fill="currentColor" d="M4.66113 0C2.94942 3.9895 2 8.38372 2 13C2 24.1615 7.54188 34.0279 16.0234 40H6.86035C4.10159 37.1255 1.78009 33.8294 0 30.2178V0H4.66113Z"/><path fill="currentColor" d="M14.8232 0C12.4045 3.74632 11 8.20901 11 13C11 21.8832 15.8267 29.6383 23 33.7881V13C23 6.37258 28.3726 1 35 1C41.6274 1 47 6.37258 47 13C47 19.6274 41.6274 25 35 25C33.9636 25 32.9589 24.8659 32 24.6182V18.1953C32.8827 18.7061 33.9068 19 35 19C38.3137 19 41 16.3137 41 13C41 9.68629 38.3137 7 35 7C31.6863 7 29 9.68629 29 13V40H21.9102C11.9005 35.1382 5 24.8754 5 13C5 8.3426 6.06111 3.93298 7.95508 0H14.8232Z"/><path fill="currentColor" d="M48 40H32V36.8125C32.9828 36.9352 33.9839 37 35 37C39.7912 37 44.2536 35.5947 48 33.1758V40Z"/><path fill="currentColor" d="M48 29.4922C44.4242 32.3147 39.9091 34 35 34C33.9813 34 32.9798 33.9259 32 33.7852V27.6973C32.9694 27.8945 33.9724 28 35 28C40.5572 28 45.4082 24.9777 48 20.4873V29.4922Z"/><path fill="currentColor" d="M27.5117 0C23.0218 2.5919 20 7.44305 20 13V27.6914C16.2896 23.9045 14 18.7206 14 13C14 8.09086 15.6853 3.5758 18.5078 0H27.5117Z"/><path fill="currentColor" d="M48 5.51172C46.6802 3.22541 44.7746 1.31981 42.4883 0H48V5.51172Z"/></g></svg><b>halden</b></span></span><p class="k-card__quote">“Our close used to take nine days. Now the agents clear the open items while we review.”</p><div class="k-person"><span class="k-person__ph" aria-hidden="true"></span><div class="k-person__text"><p class="k-person__name">Mara Reyes</p><p class="k-person__role">VP Finance, Halden</p></div></div></article>
```

## Do / Don't
- Do: the quote card's wordmark is a LOGO SLOT placeholder – put the quoted customer's real logo inside it (`<img class="k-logo__img" src="…" alt="…">`, see marquee.md); never an invented company as if real.
- Do: the step result sits on the bottom edge of the art band.
- Do: dark cards in one row share their height (text at the bottom).
- Don't: shadows or lifts on cards; cards are pa.
- Don't: an art band without a mock (art is a stage, never the message).

## Seats (general rule per card type – GRAPHICS §0.12, built into )
- **Step card:** the visual is a band at the bottom; ANY native object (format card, chat, call, window, document, settings, terminal, mock card) sits `--art-inset` above the band's bottom edge, as wide as the band minus `--art-inset` on each side, as a DIRECT child of `.k-card__visual` (a wrapper div loses the seat: checker A3). The band is `--step-art-h` high (300 at 1440, 240 on the phone), so the object must fit inside it – about 268 px tall at most at 1440: drop a row, a legend or a note instead of letting it grow out of the top (checker L1, FP1 overhang). A phone rises out of the bottom edge, lower third cut. `data-sitz="mitte"` floats an object centred at its own width. Never write a seat in page CSS.
- **Dark trust card:** the visual sits at the TOP, inset by the card padding on all sides, fully rounded, full inner width (the seat overrides `data-buendig`); title + text below. Why: the source's trust cards have an inset panel on top – bottom-anchored flat visuals belong to step bands.
- Text links inside surface cards use a darker accent text automatically (≥ 4.5:1 on the card surface).
