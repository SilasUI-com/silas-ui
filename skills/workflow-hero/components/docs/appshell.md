# appshell – app shell: sidebar, icon rail, drawer, top bar, page title, panel

**measured:** the measured reference – app window with sidebar (measured 242 wide, row 28 · 14/500 · radius 8, inactive ink 69.5 %, active surface muted, group head 12/500, icon 15–16), chat/mail app mocks (sidebar 208/237/201), icon rail `w-17` (68, item 60, icon above label, gap 4), window head 34 (pad 6/12, hairline), mock search (surface muted, max. 340). **Derived:** top bar 52 (= `--nav-h`), app title 24/32 (`--fs-h3-md`), panel = white card with `--shadow-floating-2xs`, inner 20.

## Anatomy
`.k-app` (grid sidebar | main column) → `.k-side` (`__brand` + `__brand-name`, `__nav` with `__group` and `__item` [icon, `__label`, `__count`], `__foot` with `__who`) · `.k-app__main` → `.k-topbar` (`__menu`, `__search` + `.k-kbd`, `__end`) · `.k-app__content` → `.k-pagehead` (`__text`: `__crumb`, `__title`, `__sub`; `__actions`) · `.k-tiles` · `.k-appgrid` (main + right column 320; `--even` two equal) · `.k-panel` (`__head`: `__title`, `__meta`, `__actions`; `__foot`; `--flush` for tables).

## Behavior and states
| Width | Sidebar |
|---|---|
| ≥ 1024 | Sidebar 240, sticks (`position: sticky`) |
| 768–1023 | Icon rail 68: icon above label 12, counters/groups/name hidden (force: `.k-app--rail`) |
| ≤ 767 | Drawer from the left (280, at most 85 %), opens via the menu button `[data-k-open="<id of the.k-side>"]`; scrim, focus trap, Esc, focus return:. Button labels `.k-btn__label` in the top bar become invisible (stay readable to screen readers) |

Item: rest ink 69.5 % · hover/active surface muted, ink · focus ring · active with `aria-current="page"`. Modifiers: `.k-app--auto` (height from content, sidebar does not stick – frame, catalog), `.k-app--embed` (in graphics: no drawer, nothing sticks, on mobile the sidebar is dropped), `.k-app--rail`. Rail labels at most 8 characters.

Motion: tone 150 ms; drawer 300 ms `--ease-enter-strong`, 150 ms `--ease-exit` out. Counter on icon button: `.k-iconcount` + `.k-iconcount__n`.

## HTML
```html
<div class="k-app">
 <aside class="k-side" id="side" aria-label="Main navigation">
 <div class="k-side__brand"><svg class="k-glyph" data-tone="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g class="k-glyph__b"><circle cx="12" cy="12" r="9.5"/></g><g class="k-glyph__l k-glyph__soft"><path d="M13.1 5.9 8.4 12.9h3.5l-1 5.2 4.7-7h-3.5l1-5.2Z"/></g></svg><span class="k-side__brand-name">Taktwerk</span></div>
 <nav class="k-side__nav" aria-label="Areas">
 <a class="k-side__item is-active" href="#" aria-current="page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg><span class="k-side__label">Overview</span></a>
 <a class="k-side__item" href="#"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg><span class="k-side__label">Workflows</span><span class="k-side__count">12</span></a>
 <p class="k-side__group">Reports</p>
 <a class="k-side__item" href="#"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg><span class="k-side__label">Costs</span></a>
 </nav>
 <div class="k-side__foot">
 <a class="k-side__item" href="#"><span class="k-avatar k-avatar--sm k-avatar--1" aria-hidden="true">LH</span><span class="k-side__who"><span class="k-side__label">Lena Hoffmann</span><small>Nordwerk GmbH</small></span></a>
 </div>
 </aside>
 <div class="k-app__main">
 <header class="k-topbar">
 <button class="k-icon-btn k-icon-btn--sm k-topbar__menu" type="button" data-k-open="side" aria-label="Open navigation"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></button>
 <div class="k-topbar__search k-input-group"><span class="k-input-group__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></span><label class="k-sr-only" for="q">Search</label><input class="k-input k-input--sm" id="q" type="search" placeholder="Search"><kbd class="k-kbd">⌘K</kbd></div>
 <div class="k-topbar__end">
 <button class="k-icon-btn k-icon-btn--sm k-iconcount" type="button" aria-label="Notifications, 3 new"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0.74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg><span class="k-iconcount__n" aria-hidden="true">3</span></button>
 <a class="k-btn k-btn--sm" href="#"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg><span class="k-btn__label">New workflow</span></a>
 </div>
 </header>
 <main class="k-app__content">
 <div class="k-pagehead"><div class="k-pagehead__text"><p class="k-pagehead__crumb">Nordwerk GmbH</p><h1 class="k-pagehead__title">Overview</h1><p class="k-pagehead__sub">4 workflows need attention</p></div><div class="k-pagehead__actions"><a class="k-btn k-btn--secondary k-btn--sm" href="#">Report</a></div></div>
 <div class="k-appgrid">
 <section class="k-panel"><header class="k-panel__head"><h2 class="k-panel__title">Runs per day</h2><span class="k-panel__meta">Week 49</span></header>…</section>
 <section class="k-panel">…</section>
 </div>
 </main>
 </div>
</div>
```
Notifications as a popover: see (`.k-pop` + `.k-popover`). Mini: `class="k-app k-app--embed k-mini"` inside `.k-window` (last cell).

## Do / Don't
- Do: one page title `.k-pagehead__title` per view (24/32), no marketing H1 48 in apps.
- Do: at most 4 mono metrics per tile row; the fifth as a date (`.k-tile__date`).
- Don't: the website bar `.k-nav` as the app top bar; custom breakpoints for the sidebar.
