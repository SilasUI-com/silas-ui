# appshell – app frame, page head, panel, product window

**Source:** product mocks on the reference (white mock card r6, pad 14·16·16, `--shadow-xs`, head title 13/500 + meta 12, divider ink 13 %); top bar = nav height 60 (measured). **Derived:** sidebar 240 on the hero's band surface (`--dark` + on-band roles), current item in the band primary, icon rail 56 on tablet, drawer on phone, app page title Inter 20/500/28. Responsive by **container** width (`.k-appshell` is the container), so the same markup works in a page, a demo frame or a graphic.

## Brand cue (why the sidebar is a band)
Landing and app must read as ONE brand at a glance. The landing's strongest cue is the dark hero band with the primary button (T1), so the app carries exactly that: `.k-appshell__side` takes the band surface `--dark` and the on-band text roles (`--on-dark`, `--on-dark-2`, `--on-dark-3`), and the current item takes `--band-primary` / `--on-band-primary` like the hero's button. No class needed – the shell does it by default.
- **Main button** in the light content area (`.k-appshell__ma.k-btn--primary`) is the hero button: `--band-primary` fill, `--on-band-primary` text, no edge and no inset shadow, for every brand – also when the fill is pale on white (the text contrast carries it).
- **Dark mode** follows the band rule by itself (every value is a band role): the sidebar turns into the light band, the page stays dark, depth stays.
- **Brands:** only band roles, so every brand keeps its checked pairs (on-dark-1…3 on `--dark`, on-band-primary on band-primary, band-primary on `--dark` ≥ 3:1). The original's cream-on-orange current item is the owner's button pair (3.1:1, `kontrast.ausnahmen`).
- **One band per screen:** the top bar stays on the page ground, like one dark band per landing page. A primary button inside the sidebar is the band primary; on the page it stays the page primary.

| Need | Use |
|---|---|
| whole app / dashboard frame | `.k-appshell` with `.k-appshell__side` + `.k-appshell__main` |
| page title row with actions | `.k-apphead` |
| any white card at app density (table, list, feed, form) | `.k-panel` (`.k-panel--flush` when a table runs edge to edge) |
| product picture on a marketing page | `.k-window` inside `.k-stage.k-mini` |
| marketing card, step card | not this – `card` family |

## HTML
```html
<div class="k-appshell">
 <aside class="k-appshell__side" aria-label="Main navigation">
 <a class="k-appshell__brand" href="/"><svg class="k-glyph" viewBox="0 0 20 20" aria-hidden="true"></svg><span class="k-appshell__brand-name">North Pier Ops</span></a>
 <nav class="k-sidenav" aria-label="Sections">
 <a class="k-sidenav__item" href="/overview" title="Overview"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg><span class="k-sidenav__label">Overview</span></a>
 <a class="k-sidenav__item" href="/invoices" title="Invoices" aria-current="page"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg><span class="k-sidenav__label">Invoices</span><span class="k-sidenav__count">12</span></a>
 <p class="k-sidenav__group">Workspace</p>
 <a class="k-sidenav__item" href="/settings" title="Settings"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg><span class="k-sidenav__label">Settings</span></a>
 </nav>
 </aside>
 <div class="k-appshell__scrim"></div>
 <div class="k-appshell__main">
 <header class="k-appshell__top">
 <button class="k-icon-btn k-appshell__menu" type="button" data-k-appshell-menu aria-expanded="false" aria-label="Open navigation"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></button>
 <nav aria-label="Breadcrumb"><ol class="k-appshell__crumbs"><li><a href="/finance">Finance</a></li><li><span aria-current="page">Invoices</span></li></ol></nav>
 <div class="k-appshell__actions">
 <button class="k-icon-btn" type="button" aria-label="Search"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg></button>
 <span class="k-appshell__avatar" data-slot="portraet" aria-label="Signed in as Ines Moreau"><img src="images/avatar-128/…webp" width="128" height="128" alt=""></span>
 </div>
 </header>
 <main class="k-appshell__body">
 <div class="k-apphead">
 <div class="k-apphead__text"><h1 class="k-apphead__title">Invoices</h1><p class="k-apphead__meta">148 open · synced 2 min ago</p></div>
 <div class="k-apphead__actions"><button class="k-btn k-btn--secondary" type="button">Export</button><button class="k-btn k-btn--primary" type="button">New invoice</button></div>
 </div>
 <div class="k-appshell__grid">
 <section class="k-panel">
 <header class="k-panel__head"><h2 class="k-panel__title">Due this week</h2><span class="k-panel__meta">5 invoices</span></header>
 <div class="k-panel__body">…</div>
 <footer class="k-panel__foot"><p class="k-panel__sum">Total <b>€11,840.50</b></p></footer>
 </section>
 </div>
 </main>
 </div>
</div>
```
Breadcrumb: the crumbs list sits in `<nav aria-label="Breadcrumb">` (a landmark; a bare list reads as body text). Avatar: `data-slot="portraet"` – the user's photo as `<img>` fills the circle (CSS crops it); two-letter initials only as the load-failure fallback inside app mocks.
Charts in a real app: `.k-bars` (format.md) works at full density inside `.k-panel`; inside `.k-appshell__body` its axis labels keep `--divider-gap` below the axis line and the value label follows the 12 px meta weight (400) – the accent bar carries the highlight. Line charts with many points: `svg.k-spark` (format.md §9).
Height: the shell fills the viewport (`100dvh`) and scrolls inside `.k-appshell__main`; set `--k-appshell-h` to give it another height (demo frames). Product window:
```html
<div class="k-window">
 <div class="k-window__bar"><p class="k-window__title">Refunds</p></div>
 <div class="k-window__layout">
 <nav class="k-window__side"><span class="k-sidenav__item is-current"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg><span class="k-sidenav__label">Refunds</span></span></nav>
 <div class="k-window__main"></div>
 </div>
</div>
```
`.k-window--dark` gives the dark paper frame. Without a sidebar, put `.k-window__main` straight after the bar.

## States and sizes
| State | Behaviour |
|---|---|
| Desktop (container ≥ 1024) | sidebar `--app-sidebar` 240, labels and counts visible |
| Tablet (768–1023) | icon rail `--k-rail` 56; labels, counts and group labels move off-screen (still read by screen readers); the item's `title` is the tooltip |
| Phone (< 768) | sidebar is an off-canvas drawer (`--z-drawer`, `--shadow-dialog`), opened by `[data-k-appshell-menu]`; `.is-nav-open` on the shell slides it in (600 ms `--ease-out`) and shows `.k-appshell__scrim`; Esc, the scrim or a wider container closes it; Tab is trapped, focus returns to the menu button |
| Current page | `aria-current="page"` (graphics: `.is-current`) – band primary fill with `--on-band-primary`, like the hero button |
| Hover | tone only: item background `--surface-hover`, crumbs to ink |
| Dark band | `.k-on-dark.k-panel` turns into dark paper (`--dark-raised`) with a `--dline` ring |

Panel sizes: inset `--app-panel-pad` (20; mini 16, top 14 = `--mock-card-pad-t`), head → divider `--mock-head-pb` 12, divider `--head-line`, title `--app-fs-title`/`--k-lh-title`, meta `--app-fs-meta`. Icon buttons inside app containers sit at `--app-ctl-h` and stay transparent until hover.

## Do / Don't
- Do: one `.k-apphead` per screen; one primary button in it at most.
- Do: put tables, lists and feeds in `.k-panel`; use `.k-panel--flush` for edge-to-edge tables so the first and last cell align with the panel head.
- Don't: `--font-head` heads in the app (it is for marketing heads ≥ 26 px); don't lift panels on hover.
- Don't: nest panels inside panels; use rows, `.k-detail` or a divider instead.
- Don't: draw product screenshots as images – build them with `.k-window` + `.k-mini`.

`@replaces` raw `<aside>`/`<nav>` sidebars with own CSS, own top bars, `div.card` boxes in dashboards, screenshot images of the product.

## Mini scale
Inside `.k-mini` the sidebar is 160 (`--app-sidebar`), items 24 high with 12/16 text, panel inset 16 (top 14) and the title 13/500/18. `.k-window` is the frame for every product graphic.
