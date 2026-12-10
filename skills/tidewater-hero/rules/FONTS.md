# Fonts

| Role | Family | Weights | Why |
|---|---|---|---|
| Heads, UI, body (`--font-head`, `--font-text`) | **Geist** (open licence, Google Fonts) | 400 / 500 / 600 | calm grotesque that keeps headings light at 400 |
| Leads in builder sections, labels, buttons, meta, code (`--font-mono`) | **Geist Mono** (open licence, Google Fonts) | 400 / 500 | the mono voice is the style's typographic signature |

Both families are on `rules/allowed-fonts.txt`; nothing needs a licence.

Weights: headings 400 (`--display-weight` can raise the display size to 500), buttons and labels 400 mono uppercase (small label roles only – headings are never in capitals), body 400. Never 300; 600 only for a wordmark stand-in if the user's logo is text.

Loading: one `@import` at the top of the brand file (`family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap`); the page `<head>` repeats the same URL as a stylesheet link after two preconnects (`rules/head.html`), so nothing swaps late.

Measures: `--char-w` 7.4 px (Geist 16), `--char-w-mono` 9.6 px (Geist Mono 16) – used for `--measure-text` (75 ch) and `--measure-mono` (62 ch). Whoever swaps the text face measures the characters per line again and adjusts `--measure-*`.
