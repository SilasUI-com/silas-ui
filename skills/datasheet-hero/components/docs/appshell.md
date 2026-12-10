# appshell – app frame, sidebar, page title, toolbar, app panel

**Source (measured, mock scale):** console window frame 1 px `--line-strong`, radius 4, `--page`; no title bar, no address pill; sidebar ≈ 160: switcher row (tile + name + chevron), nav items 11 px `--text-3` with 12 px line icons, mono 10 uppercase group label, active item = accent text on `--accent-surface`; page title 20 px in `--accent` with a small icon; toolbar: 24 px icon buttons, one primary xs button. **Derived:** full-scale sizes, icon rail, drawer, search field, app panel.

## When to use
| Need | Use |
|---|---|
| an app view or a product mock window | `.k-appshell` (+ `--window` for the hairline frame, + `.k-mini` for graphics) |
| a real app screen (the shell IS the page) | `.k-appshell.k-appshell--page` as the body's only frame: ≥ 1 viewport high, no frame, sidebar sticky, drawer fixed to the viewport; `<html data-seitentyp="app">`; no `data-grafik`/`data-k-play` on the shell (text stands still – only charts, live feeds and spinners move) |
| a card inside an app view | `.k-apppanel` |
| terminal / CLI | `.k-console` (console family) |

## HTML
```html
<div class="k-appshell k-appshell--window k-mini" data-grafik data-k-play>
 <div class="k-appshell__body">
 <nav class="k-appshell__side" aria-label="Depot navigation" data-k-part>
 <button class="k-appshell__switch" type="button"><span class="k-appshell__tile">DN</span><span class="k-appshell__name">Depot North</span><svg class="k-icon k-appshell__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg></button>
 <ul class="k-appshell__nav">
 <li><a class="k-appshell__item" href="#" aria-current="page"><svg class="k-icon" …/><span class="k-appshell__label">Shipments</span><span class="k-appshell__count">14</span></a></li>
 <li><a class="k-appshell__item" href="#"><svg class="k-icon" …/><span class="k-appshell__label">Docks</span></a></li>
 </ul>
 <p class="k-appshell__group">Team</p>
 <ul class="k-appshell__nav">…</ul>
 </nav>
 <main class="k-appshell__main">
 <div class="k-appshell__head" data-k-part>
 <button class="k-toolbtn k-appshell__menu" type="button" data-k-nav aria-expanded="false" aria-label="Open navigation"><svg class="k-icon" …menu/></button>
 <h3 class="k-appshell__title"><svg class="k-icon" …/><span>Shipments</span></h3>
 </div>
 <div class="k-toolbar" data-k-part>
 <button class="k-toolbtn" type="button" aria-label="Refresh">…</button>
 <label class="k-search"><svg class="k-icon" …search/><input class="k-search__input" type="search" placeholder="Search bookings" aria-label="Search bookings"></label>
 <span class="k-toolbar__end"><button class="k-btn k-btn--primary k-btn--xs" type="button">New booking</button></span>
 </div>
 <div class="k-datatable k-datatable--bare k-datatable--fade" data-k-part>…</div>
 </main>
 </div>
</div>
```
Mock search with blinking caret: `<span class="k-search" aria-hidden="true"><svg …/><span class="k-search__text">dock 0</span><span class="k-caret k-caret--line"></span></span>` (the caret runs while the window is live – `data-k-play` or `data-k-loop`).

App panel: `<section class="k-apppanel"><header class="k-apppanel__head"><h3 class="k-apppanel__title">Dock 07 · today</h3><span class="k-apppanel__meta">4 slots</span></header><div class="k-apppanel__body">…</div></section>` (`__body--flush` for a table).

## Widths (container queries on the shell itself)
| Shell width | Full scale | `.k-mini` |
|---|---|---|
| wide | sidebar `--side-w` | sidebar 160 |
| ≤ 720 / ≤ 520 | icon rail `--rail-w`, labels visually hidden | same |
| ≤ 480 / ≤ 380 | sidebar becomes a drawer; `.k-appshell__menu` shows | same |
Drawer: toggles `.is-nav-open` from `[data-k-nav]`; Esc or a click on the scrim closes; a ResizeObserver closes it when the shell grows out of drawer mode. Motion: opacity + `--tab-shift` on x, `--dur-menu`, `--ease-menu`.

## Motion
`data-k-play` on the window = ONE entrance (parts with `data-k-part` fade in reading order, `--dur-enter-g`, no rise). Idle loop: a live table inside (`data-k-live`) adds a row with a halo every ~6 s and can trigger a toast; the search caret blinks. All of it pauses offscreen, on hover and under reduced motion.

## Do / Don't
- Do keep one primary button per view (the toolbar's "New …").
- Do use real nav labels of the user's product; one word per item.
- Don't add a title bar, window dots or an address bar (browser chrome; checker GR1), and no shadow on the frame.
- Don't switch the shell by viewport media queries – it switches by its own width.
- Don't put the page title in `--ink`: in this style the app page title is the accent tone (measured).

## Both modes
All colours are roles (`--page`, `--line*`, `--text-*`, `--accent*`); light mode follows the brand file. The drawer's `--shadow-menu` is near invisible in dark (by the source's design) and visible in light.
