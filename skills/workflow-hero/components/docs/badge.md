# badge – chip, pill, counter, status, announcement, eyebrow

Measured: chip 26 h, padding 4/10, white, border `--hairline`, pill, 12/500, icon 14, gap 6. Eyebrow pill 28 h. Counter 20 h, 12/400. Dark chip 28 h with radius 8 (no pill). Mention: accent text on accent tint, no radius.

**Motion in one line:** chips are still; as a link: surface → `--muted` (150 ms), dark chip surface goes away + text gray (200 ms `--ease-out`), announcement arrow +1 px (200 ms); live dot pulses 2 s (`--dur-pulse`), off with reduced motion.

## When to use which
| Class | When |
|---|---|
| `.k-badge` | Model, tool, category chip; with icon 14 |
| `--lg` | Eyebrow pill above a centered hero H1 |
| `--soft` | Filter, tag without border |
| `--count` | Number/counter next to a title or in mock rows |
| `--dark` | on dark, e.g. in the announcement bar (radius 8) |
| `.k-status` (`--success/--warning/--danger/--info`) | State with dot; in tables, cards, mocks; `--live` pulses |
| `.k-badge.k-status` | Status as a chip |
| `.k-announce` | "New" hint above the hero, linked |
| `.k-eyebrow-row` | Eyebrow with arrow ("Section →") above an H2 |
| `.k-mention` | @mention in body text or a mock |
| `.k-certs >.k-cert > img.k-cert__img` | Certificate slot: the user's **real** seal images (test seal, chamber, association), single-color, equal height |

```html
<span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg> Model A</span>
<span class="k-badge k-badge--lg">New in the product</span>
<span class="k-badge k-badge--count">128</span>
<span class="k-status k-status--success">Active</span>
<span class="k-status k-status--success k-status--live">Running</span>
<a class="k-announce" href="#"><span class="k-announce__tag">New</span> Version 3 is here <svg class="k-icon k-announce__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
<a class="k-eyebrow k-eyebrow-row" href="#">Integrations <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
<p class="k-body">Hand off to <span class="k-mention">@Sales</span> once the step is done.</p>
```

On dark (`.k-on-dark`): chips become `--dark-card` with a light line, `.k-announce__tag` white.

## Certificate slot (`.k-certs`)
Takes only image files the user supplies. Every seal becomes **single-color** (`--cert-filter: grayscale(1)`, opacity `--cert-opacity` = `--hover-dim` 0.7, hover 1) and is brought to **one height** (`--cert-h` 48, `.k-certs--sm` 36; landscape at most 3: 1 via `--cert-max-w`), so different seals read as one calm row – like customer logos (avatar.md). On dark: white silhouette.

- **Empty hides itself:** a `.k-cert` without `<img>` is invisible; so is a row without a single image (`:has`). **No files → leave the row out of the markup**, do not ship it empty.
- **Never drawn substitute seals:** no stars, laurels, checkmark plaques, shield glyphs or SVG circles with text. A drawn seal claims a certification nobody awarded (GRAPHICS §26a, I8). If the image is missing, the proof is stated as text: as a sentence in the section or as a text chip `.k-pcard__cred`.
- `alt` = name of the seal and issuer ("Quality management seal 2026, testing body"), linked only to the issuer.
- Place: once per section (under a head, above the footer, in the closing card), not in every card.

```html
<ul class="k-certs" aria-label="Certifications">
 <li class="k-cert"><img class="k-cert__img" src="siegel-a.webp" width="96" height="96" alt="Seal name, issuer" loading="lazy" decoding="async"></li>
 <li class="k-cert"><img class="k-cert__img" src="siegel-b.webp" width="160" height="64" alt="Seal name, issuer" loading="lazy" decoding="async"></li>
 <li class="k-cert"></li> 
</ul>
```
Images: WebP, height 2 × `--cert-h` (96) for sharp rendering, `width`/`height` in the markup.

## Do / Don't
- Do: status color only in the dot, text stays ink. Don't: colored chip surfaces (pastel belongs in graphics).
- Do: at most one announcement per page, above the hero head. Don't: use badges as buttons.
- Do: sentence case. Don't: UPPERCASE chips (only the mono date is UPPERCASE).
- Do: keep counters in mono digits at equal width. Don't: make chips taller than 28 h.
- Do: seals only as the user's image in `.k-certs`. Don't: drawn seals, placeholder seals, seals in colorful original colors next to single-color ones.
