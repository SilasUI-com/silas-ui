# Datasheet – your brand in 3 colours

The whole look of the Datasheet style comes from one file: `rules/brand.css`. It has a light block and a dark block; `rules/tokens.css` derives every role from them. You never edit `tokens.css`, components or sections – only the brand file.

## One colour: done by setup
`node setup.mjs silas-hero --brand #RRGGBB` puts your colour on the variables this style uses for its main action:
light `--accent`, `--accent-surface`, `--accent-surface-hover`, `--on-accent`, `--accent-ring`; dark `--accent`, `--accent-surface`, `--accent-surface-hover`, `--on-accent`, `--accent-ring`. To change it later, edit the block at the end of your `brand.css`.

## Quick way: 3 colours → whole brand
1. **Brand colour** (the main button, the one action per view) → `--primary`; set `--on-primary` to white or ink, whichever reaches ≥ 4.5: 1.
2. **Ink / dark colour** (text, dark bands) → `--ink` (≥ 15: 1 on white; else a near-black in the brand hue).
3. **Accent** (focus ring, the most saturated colour) → `--accent` (≥ 3: 1 on the page).
Then tint the greys in the brand hue (very low chroma), and repeat the same three choices in the **dark block** (same hue, lighter, never inverted). Run the checker in both modes – it recomputes every contrast pair (K1) and the dark-mode rules (DM1–DM7).

No colour given? Keep the delivered brand – it is complete. Got only a logo? Take the brand colour from the logo.

## The style's own recipe
1. Change the VALUES in `rules/brand.css` (or copy it under a new name and link that file instead), never role names. It holds both modes: the light block on `:root`, the dark default block and the art island. Change:
 - fonts (`--font-text`, `--font-mono`, with their `@import`, weights 400/500 for text and 400 for mono);
 - width compensation `--track-head`, `--track-k`, `--char-w` (method: `rules/FONTS.md`);
 - accent set (`--accent`, `--accent-2`, `--accent-3`, `--accent-surface`, `--accent-surface-hover`, `--accent-surface-2`, `--accent-ring`, `--on-accent`, `--ascii-dim` – in BOTH mode blocks; heatmaps and bars read `--accent-3` and `--g-1`/`--g-1-light`/`--g-1-dark`, so an accent change without them leaves the old brand colour in every chart). `--accent` is the brand FILL (buttons, bars, dots); `--accent-ink` carries brand-coloured text, strokes and outlines. Keep it `var(--accent)` while the accent reaches 4.5:1 on the page; for a bright signal colour (neon green, lime, yellow) set `--accent-ink` to the dark partner of the same hue and `--on-accent` to a near-black of that hue;
 - neutrals: one hue for all greys in both modes, same lightness steps; no tint drift;
 - tone set `--g-1…6` and status `--notice/--error/--info/--alt`;
 - `--head-weight` (400; 500 only for a deliberately heavier brand, 300 only for a deliberately thin style);
 - `--text-strong-weight` (must be a loaded weight).
 - **dark mode:** fill the dark default block with the same care, never by inverting the light values: surfaces step lighter from `--page`, greys keep their hue (no cast), the accent surface stays deep, art stays the same in both modes.
2. Point the page's first `<link>` to the new file. Nothing else changes: components, patterns and page CSS read roles only.
3. **Gate:** check the new brand file before you use it (the checker on both catalogs in both modes reports contrast and mode findings):
 - every token defined;
 - every `var` resolves per brand;
 - hex only in brand files;
 - contrast pairs per brand AND mode;
 - same roles in every brand;
 - mode rules: depth, light bars, art equal in both modes, no cast in dark neutrals.
4. Then run the checker on your page in both modes. Accent text on the deep accent surface must still pass K1.
5. Use only fonts the user may license for the web. Never ship a commercial face without a licence.
