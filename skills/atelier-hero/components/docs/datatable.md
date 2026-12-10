# datatable – app data table with sort, filter, selection, bulk bar, paging, row cards

**Source (mini, measured):** rows min 34, text 12/16, dividers ink 6 % (`--row-line`), head divider ink 13 % (`--head-line`), cell gap 10–12, mono id column 11 px · 66 wide at ink 70 %, amounts with tabular figures, status chips 11/16 on 10 % tints, mono column heads 10/14 +0.08em (3-column grid table). **Derived (full):** row 44, head 36, text 14/20, heads mono 11/16 +0.12em, id mono 12/18 · 80 wide; sort, selection, bulk bar, pager and row cards follow the source's component rules (tone hover, ink for state, accent only for actions). Not a pricing table.

## When to use
| Need | Use |
|---|---|
| records with several attributes (invoices, payouts, cases, refunds) | `.k-dtable` in `.k-panel.k-panel--flush[data-k-dtable]` |
| short list without columns | `.k-feed` or a `.k-panel` with `.k-detail` rows |
| label · value facts of one record | `.k-detail` (overlay family) |
| plan comparison on a marketing page | not this – a pricing table |
| opening hours, specs, prices per item, a short timetable on a page | `.k-spec` (below) |

## HTML
```html
<section class="k-panel k-panel--flush" data-k-dtable data-page-size="8" aria-labelledby="inv-title">
 <header class="k-panel__head"><h2 class="k-panel__title" id="inv-title">Invoices</h2><span class="k-panel__meta">synced 2 min ago</span></header>
 <div class="k-panel__body">
 <div class="k-dtable-bar">
 <div class="k-dtable-bar__start">
 <div class="k-filterchips" data-k-select="single" role="group" aria-label="Filter invoices by status">
 <button class="k-filterchip" type="button" aria-pressed="true" data-value="">All <span class="k-filterchip__count">11</span></button>
 <button class="k-filterchip" type="button" aria-pressed="false" data-value="overdue"><span class="k-filterchip__dot k-filterchip__dot--danger"></span>Overdue <span class="k-filterchip__count">2</span></button>
 </div>
 <div class="k-dtable-bulk k-on-dark" data-k-count-label="{n} selected" hidden>
 <span class="k-dtable-bulk__count">0 selected</span>
 <button class="k-btn k-btn--quiet k-btn--sm" type="button"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.536 21.686a.5.5 0 0 0.937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>Send reminder</button>
 <button class="k-icon-btn" type="button" data-k-bulk-clear aria-label="Clear selection"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
 </div>
 </div>
 <div class="k-dtable-bar__end"><button class="k-btn k-btn--secondary k-btn--sm" type="button"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>Export</button></div>
 </div>
 <div class="k-dtable-wrap">
 <table class="k-dtable">
 <caption class="k-sr-only">Invoices, newest first</caption>
 <thead><tr>
 <th scope="col" class="k-dtable__sel"><span class="k-dtable__box"><input class="k-dtable__check k-dtable__all" type="checkbox" aria-label="Select all rows on this page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></th>
 <th scope="col" class="k-dtable__id"><button class="k-dtable__sort" type="button">Invoice<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="k-dtable__sort-down" d="m7 15 5 5 5-5"/><path class="k-dtable__sort-up" d="m7 9 5-5 5 5"/></svg></button></th>
 <th scope="col">Customer</th>
 <th scope="col" class="k-dtable__num"><button class="k-dtable__sort" type="button">Amount<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="k-dtable__sort-down" d="m7 15 5 5 5-5"/><path class="k-dtable__sort-up" d="m7 9 5-5 5 5"/></svg></button></th>
 <th scope="col">Status</th>
 <th scope="col" class="k-dtable__actions"><span class="k-sr-only">Actions</span></th>
 </tr></thead>
 <tbody>
 <tr data-status="overdue">
 <td class="k-dtable__sel"><span class="k-dtable__box"><input class="k-dtable__check" type="checkbox" aria-label="Select INV-3309"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></td>
 <td class="k-dtable__id" data-label="Invoice">INV-3309</td>
 <td class="k-dtable__primary"><div class="k-dtable__text"><a class="k-dtable__title" href="/invoices/3309">Brightwater Dental</a><span class="k-dtable__sub">Net 30 · due 28 Nov</span></div></td>
 <td class="k-dtable__num" data-label="Amount">€2,760.50</td>
 <td data-label="Status"><span class="k-status k-status--danger">Overdue</span></td>
 <td class="k-dtable__actions"><button class="k-icon-btn" type="button" aria-label="Actions for INV-3309"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></button></td>
 </tr>
 <tr class="k-dtable__empty" hidden><td colspan="6"><div class="k-state k-state--inline"><span class="k-state__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><div class="k-state__texts"><p class="k-state__title">No invoices with this status</p><p class="k-state__text">Pick another filter or clear it.</p></div></div></td></tr>
 <tr class="k-dtable__load" aria-hidden="true"><td><span class="k-bone k-bone--dot"></span></td><td><span class="k-bone" style="--w: 70%"></span></td><td><span class="k-bone" style="--w: 60%"></span></td><td><span class="k-bone" style="--w: 50%"></span></td><td><span class="k-bone" style="--w: 50%"></span></td><td></td></tr>
 </tbody>
 </table>
 </div>
 <footer class="k-dtable-pager">
 <p class="k-dtable-pager__info">1–8 of 11</p>
 <div class="k-dtable-pager__nav">
 <button class="k-icon-btn" type="button" data-k-page="prev" aria-label="Previous page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button>
 <span class="k-dtable-pager__pages"></span>
 <button class="k-icon-btn" type="button" data-k-page="next" aria-label="Next page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
 </div>
 </footer>
 </div>
</section>
```
The sort icon is Lucide `chevrons-up-down` with `k-dtable__sort-up` / `k-dtable__sort-down` on its two paths. The page buttons (`.k-dtable-pager__page`) are built by. Without JS the table still reads correctly (all rows shown).

## Cells
| Class | Use |
|---|---|
| `.k-dtable__primary` + `.k-dtable__text` > `.k-dtable__title` (link or span) + `.k-dtable__sub` | the one main cell; may carry a sub line (row then grows with `--row-pad-y`) |
| `.k-dtable__id` | mono id column (`--app-ref-w`, ink 70 %) |
| `.k-dtable__num` | amounts, counts: right, tabular figures; `strong` inside for ink 500 |
| `.k-dtable__muted` | dates, owners (meta colour, no wrap) |
| `.k-dtable__nowrap` | any cell that must stay on one line |
| `.k-status` (`--success`, `--danger`, `--accent`, neutral) | the status cell – never coloured text |
| `.k-dtable__sel` / `.k-dtable__box` / `.k-dtable__check` | selection; `.k-dtable__all` in the head |
| `.k-dtable__actions` | row menu (icon button 28; mini 22) |

## States
| State | How |
|---|---|
| Hover row | tone `--k-row-hover` (ink 3 %), no lift |
| Selected | `tr.is-selected` + `aria-selected` (`--k-row-selected`); head box shows "partly" (indeterminate); filter chips hide and `.k-dtable-bulk` shows (K.hide / ow), count morphs (K.swap) |
| Sorted | `th[aria-sort="ascending"]` / `"descending"`; active half of the icon in ink; values from `td[data-sort]` (ISO dates) or the cell text, amounts sort numerically |
| Filtered | `.k-filterchips` fires `k-filterchange`; rows match on `data-status` (other key: `data-k-filter-key` on the group); rows leave first, then enter |
| Paged | `data-page-size` on the root; info "1–8 of 11" morphs; prev/next disable at the ends |
| Empty | `tr.k-dtable__empty` with `.k-state--inline` across all columns (`colspan`) |
| Loading | `table[aria-busy="true"]` shows only `tr.k-dtable__load` (bones in real row height); JS: `K.dtable.loading(root, true)` |
| Focus | 2 px accent ring on sort buttons, boxes, links, page buttons |
| Narrow (< 480 px of table width; never inside `.k-mini`) | every row becomes a card (container query): selection left, main cell, actions right, all `td[data-label]` as "label · value" lines |

## Do / Don't
- Do: text left, amounts right with tabular figures, one main cell with a link; status as `.k-status`.
- Do: ship the empty row and the load row with every table; give every non-main cell a `data-label` for the phone cards.
- Do: let multi-line rows grow – `--app-row-h` is a minimum.
- Don't: centre cells, zebra stripes, coloured status text, fixed row heights, a second line in cells other than the main cell.
- Don't: raw `<input type="checkbox">` without `.k-dtable__box`, own pagers (`k-pager` is the quote pager of the disclosure family). 

`@replaces` raw `<table>` with own CSS, div grids posing as tables, plugin data grids, hand-made pagination.

## Mini scale
Inside `.k-mini`: row 34, head 28 with mono 10/14 heads, text 12/16, id mono 11/16 · 66 wide, panel inset 16. Graphics use `.k-dtable__box.is-on`, `tr.is-selected` and a visible `.k-dtable-bulk` instead of live controls.

## Simple data table on a page (`.k-spec`)
Two to four columns, no sort or selection: opening hours, specs, prices per item, a timetable. Text role ui 14/20, hairline rows, first column = label (muted), figures tabular; `.k-spec--end` aligns the last column right; `tr.is-now` marks today. Cells never wrap (checker TB1); a table wider than its column (on the phone from about 4 value columns) scrolls sideways inside `.k-spec-wrap`, the label column stays in view. Five or more plans → plans as columns in one `.k-spec`. From 4 value columns add `.k-spec--cards` and `data-label` on every `td`: below 768 px each row becomes a block (row label as title, one line per column) instead of scrolling.
```html
<table class="k-spec k-spec--end"><caption>Opening hours</caption>
 <tbody><tr><th scope="row">Mon–Thu</th><td>8:00–18:00</td></tr><tr class="is-now"><th scope="row">Fri</th><td>8:00–14:00</td></tr><tr><th scope="row">Sat–Sun</th><td>closed</td></tr></tbody>
</table>
```
