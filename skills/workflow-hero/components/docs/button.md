# button – button, text link with arrow, icon button, group

Measured: radius 8, text font 14/500, no UPPERCASE. **S 32** (padding 14), **M 36** (18, default), **L 40** (26). Icon 16, gap 8; arrow in the text link 6.

**Motion in one line:** tone instead of movement – primary ink → ink 80 %, secondary shadow xs → sm, each 150 ms `--ease-standard` (S in the header 300 ms); arrow nudges 1 px (story 2 px) in 200 ms `--ease-out`; active = hover, never scale.

## When to use which
| Class | When |
|---|---|
| `.k-btn` (primary) | the one main action per head, card, form |
| `--secondary` | second action next to it (white + hairline ring + faint shadow) |
| `--ghost` | third, quiet action in toolbars (derived) |
| `--glass` | only on photo/video (surface white 16 % + blur 8) |
| `--link` | "Learn more →": 16 ink; `--sm` 14 muted (cards); `--xs` 12 muted (menu end); `--link-strong` arrow +2 px (story/media card) |
| `.k-icon-btn` | round 36 (carousel arrows); `--sm` 28 transparent (bars, close); `--square` 36 radius 8 on `--muted` (burger) |

Size: `--sm` in the header, plan head, cards · M default · `--lg` form and closing band. `--block` = full width (form, mobile menu).
On dark (ancestor `.k-on-dark`) all kinds swap their roles themselves: primary becomes white, secondary `--ink-hover` with a light line.
A trailing arrow gets `.k-btn__arrow` (nudges on hover), other icons `.k-btn__icon`.

```html

<div class="k-btn-group">
 <a class="k-btn" href="#">Start free</a>
 <a class="k-btn k-btn--secondary" href="#">Book a consultation</a>
</div>

<a class="k-btn k-btn--sm k-btn--secondary" href="#">Book a demo</a>
<a class="k-btn k-btn--sm" href="#">Sign in</a>

<button class="k-btn k-btn--lg" type="submit">Send request <svg class="k-icon k-btn__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>

<a class="k-btn k-btn--link" href="#">See all features <svg class="k-icon k-btn__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
<a class="k-btn k-btn--link k-btn--sm" href="#">Read more <svg class="k-icon k-btn__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>

<button class="k-icon-btn" type="button" aria-label="Next card"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
<button class="k-icon-btn k-icon-btn--sm" type="button" aria-label="Close"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
```

## States (measured)
| State | Primary | Secondary | Text link | Icon button |
|---|---|---|---|---|
| Hover / active | surface `--hover-fill` (ink 80 %) | `--shadow-floating-sm` | opacity `--hover-dim` 0.7 + arrow `--nudge` | surface +2 % ink |
| Focus (keyboard) | border `--accent` + `--focus-ring` (3 px blue 50 %) | ring in front of the shadow | ring | `--focus-ring-icon` (2 px background + 4 px blue) |
| disabled | 50 %, no pointer events | same | same | same |

`.is-hover` / `.is-focus` exist only for the catalog.

## Do / Don't
- Do: per head one primary + at most one secondary. Don't: two primaries side by side.
- Do: hover only as tone (surface, shadow, opacity). Don't: lift, scale, glow, colored buttons.
- Do: height only via `--sm`/`--lg`. Don't: change `height`/`padding` on the button.
- Do: blue only as focus. Don't: accent color as button surface.
- Do: arrow icon from `icons/` with `.k-btn__arrow`. Don't: "→" as a character.
