# Vault – your brand in 3 colours

The whole look of the Vault style comes from one file: `rules/brand.css`. It has a light block and a dark block; `rules/tokens.css` derives every role from them. You never edit `tokens.css`, components or sections – only the brand file.

## One colour: done by setup
`node setup.mjs silas-hero --brand #RRGGBB` puts your colour on the variables this style uses for its main action:
light `--primary`, `--primary-hover`, `--on-primary`, `--accent`; dark `--primary`, `--on-primary`, `--accent`. To change it later, edit the block at the end of your `brand.css`.

## Quick way: 3 colours → whole brand
1. **Brand colour** (the main button, the one action per view) → `--primary`; set `--on-primary` to white or ink, whichever reaches ≥ 4.5: 1.
2. **Ink / dark colour** (text, dark bands) → `--ink` (≥ 15: 1 on white; else a near-black in the brand hue).
3. **Accent** (focus ring, the most saturated colour) → `--accent` (≥ 3: 1 on the page).
Then tint the greys in the brand hue (very low chroma), and repeat the same three choices in the **dark block** (same hue, lighter, never inverted). Run the checker in both modes – it recomputes every contrast pair (K1) and the dark-mode rules (DM1–DM7).

No colour given? Keep the delivered brand – it is complete. Got only a logo? Take the brand colour from the logo.

## The style's own recipe
The style (rules) and the brand (colours, fonts, shapes) are separate files. `rules/brand.css` is the shipped default brand.
1. Change the VALUES in `rules/brand.css` (or copy it under a new name and link that file instead), never role names. It sets every role in both modes.
2. **Fonts:** only from `rules/allowed-fonts.txt`; update the `@import`, `--font-display`, `--font-title`, `--font-text`, `--font-mono`, `--char-w` (average 16 px character width of the text face – it sets `--measure-text`), `--track-head` (tracking compensation of the display face) and `--cap-shift` ((descent − ascent + cap height) / 2 of the text face in em, from canvas font metrics – it puts pill labels on the cap centre; 0 for balanced fonts).
3. **Colours:** derive from contrast targets, not by eye: primary and band must keep their text pairs in BOTH modes (checker K1, DM1–DM9); dark mode is built on the brand's own near-black, near neutral, never brown; brand surfaces that stay the same in both modes keep their label colour.
4. **Shape:** `--round` scales every radius (0 = square, 1 = this style).
5. **Switches (one line each, top of the brand file):** fonts; band colours `--dark*` / `--art-*`; band stays deep in dark mode (`<html data-band="fest">`); stage follows the mode (`<html data-buehne="modus">`).
 **Neutral greys:** the greys are a set of lightness steps; change them only as a set (same steps, one tint), never one grey by hand.
6. **Faster, through roles:** set only the brand's ROLES (primary, link, accents 1–4, band, on-band); neutrals, lines and status keep the style's values. Write only the tokens the brand changes, after the default brand file. Link it right after `rules/brand.css` (`<link rel="stylesheet" href="rules/brand.css">` then `<link rel="stylesheet" href="my-brand.css">`) and set each changed role twice: in `:root` and in `:root[data-modus="dunkel"]` (dark values are separate; a light-only override leaves dark on the style's colours). Stacked bars read series 1, 3, 4: put the brand's second chart colour on accent-3.
7. Link the brand file in the head (`rules/head.html`) and run the checker on both catalogs in both modes.
