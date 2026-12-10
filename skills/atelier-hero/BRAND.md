# Atelier – your brand in 3 colours

The whole look of the Atelier style comes from one file: `rules/brand.css`. It has a light block and a dark block; `rules/tokens.css` derives every role from them. You never edit `tokens.css`, components or sections – only the brand file.

## One colour: done by setup
`node setup.mjs silas-hero --brand #RRGGBB` puts your colour on the variables this style uses for its main action:
light `--accent`, `--accent-hover`, `--accent-on-dark`, `--accent-text`, `--band-primary`, `--band-primary-hover`, `--on-accent`, `--on-band-primary`; dark `--accent-text`. To change it later, edit the block at the end of your `brand.css`.

## Quick way: 3 colours → whole brand
1. **Brand colour** (the main button, the one action per view) → `--primary`; set `--on-primary` to white or ink, whichever reaches ≥ 4.5: 1.
2. **Ink / dark colour** (text, dark bands) → `--ink` (≥ 15: 1 on white; else a near-black in the brand hue).
3. **Accent** (focus ring, the most saturated colour) → `--accent` (≥ 3: 1 on the page).
Then tint the greys in the brand hue (very low chroma), and repeat the same three choices in the **dark block** (same hue, lighter, never inverted). Run the checker in both modes – it recomputes every contrast pair (K1) and the dark-mode rules (DM1–DM7).

No colour given? Keep the delivered brand – it is complete. Got only a logo? Take the brand colour from the logo.

## The style's own recipe
Change the values in `rules/brand.css` (or copy it under a new name): set `--page` (light, warm or cool, never white), `--ink` (≥ 12:1 on the page), `--accent` (the customer's action colour; label colour `--on-accent` must reach 4.5:1 – see §14 a), derive `--surface` one step darker than `--page`, keep every alpha role as a `color-mix` of `--ink`. Status and graphic palette keep their meaning slots; only hues change. Run the checker on the catalogs after a swap.

**Dark mode step** (the one dark block in the brand file, `:root[data-modus="dunkel"]` – the only place for dark colours): never invert, keep the depth order (raised surfaces lighter than the page, recessed ones darker). Dark neutrals – surfaces AND text greys – stay in the SAME hue as the light greys with very little chroma (OKLCH C at most the light greys' C + 0.006, else checker DM4 reports a colour cast). Bands that are dark in light mode turn light; art and brand fills stay the same; check every pair in both modes (`--on-accent` on `--accent`, text on every surface). The visitor's system setting sets the attribute with the one-liner in `rules/head.html`; never add a second `prefers-color-scheme` block.

**Brand roles at a glance** (light block; the dark block repeats only what changes): `--page` page ground · `--background` / `--surface` / `--surface-tile` recessed grounds · `--surface-raised` cards and mocks · `--ink` and `--text-body-muted` / `--text-muted` / `--text-decor` text steps · `--line*` hairlines · `--accent` (+ `-hover`, `-text`, `-on-dark`, `--on-accent`) the one action colour on light grounds · `--band-primary` (+ `--on-band-primary`, `-hover`) the action on dark bands · `--dark` / `--dark-deep` / `--dark-raised` / `--dark-chip` and `--on-dark*` the dark bands and their text · `--art-1…3` (+ `-light`, `-tint`) the art-slot gradient · `--g-1…8` categorical colours in mocks · `--success*` / `--danger*` / `--warning*` status · `--object*` parts that stay dark in both modes. **A tinted dark band counts as a light neutral:** when your `--dark` has a hue (a green or blue band), the dark-mode grounds (`--page`, `--background`, `--surface*`) take that hue too, else DM4 reports a hue drift.
