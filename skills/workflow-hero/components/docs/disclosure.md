# disclosure – expand and toggle

One anatomy for everything: **trigger (button) → state sign → content**. State via `components.js` (no library): `aria-expanded` / `aria-selected` + `.is-open`. Set the initial state correctly in the HTML. Event `k:change` (`detail.index`, `detail.value`) on accordion and tabs – this is how a section switches e.g. prices month/year.

**Motion in one line:** autoplay line linear over 6.57 s, panel crossfade 500 ms; accordion height 200 ms `--ease-out`, chevron rotates 90° in 200 ms `--ease-standard`; tabs indicator glides (width + path) 200 ms `--ease-standard`; rail description expands 200 ms `--ease-soft` (measured 250, not on the scale); mobile menu: overlay 300 ms, items 200 ms `--ease-enter` staggered.

## What replaces what
| Need | Component |
|---|---|
| FAQ, questions full width (like the pricing page) | `.k-accordion` (trigger 64 h, 14/500, chevron right, lines) |
| FAQ in a narrow column, framed | `.k-accordion--card` (rows 44 h) |
| Details with plus instead of chevron | `.k-accordion--plus` + icon `plus` (rotates 45°) |
| Month/year, 2–3 options | `.k-tabs--segment` (32 h) + `.k-tab__badge` |
| Switch views (modules, areas) | `.k-tabs` (segment bar, gliding indicator) |
| Quiet tabs in content | `.k-tabs--line` (derived) |
| Feature list that switches a graphic next to it | `.k-tabs--rail` (vertical, description expands) |
| Mobile navigation | `.k-menu` (in `.k-nav`, see navfoot) |

## FAQ accordion (at most one open; `data-k-multi` = several)
```html
<div class="k-accordion" data-k-accordion>
 <div class="k-accordion__item is-open">
 <h3 class="k-accordion__heading"><button class="k-accordion__trigger" type="button" aria-expanded="true" aria-controls="q1-p" id="q1-t">
 <span>What counts as a run?</span><svg class="k-icon k-accordion__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg>
 </button></h3>
 <div class="k-accordion__panel" id="q1-p" role="region" aria-labelledby="q1-t"><div class="k-accordion__inner"><div class="k-accordion__body">
 <p>Answer in 14/22.75 (paragraph 1.625), muted, at most 75 characters per line.</p>
 </div></div></div>
 </div>

</div>
```
Framed: `class="k-accordion k-accordion--card"`. The list sits 48 below the head (`--head-to-content`).

## Tabs, segment, line
Indicator span as the first child; sets `--k-x`/`--k-w`. Panels with `role="tabpanel"` and `hidden`.
```html
<div class="k-tabs k-tabs--segment" role="tablist" aria-label="Billing">
 <span class="k-tabs__indicator" aria-hidden="true"></span>
 <button class="k-tab" role="tab" type="button" aria-selected="true" data-value="monat">Monthly</button>
 <button class="k-tab" role="tab" type="button" aria-selected="false" data-value="jahr">Yearly <span class="k-tab__badge">−20 %</span></button>
</div>

<div class="k-tabs" role="tablist" aria-label="View">
 <span class="k-tabs__indicator" aria-hidden="true"></span>
 <button class="k-tab" role="tab" type="button" id="t1" aria-selected="true" aria-controls="t1-p"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg> Workflows</button>
 <button class="k-tab" role="tab" type="button" id="t2" aria-selected="false" aria-controls="t2-p"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1.86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1.78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg> Triggers</button>
</div>
<div class="k-tabpanel" role="tabpanel" id="t1-p" aria-labelledby="t1">…</div>
<div class="k-tabpanel" role="tabpanel" id="t2-p" aria-labelledby="t2" hidden>…</div>
```
Line tabs: `class="k-tabs k-tabs--line"`. Full width: `--block`.

**Scrolling tab bar (`.k-tabs-scroll`)** – rule: **never set `overflow` on `.k-tabs`; to scroll, put the bar inside `.k-tabs-scroll`.** Reason: the progress line (10 px below the pill) and the focus ring stick out beyond the bar. If `overflow-x: auto` sits on the bar itself, `overflow-y` automatically becomes `auto` – the bar scrolls vertically, the line is clipped and the left edge of the first segment is missing. The wrapper scrolls only horizontally (`overflow-y: hidden` explicitly), has room at the bottom for the overhang (`padding-bottom` = `--k-tabs-ueberhang`, equal negative `margin-bottom` → layout height unchanged), 2 px at the sides/top for ring and focus ring (with negative marg, the bar still aligns), hides the scrollbar and moves the active tab into view horizontally on click, keyboard and autoplay (`scroll-padding-inline` 16, the page never scrolls along). Check rule L1 (`L1s` unwanted scroll container, `L1k` overflow on `.k-tabs`).
```html
<div class="k-tabs-scroll">
 <div class="k-tabs" role="tablist" aria-label="Tool" data-autoplay="6570">…</div>
</div>
```
Centering, width, hiding with a single tab: on the wrapper (`.k-tabs-scroll`), not on the bar.

```js
document.querySelector('[aria-label="Billing"]').addEventListener("k:change", function (e) {
 document.documentElement.dataset.abrechnung = e.detail.value; /* switch prices via CSS/JS */
});
```

## Rail tabs (showcase navigation)
**Hanging surface:** `.k-tabs--rail` has `margin-inline: calc(var(--k-hang) * -1)` and inner padding `--k-hang` (16, measured `-mx-4 px-4`): text stands on the column edge like the head, the active/hover surface sticks out 16 px. No overhang inside `.k-window`/`.k-card`/`.k-stage`. Check rule X2.

```html
<div class="k-tabs k-tabs--rail" role="tablist" aria-label="Features" aria-orientation="vertical">
 <button class="k-tab" role="tab" type="button" aria-selected="true" aria-controls="g1"><span class="k-tab__title">Collect data</span><span class="k-tab__desc"><span>Connect sources and import entries.</span></span></button>
 <button class="k-tab" role="tab" type="button" aria-selected="false" aria-controls="g2"><span class="k-tab__title">Get it checked</span><span class="k-tab__desc"><span>Rules flag outliers.</span></span></button>
</div>
```
Next to it, the graphic as panels (`g1`, `g2`); arrow keys up/down.

## Autoplay with progress line (`data-autoplay`)
The default for showcase and tab patterns with a graphic (T7, T28, T29, T30): attribute on `.k-tabs` (segment, line, rail) or `[data-k-accordion]`, value = cycle in ms; a progress element in each entry.
```html
<div class="k-tabs k-tabs--rail" role="tablist" aria-label="Features" aria-orientation="vertical" data-autoplay="6570">
 <button class="k-tab" role="tab" type="button" aria-selected="true" aria-controls="p1"><span class="k-tab__title">…</span><span class="k-tab__progress" data-progress aria-hidden="true"></span></button>
 …
</div>
<div class="k-accordion k-accordion--card" data-k-accordion data-autoplay="6570">
 <div class="k-accordion__item is-open"><span class="k-accordion__progress" data-progress aria-hidden="true"></span>…</div>
</div>
```
- **Cycle 6570 ms, switch 500 ms:** measured live on T7 (6574 ms per panel). Allowed 5000–8000 (check M5).
- **Line:** 2 px, visible only in the active entry (track `--line`, fill ink; on dark `--dline`/white), grows linearly over the cycle via `scaleX` only; its `animationend` advances – line and switch stay in sync. Position only inside the padding or on the component's own line: rail 16/16 with its own space below the description, line tabs on the underline, accordion on the divider.
- **Pill tabs (default, segment, block):** the same 2 px ink line as all other progress indicators, below the active pill outside the bar (one progress style per page).
- **Pause:** hover over the section (`[data-k-autoplay-scope]`, otherwise the `section`), keyboard focus inside (`:focus-visible`), outside the viewport. Afterwards the line continues from where it stopped. A click selects immediately and restarts the line.
- **Switch:** panels crossfade – the new one stands underneath immediately, the old one lies absolutely on top (`inert`) and dissolves in 500 ms (`--dur-roll`, `--ease-standard`). No hard cut, no height jump (equal-height panels). `k:change` carries `detail.auto = true`; rebuilds the rows in the new panel.
- **Reduced motion:** no autoplay, line hidden, panel switches without a fade.

## Mobile menu
Markup and burger are in `docs/navfoot.md`; the sheet (`.k-menu`) belongs to this anatomy: sub-rows are triggers with `data-k-toggle` + chevron that rotates 90° when opened. Esc closes, focus stays in the menu, the page does not scroll.

## Keyboard
Accordion: arrow up/down, Home/End between triggers. Tabs: arrow left/right (rail: up/down), Home/End; only the active tab is in the tab order.

## Do / Don't
- Do: first FAQ row open, the rest closed. Don't: all open, or answers longer than ~4 lines.
- Do: segment for 2–3 options. Don't: segment with 5+ entries (then tabs or a select).
- Do: panel switch without a height jump (equal-height panels), autoplay with a line in showcase/tab patterns. Don't: custom slide animations, autoplay without a visible line or without pause on hover/focus.
- Do: a scrolling bar always inside `.k-tabs-scroll`. Don't: `overflow-x: auto` on `.k-tabs` (scrolls vertically, clips progress line and edge).
- Do: chevron right, muted, 16. Don't: mix plus and chevron in the same list.
