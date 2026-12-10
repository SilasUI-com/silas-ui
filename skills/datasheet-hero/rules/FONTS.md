# Fonts

| Role | Family | Weights | Job |
|---|---|---|---|
| Headings, body, UI (`--font-text`) | **IBM Plex Sans** | 400 / 500 | every heading and running text; heads at 400, emphasis at 500 |
| Labels, buttons, captions, terminals (`--font-mono`) | **IBM Plex Mono** | 400 | the datasheet voice: uppercase labels, figures, code |

All families are on `rules/allowed-fonts.txt` (free Google Fonts, open licence); nothing needs a licence.

**Weights:** headings and buttons 400, 500 or 600, never 300; body text always 400.

**Width compensation** (brand tokens in `rules/brand.css`, so another brand resets them): `--track-head: -0.015em` (headings ≥ 36 px about 3 % narrower), `--track-k: 0.5` (small sizes keep half of the measured positive tracking), `--char-w: 7px` → `--measure-text` = 75 × 7 = 525 px. Measure the character width on rendered body text (checker T4 names it), never scale it from a headline test. Whoever swaps the text face measures again and adjusts `--char-w`.
