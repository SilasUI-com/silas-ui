# overlay – drawer, dialog, toast, popover

**Source:** one consent dialog (shadow 0 28 90 at shade 34 % → `--shadow-dialog`) and the phone menu sheet; everything else **derived** from the source's rules: white objects, small radii, motion on the signature curve. Layers, backdrop and widths are local tokens in:

| Token | Value | Role |
|---|---|---|
| `--z-sticky` / `--z-popover` / `--z-drawer` / `--z-dialog` / `--z-toast` | 10 / 30 / 40 / 50 / 60 | layer order |
| `--scrim` | warm ink (`--shade`) at 34 % | backdrop of dialog, drawer, phone sidebar |
| `--drawer-w` · `--dialog-w` · `--toast-w` · `--popover-w` | 480 · 440 · 380 · 240 | widths (mini: 340 · 340 · 280 · 200) |

Motion: open = ow (opacity 0 → 1, y 10 → 0 in `--dur-stage-in` 350 ms, signature curve `--ease-out`, no blur), close = K.hide (opacity 1 → 0, y 0 → -6 in `--dur-stage-out` 200 ms, same curve; in-flow elements leave as a ghost so the next one takes the place at once); the drawer panel also slides 24 px in `--dur-scene` with `--ease-out` while `.is-open` is set. Reduced motion: instant.

## When to use
| Need | Use |
|---|---|
| details or editing of one record next to the list | `.k-drawer` (right side, full height) |
| a decision that blocks the flow (void, delete, confirm) | `.k-dialog` (modal; bottom sheet on phones) |
| feedback after an action, optionally with Undo | `.k-toast` in `.k-toaster` |
| a short menu or picker anchored to a button | `.k-popover` in `.k-popover-anchor` |
| inline hint next to a field | not an overlay – field help text |

## HTML
```html
<button class="k-btn k-btn--secondary" type="button" data-k-open="refund-2210" aria-haspopup="dialog">Review refund</button>

<div class="k-drawer" id="refund-2210" role="dialog" aria-modal="true" aria-labelledby="refund-2210-t" hidden>
 <div class="k-drawer__backdrop"></div>
 <div class="k-drawer__panel">
 <header class="k-drawer__head">
 <div class="k-drawer__titles"><h2 class="k-drawer__title" id="refund-2210-t">Refund RF-2210</h2><p class="k-drawer__meta">Requested by Marta Quill · 4 Dec</p></div>
 <button class="k-icon-btn" type="button" data-k-close aria-label="Close"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
 </header>
 <div class="k-drawer__body">
 <dl class="k-detail">
 <div class="k-detail__row"><dt>Amount</dt><dd>€1,240.00</dd></div>
 <div class="k-detail__row"><dt>Status</dt><dd><span class="k-status k-status--accent">Second review</span></dd></div>
 </dl>
 </div>
 <footer class="k-drawer__foot"><button class="k-btn k-btn--secondary" type="button" data-k-close>Reject</button><button class="k-btn k-btn--primary" type="button">Approve refund</button></footer>
 </div>
</div>

<div class="k-dialog" id="void-3312" role="dialog" aria-modal="true" aria-labelledby="void-3312-t" hidden>
 <div class="k-dialog__backdrop"></div>
 <div class="k-dialog__panel">
 <header class="k-dialog__head"><div class="k-dialog__titles"><h2 class="k-dialog__title" id="void-3312-t">Void INV-3312?</h2></div><button class="k-icon-btn" type="button" data-k-close aria-label="Close"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></header>
 <div class="k-dialog__body"><p class="k-ui">Harbour Freight Co. will get a credit note for €9,815.25.</p></div>
 <footer class="k-dialog__foot"><button class="k-btn k-btn--secondary" type="button" data-k-close autofocus>Keep invoice</button><button class="k-btn k-btn--primary" type="button">Void and credit</button></footer>
 </div>
</div>

<div class="k-toaster" aria-live="polite">
 <div class="k-toast" id="reminder-sent" role="status" data-k-timeout="6000" hidden>
 <span class="k-toast__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
 <div class="k-toast__body"><p class="k-toast__title">Reminder sent</p><p class="k-toast__text">INV-3291 · Okafor Logistics</p><button class="k-toast__action" type="button" data-k-close>Undo</button></div>
 <button class="k-icon-btn" type="button" data-k-close aria-label="Dismiss"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
 </div>
</div>

<span class="k-popover-anchor">
 <button class="k-btn k-btn--quiet" type="button" data-k-open="inv-menu" aria-haspopup="menu" aria-expanded="false">More actions</button>
 <div class="k-popover" id="inv-menu" role="menu" aria-label="Invoice actions" hidden>
 <p class="k-popover__label">Invoice</p>
 <button class="k-popover__item" type="button" role="menuitem"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2.9 2 2"/></svg>Duplicate</button>
 <button class="k-popover__item" type="button" role="menuitem"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.536 21.686a.5.5 0 0 0.937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>Send reminder<span class="k-popover__hint">R</span></button>
 <hr class="k-popover__sep">
 <button class="k-popover__item k-popover__item--danger" type="button" role="menuitem" data-k-open="void-3312"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>Void invoice</button>
 </div>
</span>
```
`.k-popover--end` aligns the menu to the right edge of its trigger. Toast tones: default (success icon), `.k-toast--danger`, `.k-toast--wait`.

## Behaviour 
| Case | Behaviour |
|---|---|
| open | any `[data-k-open="<id>"]`; JS: `K.overlay.open(el, trigger)`, toasts `K.overlay.toast(el)` |
| close | `[data-k-close]`, backdrop click, Esc (topmost first); popovers also on outside click, Tab, or after an item is chosen |
| focus | moves to `[autofocus]` or the first control (popover: first item); Tab is trapped in dialog, drawer and phone sidebar; on close focus returns to the trigger (from a menu item: to the menu's trigger) |
| scroll | `html.k-scroll-lock` while a dialog or drawer is open |
| popover keys | ArrowUp/ArrowDown/Home/End between `.k-popover__item`; `aria-expanded` on the trigger follows |
| toast | stays until closed; `data-k-timeout` closes it after that many ms, paused on hover and focus; no other auto-advance anywhere |

## Do / Don't
- Do: one modal at a time; a menu item may open a dialog (the menu closes first).
- Do: dialogs say the consequence and name both buttons by their action ("Keep invoice" / "Void and credit").
- Don't: open overlays on page load or on a timer; don't stack toasts for one action.
- Don't: put a whole form wizard in a dialog – use a drawer or a page.

`@replaces` raw `<dialog>` with own CSS, alert/confirm, plugin modals, hover-only menus, hand-made snackbars.

## Embedded and mini scale
`.k-embed` on `.k-dialog`, `.k-drawer`, `.k-toaster` or `.k-popover` renders it in place, without backdrop or fixed position – for catalog cells and product graphics. Inside `.k-mini` the widths switch to mock size and all text follows the density tokens.
