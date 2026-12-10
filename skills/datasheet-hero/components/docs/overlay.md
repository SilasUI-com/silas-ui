# overlay – menu/popover, toast, dialog, drawer

**Source (measured):** menus `--shadow-menu`, radius 2, 1 px `--line-strong`, items 36 high with radius 2; open = scale-in `--dur-menu` (200 ms, `--ease-menu`) + opacity `--dur-fast` (100 ms). Toast (home console mock) = `--accent-surface` fill, accent text, 1 px accent ring, check icon, appears by opacity only (`--dur-swap` 300 ms ease-out), no movement. **Derived:** dialog and drawer (same frame, radius 4; drawer shifts `--tab-shift` like a tab panel), z-index and backdrop tokens, scale start `--menu-scale`.

## When to use
| Need | Use |
|---|---|
| row / object actions | `.k-menu` from a kebab or "Actions" button |
| short explanation next to a control | `.k-popover` |
| confirmation of a finished action | `.k-toast` (accent), `--neutral`, `--error`, `--notice` |
| decision that blocks the flow | `.k-dialog` |
| details of one record next to the list | `.k-drawer` |

## HTML
```html
<div class="k-menuwrap">
 <button class="k-btn k-btn--secondary k-btn--xs" type="button" aria-haspopup="menu" aria-expanded="false" data-k-open="row-menu">Actions</button>
 <div class="k-menu k-menu--start k-hide" id="row-menu" role="menu" hidden>
 <p class="k-menu__label">Booking</p>
 <button class="k-menu__item" type="button" role="menuitem"><svg class="k-icon" …/>Reschedule<span class="k-menu__kbd">R</span></button>
 <hr class="k-menu__sep">
 <button class="k-menu__item k-menu__item--danger" type="button" role="menuitem" data-k-open="cancel-dialog">Cancel booking</button>
 </div>
</div>

<div class="k-toaster" aria-live="polite">
 <div class="k-toast k-hide" id="booked" role="status" data-k-timeout="4000" hidden>
 <svg class="k-icon" …circle-check/>
 <div class="k-toast__texts"><p class="k-toast__title">Booking confirmed</p><p class="k-toast__text">tr-4418-hamburg · dock 06</p></div>
 <button class="k-toast__close" type="button" data-k-close aria-label="Dismiss"><svg class="k-icon" …x/></button>
 </div>
</div>

<div class="k-dialog k-hide" id="cancel-dialog" role="dialog" aria-modal="true" aria-labelledby="cd-t" hidden>
 <div class="k-dialog__panel">
 <header class="k-dialog__head"><h3 class="k-dialog__title" id="cd-t">Cancel tr-4413-poznan?</h3><button class="k-toolbtn k-toolbtn--bare" type="button" data-k-close aria-label="Close">…</button></header>
 <div class="k-dialog__body"><p>Dock 05 is released and the carrier gets a notice.</p></div>
 <footer class="k-dialog__foot"><button class="k-btn k-btn--secondary" type="button" data-k-close>Keep booking</button><button class="k-btn k-btn--primary" type="button" data-k-close>Cancel booking</button></footer>
 </div>
</div>
```
Drawer: same as dialog with `.k-drawer` / `.k-drawer__panel` / `__head` / `__title` / `__body` / `__foot`. Start every overlay with `hidden` and `.k-hide`. Inside a mock window add `.k-overlay--inset` to the toaster, dialog or drawer (it then sits in its positioned parent). In-place menu for catalogs: `.k-menu--static`.

## Behaviour 
`data-k-open="<id>"` opens, `[data-k-close]`, backdrop, outside click and Esc close (topmost first). Modals trap Tab, return focus to the trigger (a menu item hands focus back to the menu's trigger) and lock page scroll. Menus: arrow keys / Home / End. Toasts: `K.overlay.toast(el, text)` morphs the text (K.swap) and shows it; `data-k-timeout` (default 4000, 0 = stays), paused on hover/focus. All show/hide via ow / K.hide plus `.is-open` for scale/shift.

## Do / Don't
- Do use the accent toast for success only; errors use `--error`.
- Do keep one primary in a dialog footer.
- Don't move toasts (no slide, no rise) – opacity only, as measured.
- Don't add drop shadows in dark mode; `--shadow-menu` from the brand already handles both modes.
- Don't open a dialog for something a menu item or toast can finish.

## Both modes
Frames use `--surface` / `--surface-2` and `--line-strong`; scrim `--backdrop` reads `--page`. Dark: depth = surface step + hairline. Light: the brand's `--shadow-menu` shows.
