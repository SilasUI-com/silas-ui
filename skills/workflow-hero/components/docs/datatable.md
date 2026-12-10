# datatable – data table, status chip, bulk bar, pagination, row cards

**measured:** the measured reference – invoice mock (head 20 · 10/500 muted, row 28 dashed, grid `1fr 40 64 72` with gap 12, amounts right-aligned), bar list (row 44, px-3, values 14/500 tabular-nums, secondary value 12 muted), status chip (20 high, 12, pad 2/8, surface muted, pill), dark pill (`bg-ink rounded-full`) as the bulk bar. **Derived:** sort head, selection column, pagination, row cards. **Not** the plan table `.k-table` (centered, 57 high).

Sizes: row `--row-h` 44 · head `--row-h-head` 36 (12/500 muted, sticky) · cell `--cell-pad-x` 12, first/last cell `--panel-pad` (text aligns with the panel head) · number `.is-num` right, 14/500 tabular-nums · chip `.k-tag` 20.

## Anatomy
`.k-panel.k-panel--flush[data-k-dtable][data-page-size]` → `.k-panel__head` · `.k-dtable-bar` (`.k-dtable-bar__filters.k-fchips` ⇄ `.k-bulkbar` [`__count`, ghost buttons, `[data-k-bulk-clear]`], `.k-dtable-bar__end` with search `input[data-k-dtable-search]`) · `.k-dtable-wrap` → `table.k-dtable` (`th` with `.k-dtable__sort`; columns `.k-dtable__sel`, `.k-dtable__primary` with `.k-dtable__main`/`__text`/`__link`/`__sub`, `.is-num`, `.is-muted`, `.k-dtable__nowrap`, `.k-dtable__actions`; rows `tr[data-status]`, `.k-dtable__empty`, `.k-dtable__load`) · `.k-pager` (`__info`, `__nav`, `__pages`, `__page`, `[data-k-page="prev|next"]`).

## States
| State | Implementation |
|---|---|
| Row hover | Tint `--hover-tint`; the whole row is clickable via `.k-dtable__link` (opens e.g. a `[data-k-open]` drawer) |
| Selected | `tr.is-selected` surface muted; head checkbox "partial"; filters give way to the dark bulk pill (`kMotion.hide/show`), counter morphs (`kMotion.swap`) |
| Sorted | `th[aria-sort="ascending|descending"]`, arrow up/down dark; cell text is parsed as German-format numbers/dates (1.234,56) – for other formats set `td[data-sort]` with a plain integer key (e.g. cents, `202612040942` for a date) |
| Filtered | `.k-fchips` → `k-filterchange` → `tr[data-status]` (other field: `data-k-filter-key`), FLIP via `kMotion.filter` |
| Empty | `tr.k-dtable__empty` with `.k-state--inline` across all columns (`colspan`) |
| Loading | `table[aria-busy="true"]` shows only `tr.k-dtable__load` with `.k-bone` at real row height; `kDtable.loading(root, true)` |
| Focus | Row link: line top/bottom in `--accent`; sort head, checkboxes, pages with ring |
| < 600 px table width | Rows become cards (container query): selection left, main cell, actions right, other cells as "label … value" from `data-label` |
| `.k-mini` | Row 28, head 24, text 13, dashed lines |

Status chip: `.k-tag[data-state="ok|warn|fail|info|done"]` (dot in status color, text stays ink), `[data-tone]` for pastel, `.k-tag--line` outline 22, `.k-tag--plain` without dot.

## HTML
```html
<section class="k-panel k-panel--flush" data-k-dtable data-page-size="8" aria-labelledby="t">
 <header class="k-panel__head"><h2 class="k-panel__title" id="t">Recent runs</h2><span class="k-panel__meta">2 min ago</span></header>
 <div class="k-dtable-bar">
 <div class="k-dtable-bar__filters k-fchips" data-k-select="single" role="group" aria-label="Filter by status">
 <button class="k-fchip" type="button" aria-pressed="true" data-value="">All <span class="k-fchip__count">12</span></button>
 <button class="k-fchip" type="button" aria-pressed="false" data-value="fail"><span class="k-fchip__dot" data-state="fail"></span>Errors <span class="k-fchip__count">2</span></button>
 </div>
 <div class="k-bulkbar k-on-dark" hidden><span class="k-bulkbar__count">0 selected</span><button class="k-btn k-btn--ghost k-btn--sm" type="button"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>Export</button><button class="k-icon-btn k-icon-btn--sm" type="button" data-k-bulk-clear aria-label="Clear selection"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>
 <div class="k-dtable-bar__end"><div class="k-input-group"><span class="k-input-group__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span><label class="k-sr-only" for="dq">Search</label><input class="k-input k-input--sm" id="dq" type="search" placeholder="Search" data-k-dtable-search></div></div>
 </div>
 <div class="k-dtable-wrap">
 <table class="k-dtable">
 <caption class="k-sr-only">Recent runs</caption>
 <thead><tr>
 <th scope="col" class="k-dtable__sel"><label class="k-check"><input class="k-check__input k-dtable__all" type="checkbox" aria-label="Select all rows"><span class="k-check__box"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></label></th>
 <th scope="col"><button class="k-dtable__sort" type="button">Workflow<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="k-sort-down" d="m7 15 5 5 5-5"/><path class="k-sort-up" d="m7 9 5-5 5 5"/></svg></button></th>
 <th scope="col" class="is-num"><button class="k-dtable__sort" type="button">Cost<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="k-sort-down" d="m7 15 5 5 5-5"/><path class="k-sort-up" d="m7 9 5-5 5 5"/></svg></button></th>
 <th scope="col">Status</th>
 <th scope="col" class="k-dtable__actions"><span class="k-sr-only">Actions</span></th>
 </tr></thead>
 <tbody>
 <tr data-status="ok">
 <td class="k-dtable__sel"><label class="k-check"><input class="k-check__input k-dtable__check" type="checkbox" aria-label="Select Check invoices"><span class="k-check__box"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></label></td>
 <td class="k-dtable__primary"><div class="k-dtable__main"><span class="k-gtile" data-tone="5"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg></span><div class="k-dtable__text"><a class="k-dtable__link" href="#detail" data-k-open="detail">Check invoices</a><span class="k-dtable__sub">Inbox</span></div></div></td>
 <td data-label="Cost" class="is-num" data-sort="124">€1.24</td>
 <td data-label="Status"><span class="k-tag" data-state="ok">Done</span></td>
 <td class="k-dtable__actions"><button class="k-icon-btn k-icon-btn--sm" type="button" aria-label="Actions for Check invoices"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></button></td>
 </tr>
 <tr class="k-dtable__empty" hidden><td colspan="5"><div class="k-state k-state--inline"><span class="k-state__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><p class="k-state__title">No runs found</p><p class="k-state__text">Reset the filters or search differently.</p></div></td></tr>
 </tbody>
 </table>
 </div>
 <footer class="k-pager"><span class="k-pager__info">1–8 of 12</span><div class="k-pager__nav"><button class="k-icon-btn k-icon-btn--sm" type="button" data-k-page="prev" aria-label="Previous page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button><span class="k-pager__pages"><button class="k-pager__page" type="button" aria-current="page">1</button><button class="k-pager__page" type="button">2</button></span><button class="k-icon-btn k-icon-btn--sm" type="button" data-k-page="next" aria-label="Next page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button></div></footer>
</section>
```
The sort icon in the head is Lucide `chevrons-up-down` with the classes `k-sort-up` / `k-sort-down` on the two paths. Loading: `<tr class="k-dtable__load" aria-hidden="true"><td><span class="k-bone" style="--w:70%"></span></td>…</tr>`. Mini with selection and bulk pill:, last cell (`.k-check__box.is-on`, `.k-fchip.is-on`).

## Do / Don't
- Do: text left, numbers right, one main cell with a link; status as `.k-tag`, never as colored text.
- Do: ship an empty row and a loading row with every table.
- Don't: `.k-table` (plan comparison) for data; centered cells; zebra stripes; raw `<input>` without `.k-check`.
