# Tidewater – your brand in 3 colours

The whole look of the Tidewater style comes from one file: `rules/brand.css`. It has a light block and a dark block; `rules/tokens.css` derives every role from them. You never edit `tokens.css`, components or sections – only the brand file.

## One colour: done by setup
`node setup.mjs silas-hero --brand #RRGGBB` puts your colour on the variables this style uses for its main action:
light `--btn-bg`, `--btn-ink`, `--accent`, `--accent-strong`, `--accent-ink`; dark `--btn-bg`, `--btn-ink`, `--band-accent`, `--accent-ink`. To change it later, edit the block at the end of your `brand.css`.

## Quick way: 3 colours → whole brand
1. **Brand colour** (the main button, the one action per view) → `--primary`; set `--on-primary` to white or ink, whichever reaches ≥ 4.5: 1.
2. **Ink / dark colour** (text, dark bands) → `--ink` (≥ 15: 1 on white; else a near-black in the brand hue).
3. **Accent** (focus ring, the most saturated colour) → `--accent` (≥ 3: 1 on the page).
Then tint the greys in the brand hue (very low chroma), and repeat the same three choices in the **dark block** (same hue, lighter, never inverted). Run the checker in both modes – it recomputes every contrast pair (K1) and the dark-mode rules (DM1–DM7).

No colour given? Keep the delivered brand – it is complete. Got only a logo? Take the brand colour from the logo.

## The style's own recipe
**Brand roles at a glance** (`rules/brand.css` ships without comments; the light block names every role, the dark block repeats only what changes): `--font-head` / `--font-text` / `--font-mono` families · `--neutral-farbton` the OKLCH hue of all greys (keep it equal to your greys' hue) · `--page` ground · `--sunken` slab · `--card` cards · `--surface-hover` hover tone · `--ink` headings and primary button · `--text` / `--text-2` / `--text-3` text steps · `--line` / `--line-strong` / `--line-dots` hairlines · `--band` / `--on-band…` the one dark band · `--footer` · `--accent` the dot and bars, `--accent-ink` accent-coloured text, `--focus` focus ring · `--btn-…` button fills · `--art-…` / `--on-art…` the stage and window palette (identical in both modes; `--art-tint` gives the stage field the brand's hue, keep it dark) · `--art-ok` / `--art-warn` / `--art-hot` the one state colour per scene.

1. **Copy** `rules/brand.css` under a new name and link that file instead (head template `rules/head.html`); swap the font URL for the brand's own `@import` (fonts from `rules/allowed-fonts.txt`, headings and buttons 400/500/600, text 400).
2. **Light roles:** `--page` (light, never pure white), `--ink` (≥ 12:1 on the page), `--accent` (the brand's action colour; `--on-accent` reaches 4.5:1 on it), `--card` / `--sunken` one tone step from the page, lines as `color-mix` of `--ink`. The dark band and the stage keep their roles (`--band`, `--on-band…`, `--art-stage`); only hues change.
3. **Dark mode step** (the one block `:root[data-modus="dunkel"]` – the only place for dark colours): never invert, keep the depth order (raised surfaces lighter than the page, sunken ones darker). Dark neutrals – surfaces AND text greys – stay in the SAME hue as the light greys with very little chroma (OKLCH C at most the light greys' C + 0.006, else checker DM4 reports a colour cast). The dark band turns light; stage art and brand fills stay the same; check every pair in both modes.
4. **System setting:** the one-liner in `rules/head.html` sets `data-modus="dunkel"` before the first paint when the visitor's system is dark; never add a second `prefers-color-scheme` block.
5. **Check:** `MODE=light zsh checker/check.sh <page>` and the same with `MODE=dark`, on the catalogs and on your page (0 findings).
