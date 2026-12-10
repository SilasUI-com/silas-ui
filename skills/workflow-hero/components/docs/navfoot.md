# navfoot – announcement bar, nav bar, mega menu, mobile menu, footer

Measured: announcement bar 32 h ink, 12/500 white. Header 52 + 1 px line (invisible, visible on scroll), white; logo 22 h left; items 14/500, padding 6/8, gap 2, centered; on the right two buttons S (secondary + primary), gap 8. Mega menu full width directly under the header, **without shadow, radius and icons**, padding 12/40/48, columns 64, label 12 muted, items text only 16/500 h 36. Mobile (< 1024): logo + burger 36 (surface `--muted`, radius 8); sheet under the header with text rows, two full buttons at the bottom, page behind blurred. Footer 6 columns, gap 32, head 14/500, links 14 muted.

**Motion in one line:** nav letters roll (−1.5 em, 500 ms `--ease-roll`, +10 ms per character); mega menu opens immediately, items dim to 0.6 (150 ms); header line fades in 150 ms; mobile overlay 300 ms, items 200 ms `--ease-enter` staggered; footer links muted → ink + underline 150 ms.

## Nav bar with mega menu and mobile menu
`.k-roll` around every item text ( splits it, the name stays readable via `aria-label`). `data-k-mega` on the trigger: hover with a short close delay, click, arrow down jumps into the panel, Esc closes. `data-k-nav` fades in the line on scroll. Menu and mega panels sit **inside** the `.k-nav`.

```html
<div class="k-announce-bar">
 <span>Live workshop on Thursday</span><a href="#">Sign up</a>
 <button class="k-icon-btn k-icon-btn--sm" type="button" aria-label="Close notice"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
</div>
<a class="k-skip" href="#main">Skip to content</a> 
<header class="k-nav" data-k-nav>
 <div class="k-container k-nav__bar">
 <a class="k-nav__brand" href="/" aria-label="Home"><img src="logo.svg" width="110" height="22" alt=""></a>
 <ul class="k-nav__menu">
 <li><button class="k-nav__link" type="button" data-k-mega aria-expanded="false" aria-controls="mega-1"><span class="k-roll">Solutions</span></button></li>
 <li><a class="k-nav__link" href="/preise"><span class="k-roll">Pricing</span></a></li>
 </ul>
 <div class="k-nav__actions">
 <a class="k-btn k-btn--sm k-btn--secondary" href="#">Book a demo</a>
 <a class="k-btn k-btn--sm" href="#">Sign in</a>
 </div>
 <button class="k-icon-btn k-icon-btn--square k-nav__burger" type="button" data-k-menu aria-expanded="false" aria-controls="menu" aria-label="Open menu" data-label-close="Close menu"><svg class="k-icon k-nav__open" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg><svg class="k-icon k-nav__close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
 </div>

 <div class="k-mega" id="mega-1">
 <div class="k-mega__inner">
 <div class="k-mega__group">
 <p class="k-mega__label">Roles</p>
 <ul class="k-mega__list">
 <li><a class="k-mega__link" href="#">Marketing</a></li>
 <li><a class="k-mega__link" href="#">Sales</a></li>
 </ul>
 </div>
 <div class="k-mega__group">
 <p class="k-mega__label">Use cases</p>
 <ul class="k-mega__list k-mega__list--2" style="--k-rows: 6">
 <li><a class="k-mega__link" href="#">Create reports</a></li>

 </ul>
 <a class="k-btn k-btn--link k-btn--xs k-mega__more" href="#">All use cases <svg class="k-icon k-btn__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 </div>
 </div>
 </div>

 <div class="k-menu" id="menu">
 <div class="k-menu__overlay"></div>
 <div class="k-menu__sheet">
 <ul class="k-menu__list">
 <li><button class="k-menu__link" type="button" data-k-toggle aria-expanded="false" aria-controls="sub-1">Solutions <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
 <div class="k-menu__sub" id="sub-1"><ul>
 <li><a class="k-menu__link" href="#">Marketing</a></li>
 </ul></div></li>
 <li><a class="k-menu__link" href="/preise">Pricing</a></li>
 </ul>
 <div class="k-menu__actions">
 <a class="k-btn k-btn--secondary" href="#">Book a demo</a>
 <a class="k-btn" href="#">Sign in</a>
 </div>
 </div>
 </div>
</header>
```

## Footer
```html
<footer class="k-footer">
 <div class="k-container">
 <div class="k-footer__grid">
 <nav class="k-footer__col" aria-label="Product">
 <p class="k-footer__head">Product</p>
 <ul class="k-footer__list"><li><a class="k-footer__link" href="#">Pricing</a></li><li><a class="k-footer__link" href="#">Integrations</a></li></ul>
 </nav>

 </div>
 <div class="k-footer__bottom">
 <a class="k-nav__brand" href="/" aria-label="Home"><img src="logo.svg" width="110" height="22" alt="" loading="lazy" decoding="async"></a>
 <ul class="k-footer__legal"><li>© 2026 Company</li><li><a href="#datenschutz">Privacy</a></li><li><a href="#impressum">Legal notice</a></li></ul>
 </div>
 </div>
</footer>
```
Columns: 6 (desktop) → 3 (tablet) → 2 (mobile); fewer columns on desktop only by class `.k-footer__grid--3/--4/--5` (or `--k-footer-cols`) – never an inline `style="--k-cols: …"`, it beats the tablet/mobile steps (390 then shows 3–5 squeezed columns; checker B1); at the bottom brand left, legal 12 right (stacked on mobile). Dark footer: `.k-footer.k-on-dark` (derived, the measured reference is light). Legal links stay placeholders (`#impressum`, `#datenschutz`), never your own legal text.

## Do / Don't
- Do: at most 6 nav items, text without icons, letter roll only here. Don't: `.k-roll` on body text or buttons in the content.
- Do: mega menu text only, in groups with a label. Don't: icons, images, shadows or cards in the panel.
- Do: header buttons S, secondary left of primary. Don't: more than two buttons in the header.
- Do: every page ends with the same footer. Don't: footer links bold or in ink (only on hover).

## Contact, density, language switcher, dismiss, mobile action bar
- **Dismiss the announcement:** button with `data-k-dismiss="<key>"` in `.k-announce-bar` (or an element with `data-k-dismissable`). components.js morphs the bar away and remembers it per session.
- **Contact variant `.k-nav--contact`:** `.k-nav__contact` (symbol + `.k-nav__contact-text`) in `.k-nav__actions`. The menu stays in the flow and centers itself in the free space; at 1024–1279 symbol only, the secondary button gives way. Any bar with more than two actions: `.k-nav--dense` (same rule). On mobile the contact belongs in the menu.
- **Language switcher `.k-lang`:** `<details class="k-lang">` with `summary` (globe + code + chevron, `aria-label`) and `.k-lang__list` (links with `hreflang`, `lang`, the current one with `aria-current`). Works without JS; components.js closes it on outside click and Esc.
- **Mobile action bar `.k-ctabar`:** directly in `body`, one main action (+ optional `.k-ctabar__text`). Only ≤ 767; appears after the first section (`data-k-ctabar-after`), gives way to the target (`data-k-ctabar-hide="#anfrage"`). The page gets space at the bottom.

```html
<div class="k-ctabar" data-k-ctabar-hide="#anfrage">
 <span class="k-ctabar__text">Pilot from €1,900</span>
 <a class="k-btn" href="#anfrage">Request an intro call</a>
</div>
```

## Page chrome: bars above the header, floating button, consent card, mobile action bar

The body reset (`margin: 0`) is built into the components; never add your own. DOM order: `.k-skip` → `.k-consent` (first in tab order) → announcement bar → contact bar → `header.k-nav` → `main` → `footer` → `.k-ctabar` → `.k-float`. Fixed elements sit directly in `body`.

| Element | Class | Surface | Place | Layer |
|---|---|---|---|---|
| Offer / announcement bar | `.k-announce-bar` | `--dark` (turns light in dark mode) | in the flow, on top | – |
| Contact / service bar | `.k-announce-bar--quiet` (+ `.k-announce-bar__item`) | `--surface-subtle`, text `--text-muted`, links ink | in the flow, under the offer bar | – |
| Mobile action bar | `.k-ctabar` | `--card` + top line | fixed bottom, ≤ 767 only | `--z-sticky` |
| Floating action (chat, call) | `.k-btn.k-float` (`.k-float--left`) | the button's own + `--shadow-floating-sm` | fixed bottom right, 24 from the edge (mobile 16) + safe area | `--z-float` |
| Consent card | `.k-consent` | `--card` + line + `--shadow-floating-sm` | fixed bottom left, 384 wide; mobile full width, 12 inset | `--z-consent` |

Rules (with the reason):
- **At most two bars above the header, never two of the same surface on top of each other** – two dark bars merge into one heavy block. Offer = dark on top, contact = quiet below. Bar links never wrap; on mobile `.k-announce-bar__item--wide` (opening hours) hides, phone and mail stay.
- **Layers only from the ladder:** `--z-sticky` 10 < `--z-float` 20 < `--z-popover` 30 < `--z-drawer` 40 < `--z-consent` 45 < `--z-dialog` 50 (the header also sits at 50) < `--z-toast` 60. Never a literal z-index in page CSS – own numbers end up under the header or over a dialog.
- **One thing at the bottom of a phone at a time:** while the consent card is open, the floating button and the action bar wait; the action bar pushes the floating button above itself. Both are built. Fixed elements never overlap each other and together cover at most 35 % of a phone screen (checker FE1).
- **Keyboard and focus:** every fixed element is a real link or `k-btn` with the visible focus ring; an icon-only floating button needs `aria-label`. The consent card is a `role="region"` with `aria-label`, not a modal: no focus trap, the page stays usable.
- **Messenger and social brands:** never a drawn brand logo – a Lucide icon (speech bubble, phone) plus the word ("WhatsApp").

### Consent
Only needed when the page sets non-essential cookies or loads trackers or embeds – a page without them needs no banner (say so in your report). Accept and reject are equal (same variant and size); "Settings" opens the categories with a save button. The choice is stored in `localStorage` (`k-consent`: choice, time, version) and survives reloads; a new `data-k-consent-version` asks aga. Afterwards `<html data-k-consent="analytics …">` is set and the event `k-consent` fires (detail = the choice) – load trackers only then. A footer link with `data-k-consent-open` reopens the card. The checker measures the card like any content (contrast, focus, FE1); it is never hidden for the check.

```html
<a class="k-skip" href="#main">Skip to content</a>
<div class="k-consent" role="region" aria-label="Cookie settings" data-k-consent-version="1" hidden>
 <p class="k-consent__title">Cookies on this site</p>
 <p class="k-consent__text">We measure visits only with your consent. <a href="#datenschutz">Privacy</a></p>
 <div class="k-consent__options" id="consent-options" hidden>
 <label class="k-check"><input class="k-check__input" type="checkbox" checked disabled><span class="k-check__box"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span><span class="k-check__text">Necessary<span class="k-check__desc">Always on</span></span></label>
 <label class="k-check"><input class="k-check__input" type="checkbox" name="analytics"><span class="k-check__box"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span><span class="k-check__text">Analytics<span class="k-check__desc">Visits and clicks, no ads</span></span></label>
 <button class="k-btn k-btn--sm" type="button" data-k-consent-act="save">Save choice</button>
 </div>
 <div class="k-consent__actions">
 <button class="k-btn k-btn--secondary k-btn--sm" type="button" data-k-consent-act="reject">Reject</button>
 <button class="k-btn k-btn--secondary k-btn--sm" type="button" data-k-consent-act="accept">Accept</button>
 <button class="k-btn k-btn--link" type="button" data-k-consent-act="settings" aria-expanded="false" aria-controls="consent-options">Settings</button>
 </div>
</div>
<div class="k-announce-bar" id="offer">
 <span>Winter offer until 31 Jan</span><a href="#pricing">See the offer</a>
 <button class="k-icon-btn k-icon-btn--sm" type="button" data-k-dismiss="winter-offer" aria-label="Close notice"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
</div>
<div class="k-announce-bar k-announce-bar--quiet">
 <a class="k-announce-bar__item" href="tel:+493012345678"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>+49 30 1234 5678</a>
 <a class="k-announce-bar__item" href="mailto:hello@example.com"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>hello@example.com</a>
 <span class="k-announce-bar__item k-announce-bar__item--wide"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg>Mon–Fri 8:00–18:00</span>
</div>
<header class="k-nav" data-k-nav>…</header>
<main id="main">…</main>
<footer class="k-footer">… <a href="#cookies" data-k-consent-open>Cookie settings</a> …</footer>
<div class="k-ctabar" data-k-ctabar-hide="#contact"><span class="k-ctabar__text">Pilot from €1,400</span><a class="k-btn" href="#contact">Book a call</a></div>
<a class="k-btn k-float" href="https://wa.me/493012345678" aria-label="Chat on WhatsApp"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.992 16.342a2 2 0 0 1.094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>WhatsApp</a>
```
