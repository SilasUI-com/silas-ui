# Workflow – your brand in 3 colours

The whole look of the Workflow style comes from one file: `rules/brand.css`. It has a light block and a dark block; `rules/tokens.css` derives every role from them. You never edit `tokens.css`, components or sections – only the brand file.

## One colour: done by setup
`node setup.mjs silas-hero --brand #RRGGBB` puts your colour on the variables this style uses for its main action:
light `--primary`, `--on-primary`, `--accent`; dark `--primary`, `--on-primary`, `--accent`. To change it later, edit the block at the end of your `brand.css`.

## Quick way: 3 colours → whole brand
1. **Brand colour** (the main button, the one action per view) → `--primary`; set `--on-primary` to white or ink, whichever reaches ≥ 4.5: 1.
2. **Ink / dark colour** (text, dark bands) → `--ink` (≥ 15: 1 on white; else a near-black in the brand hue).
3. **Accent** (focus ring, the most saturated colour) → `--accent` (≥ 3: 1 on the page).
Then tint the greys in the brand hue (very low chroma), and repeat the same three choices in the **dark block** (same hue, lighter, never inverted). Run the checker in both modes – it recomputes every contrast pair (K1) and the dark-mode rules (DM1–DM7).

No colour given? Keep the delivered brand – it is complete. Got only a logo? Take the brand colour from the logo.

## The style's own recipe
1. **Ink:** the darkest client color with ≥ 15: 1 on white becomes `--ink`. If there is none: a near-black in the client's hue (L ≈ 15 %, C ≤ 0.02). `--ink-hover` is the same color 6–8 % lighter.
2. **Grays:** in the client's hue, chroma ≤ 0.01. `--background` L 99, `--surface-subtle` L 96, `--surface-hover` L 95, `--section-bg` L 98, `--hairline` L 90.
3. **Text levels:** `--text-body-muted` ≥ 6: 1 and `--text-subtle` ≥ 4.5: 1, both against `--surface-hover`, the darkest light surface.
4. **Focus accent:** the most saturated client color, ≥ 3: 1 on `--page`.
5. **Graphic palette:** 6 hues at equal L (60–70) and equal C, spread around the color wheel, the accent as `--g-1`. Per hue `-light` (L ≈ 88) and `-dark` (L ≈ 50).
7. **Dark mode** (the dark block in `rules/brand.css`, the only place for dark colors): never invert, keep the depth order. Neutrals in the SAME client hue as the light grays (OKLCH C ≤ 0.01): `--page` L 0.19, `--card` L 0.23 (raised above the page), sunk surfaces darker – `--background` L 0.18, `--section-bg` L 0.17, `--muted` L 0.16, `--surface-subtle` L 0.15, `--surface-hover` L 0.14. **Text grays follow the brand hue too:** `--ink` L ≈ 0.94, `--text-body-muted` ≈ 9: 1 and `--text-subtle` ≈ 7: 1 on `--card`, all at the hue of the light grays (C ≤ 0.01) – a neutral or foreign-hue gray next to tinted surfaces is a DM4 finding. Bands that are dark in light mode turn light (`--dark` L ≈ 0.92, `--on-dark` L ≈ 0.23). Status and accent keep their hue, lightness raised until text is ≥ 4.5: 1 on `--card`. Graphic palette: same hues, `-light` as dark tints (L ≈ 0.3), `-dark` as light tints. Art (`--art*`) and objects (`--object*`) stay out of the dark block. Then check both modes: `zsh checker/check.sh --modes light,dark page.html`.
8. **Check:** `zsh checker/check.sh` recomputes the contrast pairs of the rendered page (K1) – run it with each brand file.

To use your own brand, change the values in `rules/brand.css` as above (or copy it under a new name and link that file instead).
