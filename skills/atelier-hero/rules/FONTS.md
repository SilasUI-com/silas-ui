# Fonts

| Role | Family | Weights | Job |
|---|---|---|---|
| Heads, figures, quotes (`--font-head`) | **Momo Trust Sans** | 400 / 500 / 600 | H1 46/50, H2 40/44 and 32/41.6, big figures, quote cards |
| Lead lines and the primary button label (`--font-lead`) | **Hanken Grotesk** | 400 / 500 / 600 | lead 20/28, primary CTA 16; a second voice next to the heads |
| Text, UI, buttons (`--font-text`) | **Inter** | 400 / 500 / 600 | body, navigation, secondary buttons, footer |
| Labels, mock data, code (`--font-mono`) | **Geist Mono** | 400 | 11–13 px, uppercase labels with +0.1–0.12 em tracking |
| Long-form pull quote (`--font-quote`) | **PT Serif** | 400 | article pages only |

All families are on `rules/allowed-fonts.txt` (free Google Fonts, open licence); nothing needs a licence.

**Weights:** heads and buttons 400, 500 or 600, never 300; body text always 400.

## Alternative pair

The switch is one line in the light block of `rules/brand.css` (`--font-head … --font-lead`); the import loads the active pair and the alternative, and a font file only downloads when a family is used. Alternative, measured against the active pair (4 headlines, 48 px / 400, tracking 0):

| Role | Active | Alternative | Width Δ | x-height Δ | Cap Δ | Word space Δ |
|---|---|---|---|---|---|---|
| `--font-head` (H1, H2, figures, quotes) | Momo Trust Sans | Mona Sans | −2.5 % | −0.9 % | −2.8 % | −8 % |
| `--font-lead` (lead lines, primary CTA label) | Hanken Grotesk | Funnel Sans | +0.2 % | +1.4 % | −3.2 % | −5 % |

Word space counts: heads run at −0.04 em, so a narrow space glues words together. A face that matches the shape but has a much narrower space (Plus Jakarta Sans: −32 %) reads as one word on the phone.

## Why Hanken Grotesk for the lead line

Candidates were measured on three headlines (48 px / 400) for width, x-height and cap height. All six inside ±3 % width keep the line breaks; among them Hanken Grotesk has the smallest x-height and cap-height deviation (+1.5 % width, +2.3 % x-height, −0.4 % cap), so the line keeps its proportions as well as its length. Runner-up: Figtree.

## Why PT Serif for pull quotes

Measured on two pull quotes (48 px / 400): PT Serif −1.6 % width, −2.0 % x-height, +1.4 % cap height. Runner-up: Lora. Only two sample lines existed; re-check on a long article of your own.

## Text measure

Inter 16 px: average character width 7.665 px; 14 px: 6.707 px. 75 characters ≈ 575 px at 16 px. Whoever swaps the text face measures the characters per line again and adjusts `--measure-*`.
