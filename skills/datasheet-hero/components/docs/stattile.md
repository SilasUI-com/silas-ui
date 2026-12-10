# stattile – stat tiles, stat band, spec mini card

**Stat tiles: OWN FORMAT, NO SOURCE EVIDENCE** – stat tiles were not seen in the source. Built quietly from its rules: mono label above, value in `--fs-title` (or `--fs-h2` for `--lg`) at weight 400 with tabular figures, unit in `--text-3` (two-tone), delta in a meaning role, optional sparkline stroke in `--accent`.
**Spec mini card: measured** (compute page): `--surface-2`, rows divided by 1 px `--line`, label mono 11 uppercase `--text-3` left, value 12 `--text` right, ≈ 290 wide.

**Figure relations:** the value in the title (or h2) role; **the unit and the label in text tracking** (`--font-unit`, `--ls-unit` – never the mono `--ls-label`); the delta on the baseline, coloured by meaning (`--accent` up-good, `--error` down-bad); tabular figures. Number ÷ label = 2.5 (title 25 / label 10), `--lg` 3.6, phone 1.67 (`hierarchie.zahl_zu_label`). *Why:* a tracked unit reads as a separate label and breaks the number; a coloured delta without meaning is decoration.
Good: `9 412 pallets` with "pallets" in text tracking, `+4 %` green on the baseline. Bad: `9 412 P A L L E T S` in mono tracking under the number.

## When to use
| Need | Use |
|---|---|
| 2–5 headline figures of a view | `.k-stats` band of `.k-stat` |
| one hero figure with trend | `.k-stat.k-stat--lg` + `.k-stat__spark` |
| label · value facts of one object | `.k-spec` |

## HTML
```html
<div class="k-stats">
 <div class="k-stat">
 <span class="k-stat__label">Trailers on site</span>
 <p class="k-stat__value">23<span class="k-stat__unit">/ 30</span></p>
 <div class="k-stat__foot"><span class="k-stat__delta k-stat__delta--up">+4</span><span>since 06:00</span></div>
 </div>
 …
</div>

<div class="k-stat k-stat--lg">
 <span class="k-stat__label">Throughput today</span>
 <p class="k-stat__value">9 412<span class="k-stat__unit">pallets</span></p>
 <svg class="k-stat__spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,22 20,21 40,17 60,13 80,10 100,4"/></svg>
 <div class="k-stat__foot"><span class="k-stat__delta k-stat__delta--up">+8 %</span><span>forecast 10 200</span></div>
</div>

<div class="k-spec">
 <div class="k-spec__row"><span class="k-spec__label">Carrier</span><span class="k-spec__value">Nordfracht</span></div>
 <div class="k-spec__row"><span class="k-spec__label">Weight</span><span class="k-spec__value">11.4 t</span></div>
</div>
```
Delta modifiers: `--up` (accent), `--down` (error), `--flat` (dim). The band wraps by its own width (auto-fit, min 160).

## Do / Don't
- Do keep the value at weight 400; hierarchy by size and tone (rule 1).
- Do state what "up" means in the foot line ("vs last Tue", "target 35").
- Don't fill the sparkline area or add axes; one 1.5 px accent stroke.
- Don't colour the whole tile by status.

## Both modes
Roles only; `--surface-2` band and `--accent` stroke follow the brand file in light mode.
