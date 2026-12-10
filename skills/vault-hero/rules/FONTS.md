# Fonts

| Role | Family | Weights | Job |
|---|---|---|---|
| Heads, statements, quotes, menu links (`--font-display`) | **Newsreader** | 400 / 500 | H1/H2, big statement lines, quotes; heads tracked +0.03 em (`--track-head`) |
| Titles, UI, buttons (`--font-title`) | **Fustat** | 400 / 500 / 600 | card titles, navigation, buttons (500) |
| Running text (`--font-text`) | **Fustat** | 400 | body, leads, footer; tracking +0.035 em (`--track-text`) |
| Labels, figures in mocks, code (`--font-mono`) | **Geist Mono** | 400 / 500 | small uppercase labels, tabular data in product mocks |

All families are on `rules/allowed-fonts.txt` (free Google Fonts, open licence); nothing needs a licence.

**Weights:** heads and buttons 400, 500 or 600, never 300; body text always 400.

## Why this pair
The display serif carries the quiet, high-end editorial voice of the style: an optical-size serif whose 400 cut stays light at large sizes, so heads never need a 300 weight. Fustat was chosen as the text face because it is the closest width match on the allowed list for the measured text grotesk (cap height equal), so line breaks and the text measure keep their proportions.

## Switching faces
The switch is the font lines and the `@import` in `rules/brand.css` (light block). A font file only downloads when a family is used.

## Text measure
Fustat 16 px: average character width 7.0 px (`--char-w`), so 75 characters ≈ 525 px. Whoever swaps the text face measures the characters per line again and adjusts `--char-w` and the `--measure-*` tokens.
