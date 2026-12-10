# grid – Free balanced card grid

`.k-grid` lays out ANY card set outside the patterns (features, benefits, plans, people) with the same balanced-rows rule as the pattern grids. CSS, demo.

| Items | Desktop (≥ 1024) |
|---|---|
| 1–4 | n equal columns |
| 5 / 6 | 3 + 2 / 3 + 3 |
| 7 / 8 | 4 + 3 / 4 + 4 |
| 9 / 10 / 11 | 3 + 3 + 3 / 4 + 3 + 3 / 4 + 4 + 3 |
Tablet: 2 columns, an odd last card spans the row. Phone: 1 column. Cards in a row always share their height (grid stretch, checker G1); each card decides where extra height goes (plan: under the list, person: above the chips). `.k-grid--start` was removed (re-test v2: docs and checker disagreed).
Why: both content tests wrote a 12-column 3 + 2 grid in page CSS because the rule lived only inside the patterns; a lone last card reads as forgotten.

```html
<div class="k-grid">
 <article class="k-card"><div class="k-card__body"><h3 class="k-card__title">…</h3><p class="k-card__text">…</p></div></article>

</div>
```
Never set columns per page; `--cols` only when the content needs fewer columns than the count (e.g. `--cols:2` for two long cards).
