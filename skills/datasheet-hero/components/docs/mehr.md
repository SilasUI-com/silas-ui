# mehr – logo row, balanced card grid, outcome card, plan card, person card, quote card

Smaller page parts. Logo row: a mono 12 label in `--text-3`, then a marquee of the user's logos made monochrome (`--logo-filter`), moving at `--marquee-speed` (20 px/s). Balanced grid: never one orphan in the last row. Plan and person cards are own formats in the style (not measured on the source). The demo lives.

`@replaces: logo cloud / "trusted by" strip, card grid, pricing card, team member card, outcome/next-step card`

## When to use / not for
| Need | Use |
|---|---|
| show customers or partners | `.k-logos` – only with the user's real logo files |
| 2–8 cards in rows | `.k-cards-wrap` > `.k-cards[data-n]` |
| "what happens next" cards with a link | `.k-outcome` |
| pricing | `.k-plan` (monthly/yearly switch = `.k-tabs`) |
| people | `.k-person` |
| one customer voice inside any section (several → framed cards in `.k-cards[data-n]`; a whole section of voices → S15 / S16) | `.k-zitat` |
| not for | invented company names or placeholder logos on a live page |

## Anatomy
- `.k-logos` – row, gap `--sp-6`. `.k-logos__label` – mono 12 `--text-3`. Its `.k-marquee` fades at both ends (mask 8 % / 92 %).
- `[data-logo]` – the user's `<img>`, height `--k-logo-h` (default 24px), monochrome via `--logo-filter`.
- `.k-logo-text` – fallback wordmark; marks a placeholder only (catalog use).
- `.k-demo-logo` / `.k-logo-strip` – the approved placeholder logos (`components/logos/marks/m1.svg`–`m9.svg` inline + an invented name, `role="img"`, `aria-label="<Name> (placeholder logo)"`); strip = six per row, 2 columns on phones; inside `.k-logos.k-marquee__track` for the T1 band. Demos and templates only – a live page shows real customer logos or no strip.
- `.k-cards-wrap` – container. `.k-cards` – grid, gap `--grid-gap-cards` (20). `data-n` = item count: 2/4 → 2 columns, 5 → 3 + 2, 7 → 4 + 3, 8 → 4; default 3.
- `.k-outcome` – pad `--card-pad`, 1 px `--line-strong`, radius `--r-sm`. `.k-outcome__title` (`--fs-lead` `--ink`, `--sp-4` above). A `.k-link` inside sits at the bottom.
- `.k-plan` – pad `--sp-6`, 1 px `--line`, radius `--r`. `.k-plan__price` · `.k-plan__per` (mono `--text-3`).
- `.k-zitat` – `figure`: 1 px `--line` frame, radius `--r`, pad `--sp-6` (= `.k-plan`); `blockquote > p` 16/24 `--text` (a `<b>` core in `--ink`); `figcaption` after a hairline (`--sp-4` above it): optional user photo 32, `.k-zitat__wer` > `.k-zitat__name` (`--ink`) + `.k-zitat__rolle` (mono `--text-3`). Optional `.k-zitat__zahl` (h3 size) above the quote when the voice names a result. Never `.k-person`/`.k-card` as a quote, never a list line through column gaps (Z1), no initials, no stars, only real attributable words.
- `.k-person` – 64 column (`--sp-16`) + text. `.k-person__tile` (the user's `<img>`, or empty = the drawn silhouette on `--accent-surface`; no initials – they read as a placeholder) · `.k-person__name` (18 `--ink`) · `.k-person__role` (mono 10 `--text-3`).

## Copy-paste HTML
```html
<figure class="k-zitat"><blockquote><p>{{the customer's exact words, ≤ 40}} <b>{{the result part}}</b></p></blockquote>
 <figcaption><span class="k-zitat__wer"><span class="k-zitat__name">{{name}}</span><span class="k-zitat__rolle">{{role · company size}}</span></span></figcaption></figure>
<div class="k-logos"><span class="k-logos__label">Used on site by</span>
 <div class="k-marquee"><div class="k-marquee__track">
 <img data-logo src="logo-1.svg" alt="Customer one"><img data-logo src="logo-2.svg" alt="Customer two"><img data-logo src="logo-3.svg" alt="Customer three">
 </div></div>
</div>

<div class="k-cards-wrap"><div class="k-cards" data-n="5">
 <a class="k-card" href="#"><span class="k-card__title">Schools<span class="k-tri"></span></span><span class="k-card__text">Classroom checks between lessons.</span></a>

</div></div>

<div class="k-plan" aria-current="true"><span class="k-kicker k-kicker--accent">Field team</span><p class="k-plan__price">€ 390 <span class="k-plan__per">/ month</span></p><ul class="k-tonerows"><li><b>Two kits</b> with all probes</li><li><b>Unlimited</b> sites</li></ul><a class="k-btn k-btn--primary" href="#">Start</a></div>

<div class="k-person"><span class="k-person__tile" aria-hidden="true"></span><div><p class="k-person__name">Ada Lindqvist</p><p class="k-person__role">Survey lead</p><p class="k-small">Ran 140 building surveys last year.</p></div></div>
```
Outcome card (not in the demo; classes ): `<div class="k-outcome"><span class="k-card__icon">…</span><p class="k-outcome__title">Survey plan in two days</p><p class="k-card__text">…</p><a class="k-link" href="#">See a sample plan<span class="k-tri" aria-hidden="true"></span></a></div>`

## States
- Picked plan: `aria-current="true"` → `--accent-3` edge + 1 px `--accent-ring` inset; pair with `.k-kicker--accent`.
- Cards in the grid keep their own hover (see `card.md`); `.k-link` hover `--accent-2` → `--accent`.
- Both modes: `--logo-filter` turns logos into light marks in dark and dark marks in light; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
The logo marquee runs via `K.marquee` at `--marquee-speed` (one copy width per cycle, clones `inert`); it stops under reduced motion – see `motion.md`.

## Container behaviour
`.k-cards` reads `.k-cards-wrap` as its container: ≤ 760 px → 2 columns, ≤ 480 px → 1 column, spans reset. The logo label stays fixed (`flex: none`); the marquee takes the rest.

## Do / Don't
- Do use only the user's real logos (`data-logo`); no logos → no row.
- Do set `data-n` to the real item count so the last row is never a single orphan.
- Do use the user's photo in `.k-person__tile`, or leave it empty for the silhouette – never a stock face, never initials (inside app/UI mocks too, people get a photo: `.k-av` in chat, assignee chips).
- Don't invent customers, prices or people as if they were real.
- Don't highlight more than one plan; one primary button per plan card at most.
