# button – buttons, mono link, text link, icon button

Every button speaks the mono voice (uppercase 12, `--ls-label`). Primary = accent text on the deep accent surface, 32 high (`--btn-h`), pad 0 12, radius 2 (`--r-sm`). Secondary = 1 px `--line-strong` outline. Quiet = no frame (nav items). Hover is an instant tone switch, never a lift.

`@replaces: generic button, CTA link, nav item, "learn more" link, social icon link`

## When to use / not for
| Class | When |
|---|---|
| `.k-btn--primary` | the one main action of a view |
| `.k-btn--secondary` | second action beside the primary, header "try it" |
| `.k-btn--quiet` | nav items, menu triggers (with `.k-btn__chev`) |
| `.k-link` | mono text CTA with ▸ under a block ("Explore the kit ▸") |
| `.k-textlink` | link inside body copy |
| `.k-iconbtn` | footer socials, toolbars, menu toggle |
| not for | filters (filterchip family) or tabs (`.k-tabs__tab`, `.k-console__tab`) |

## Anatomy
- `.k-btn` – base: inline-flex, gap `--sp-2`, `--btn-h`, `--btn-pad-x`, `--r-sm`, mono label.
- `.k-btn--primary` – `--accent-surface` fill, `--on-accent` label.
- `.k-btn--secondary` – inset 1 px `--line-strong` ring, `--text-2` label.
- `.k-btn--quiet` – no fill, no frame, radius `--r-xs`.
- `.k-btn--lg` – 40 (`--btn-h-lg`, pad `--btn-pad-x-lg` 16) for forms · `.k-btn--xs` – 24 (`--btn-h-xs`, pad 8, label 10) inside mocks.
- `.k-btn__chev` – 12 px chevron; any `.k-icon` inside a button is 12 (`--icon-sm`).
- `.k-link` – mono link in `--accent-2`, followed by `.k-tri`.
- `.k-textlink` – `--text-2`, underline in `--line-raise`, offset 3 px.
- `.k-iconbtn` – 32 square, `--r-xs`, `--text-3`.

## Copy-paste HTML
```html
<div class="k-cluster">
 <a class="k-btn k-btn--primary" href="#">Book a site visit</a>
 <a class="k-btn k-btn--secondary" href="#">Try the kit</a>
 <button class="k-btn k-btn--quiet" type="button">Guides <svg class="k-icon k-btn__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
 <button class="k-btn k-btn--secondary" type="button" disabled>Sold out</button>
</div>
<div class="k-cluster">
 <button class="k-btn k-btn--primary k-btn--lg" type="button">Download PDF</button>
 <button class="k-btn k-btn--primary k-btn--xs" type="button"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>New log</button>
 <a class="k-link" href="#">Explore the kit<span class="k-tri" aria-hidden="true"></span></a>
 <a class="k-iconbtn" href="#" aria-label="Email"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></a>
</div>
<p class="k-body">Read the <a class="k-textlink" href="#">field manual</a> first.</p>
```

## States
- Hover (instant, `--dur-hover` = 0): primary → `--accent-surface-hover`; secondary / quiet → `--surface-hover` + `--ink`; `.k-link` `--accent-2` → `--accent`; `.k-textlink` → `--ink`, underline `currentColor`; `.k-iconbtn` → `--ink` on `--surface-hover`.
- Active: `filter: brightness(1.15)`.
- Current / open: `aria-current="page"` or `aria-expanded="true"` → `--ink` label.
- Disabled (`:disabled` or `aria-disabled="true"`): `--surface-2` fill, `--text-4` label, no ring, `not-allowed` cursor.
- Focus: global ring `--focus-w` solid `--accent`, offset 2 px.
- Both modes: colours are roles; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
Transitions are declared on `--dur-hover` (0 ms) – the tone switch is instant by design. No lift, no scale, no shadow growth.

## Container behaviour
Buttons size from their label (`white-space: nowrap`). In a `.k-plan` the button stretches to the card width. The header hides `.k-btn--secondary` below 900 px (see `navfoot.md`).

## Do / Don't
- Do use exactly one `.k-btn--primary` per view; everything else secondary, quiet or `.k-link`.
- Do keep the mono voice on every control; never sentence-case button labels in the text face.
- Do pair `.k-btn--lg` with 40 px fields (`--field-h`) in forms.
- Don't put dark text on a bright accent – primary is always `--on-accent` on `--accent-surface`.
- Don't add shadows, lifts or radius other than `--r-sm` / `--r-xs`.
