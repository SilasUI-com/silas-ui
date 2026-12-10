# stattile – metric tiles and small charts

**measured:** the measured reference – bar list (row 44, px-3, radius 8, fill bar `bg-muted/72` as a share, name 14, secondary value 12 muted, value 14/500 tabular-nums; secondary value visible only from container width xs), mono metric light (`font-mono font-light`), progress `h-1.5` pill on `muted-foreground/16` (≈ `--mock-gray-4`), delta chip (`.k-delta`). **Derived:** tile anatomy, columns with 4 grid lines (hairline guide `--guide-line`). Large line chart: reuse the vignette `.k-vline` (docs/vignette.md §12).

## Parts
| Part | Classes | Sizes |
|---|---|---|
| Tile row | `.k-tiles` (auto-fit, min 200; mini min 128) | gap `--app-gap` |
| Tile | `.k-tile` → `__label` (12/500 muted + icon 14), `__value` (mono `--tile-fs` 36/40 light) + `__unit`, `__foot` (`.k-delta` + meta), `.k-spark`; `__date` instead of a number | inside `--panel-pad` |
| Sparkline | `svg.k-spark[data-tone]` viewBox `0 0 100 32`, `preserveAspectRatio="none"`, `__area`, `__line` (stroke 1.5), `__base` | height `--spark-h` 32 |
| Columns | `.k-barchart[data-reveal]` → `__plot` → `__col[style=--v:0–100]` (+ `.is-hi`, `__val`) → `__bar`; `__axis` | height `--chart-h` 160 |
| | `__val` sits **absolutely** above the bar (`bottom: --v% + 4`), not in the flow – otherwise the highlighted bar shrinks by the label height and looks lower than its neighbours. | |
| Bar list | `ul.k-barlist[data-reveal]` → `__row[style=--v]` (+ `.is-hi` = marked row in `--sel-bg`, without `data-tone`) → tile/glyph, `__label`, `__sub`, `__val` | row `--row-h` 44 |
| Progress | `.k-progress[data-state|data-tone][data-reveal]` → `__fill[style=--v]`; `.k-progress-list` → `.k-progress-row` (`__label`, `__val`, bar) | track `--progress-h` 6 |

Motion: columns, fill bars and progress grow when they become visible (`data-reveal`) with `--dur-roll` `--ease-enter`, stagger `--stagger`; reduced motion = immediate. Hover: column one gray step darker. Accessibility: chart `role="img"` with an `aria-label` that names the values.

## HTML
```html
<div class="k-tiles">
 <div class="k-tile"><p class="k-tile__label"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>Receipts this month</p><p class="k-tile__value">384</p><p class="k-tile__foot"><span class="k-delta k-delta--up"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>+12 %</span>vs. last month</p>
 <svg class="k-spark" data-tone="1" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="k-spark__area" d="M0,29 L16.7,23.5 L33.3,24.9 L50,17.9 L66.7,14.5 L83.3,9.5 L100,3 L100,32 L0,32Z"/><polyline class="k-spark__line" points="0,29 16.7,23.5 33.3,24.9 50,17.9 66.7,14.5 83.3,9.5 100,3"/></svg></div>
 <div class="k-tile"><p class="k-tile__label"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>Next export</p><p class="k-tile__date">January 3</p><p class="k-tile__foot">to Berger accounting firm</p></div>
</div>

<div class="k-barchart" data-reveal role="img" aria-label="Tools 418 euros, travel 269 euros, servers 158 euros">
 <div class="k-barchart__plot"><div class="k-barchart__col is-hi" style="--v:100"><span class="k-barchart__val">€418.20</span><span class="k-barchart__bar"></span></div><div class="k-barchart__col" style="--v:64"><span class="k-barchart__bar"></span></div><div class="k-barchart__col" style="--v:38"><span class="k-barchart__bar"></span></div></div>
 <div class="k-barchart__axis"><span>Tools</span><span>Travel</span><span>Servers</span></div>
</div>

<ul class="k-barlist" data-reveal>
 <li class="k-barlist__row is-hi" style="--v:100"><span class="k-gtile" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg></span><span class="k-barlist__label">Check invoices</span><span class="k-barlist__sub">4,120</span><span class="k-barlist__val">€41.20</span></li>
 <li class="k-barlist__row" style="--v:65"><span class="k-gtile" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.992 16.342a2 2 0 0 1.094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg></span><span class="k-barlist__label">Sort support</span><span class="k-barlist__sub">2,380</span><span class="k-barlist__val">€26.80</span></li>
</ul>

<ul class="k-progress-list">
 <li class="k-progress-row"><span class="k-progress-row__label">Runs in December</span><span class="k-progress-row__val">7,210 / 10,000</span><span class="k-progress" data-reveal role="img" aria-label="72 percent"><span class="k-progress__fill" style="--v:72"></span></span></li>
</ul>
```

## Do / Don't
- Do: at most 4 mono metrics per row, the fifth as a date; highlight one column (`.is-hi`), the rest gray.
- Do: short axis labels (≤ 7 characters with 6 columns), otherwise a bar list.
- Don't: pie charts, gradients, more than one tone per chart, skeleton bars instead of values.
