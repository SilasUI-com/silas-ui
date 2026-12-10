# Fonts

Heads, text and figures use free Google Fonts families (OFL); nothing needs a license.
**Only families listed in `rules/allowed-fonts.txt` may be used** – for headings, text, buttons and figures alike. Any other family is a finding.

| Role | Font | Weights |
|---|---|---|
| Head | Figtree (falls back to Geist) | 400, 500, 600 |
| Text | Geist | 400, 500, 600 |
| Figures | Geist Mono | 400, 500 |

## Why Figtree

Head candidates were measured on three head lines (48 px, weight 500) for width, x-height, cap height and roundness of the "o", then compared for character and gray value at 500:

| Font | Width (mean) | x-height | Cap | "o" |
|---|---|---|---|---|
| Target | – | 0.488 | 0.700 | 0.579 |
| **Figtree** | **−1.0 %** | 0.500 | 0.700 | 0.580 |
| Host Grotesk | +0.7 % | 0.496 | 0.700 | 0.576 |
| Funnel Sans | −0.7 % | 0.500 | 0.675 | 0.567 |
| Instrument Sans | +1.5 % | 0.510 | 0.720 | 0.591 |
| Albert Sans | +1.8 % | 0.500 | 0.700 | 0.589 |
| Outfit | −3.0 % | 0.480 | 0.700 | 0.563 |

Figtree matches the target's width, cap height and roundness almost exactly, so line breaks stay the same. Albert Sans is the next alternative (same gray value, 1.8 % wider); Host Grotesk looks clearly darker at 500, Funnel Sans has a lower cap height.

## Usage

- **Default brand** `rules/brand.css`: text `--font-text: "Geist"`, figures `--font-mono: "Geist Mono"`, heads `--font-head: "Figtree", "Geist"`. A commented line below switches heads to Albert Sans; Instrument Sans and Host Grotesk are loaded as well.
- **Switching fonts:** pick families from `rules/allowed-fonts.txt`, put them into the `@import url("https://fonts.googleapis.com/css2?family=…")` line at the top of the brand file (and the matching `<link>` in `rules/head.html`), then set `--font-head`, `--font-text` and `--font-mono` in the same brand file. Load only the weights below.
- **Weights:** heads and buttons 400, 500 or 600, never 300 and never above 600; body text always 400.
- **Letter spacing:** −0.025 em for display, H1 and H2, otherwise 0.
- **Body text (Geist 400):** 16 px gives 7.35 px per character, 14 px gives 6.4 px. Hence `--measure-prose: 544px` and `--measure-body: 480px`, i.e. ≤ 75 characters each.

## Other fonts

Other fonts change the characters per line: whoever swaps the text font re-measures characters per line and adjusts `--measure-*`.
