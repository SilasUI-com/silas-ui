# List – repeated content

Feature columns, value rows, product tiles, logo wall, big metrics, stat strip, plan cards, check rows, article rows, chip marquee. Counts are never capped: grids reflow, rows continue.

`@replaces: feature grid, benefit list, product grid, logo cloud, stats, pricing cards, blog list, integration marquee`

## When to use / not for
| Class | When | Count logic |
|---|---|---|
| `.k-feats` / `.k-feat` | icon → sans title → mono text (slab, band) | auto-fit ≥ 240, ideal 3 |
| `.k-rows` / `.k-row` | icon · mono title + mono text, hairlines | 3–6 rows, any count |
| `.k-tiles` / `.k-tile` | square mini stage + sub-3 title + body | 4 / 2 / 1 per row, ideal 4 or 8; 5/9 → `.k-tile--lead` (2 × 2), 3/7 → head as first cell `.k-tiles__head`, 6 → `.k-tiles--3`; `.k-tiles--mirror` = lead or head on the right (T11 doc) |
| `.k-logos` | user logos, grayscale, 4 per row | multiples of 4 look calm |
| `.k-metrics` | 2–3 huge figures with mono captions | ≤ 4 per section |
| `.k-statstrip` | 3–4 figures in hairline cells | 3–4 |
| `.k-plans` / `.k-plan` | pricing; `.is-featured` = white card + strong line; unit ≤ 16 characters beside the price, longer → `.k-plan__unit` on its own line in every plan | 2–4; 4 = 4 across from 1280, 2 × 2 from 768 to 1279 (never 3 + 1) |
| `.k-articles` / `.k-article` | date/category · title · read | any |
| `.k-compare` (in `.k-compare-scroll`) | comparison us vs. alternatives (S18): `<table>` with `thead` mono caps, `tbody th` criterion, `.is-ours` column on the card tone, `.k-compare__mark` (+ `.is-no`) glyphs | 3–8 criteria, 2–4 columns; cells are one line (≤ 4 words); from 3 columns add `.k-compare--cards` + `data-col` on every `td`: rows become cards below 768 px |
| `.k-marquee` + `.k-chip` | two rows, the second reverse; duplicate the chips with `aria-hidden` | ≥ 8 chips per row |

## Copy-paste HTML
```html
<div class="k-rows"><div class="k-row"><svg class="k-row__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg><p class="k-row__title">Checks before it hands back</p><p class="k-row__text">Tests and linters run on every branch.</p></div></div>
```

```html
<div class="k-compare-scroll"><table class="k-compare"><thead><tr><th scope="col">Criterion</th><th scope="col" class="is-ours">Us</th><th scope="col">Alternative</th></tr></thead>
<tbody><tr><th scope="row">Reading interval</th><td class="is-ours"><span class="k-compare__mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>Every 60 s</span></td><td><span class="k-compare__mark is-no"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>Weekly visit</span></td></tr></tbody></table></div>
```

## Do / Don't
- Do give every tile a different scene (table, terminal, chart, graph) – never the same mock four times.
- Do keep plan rhythm to 13 / 25 px.
- Don't use real third-party logos as placeholders; use the user's or text wordmarks.
