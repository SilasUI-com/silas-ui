# navfoot – Navigation, menu, footer

Nav 60 high: brand mark + word, links 14/20, white secondary CTA. Dark variant sits on the dark hero, light variant on beige. Menu fades in with y 2 → 0 (200 ms). Footer: brand column + three link columns + bottom row.

CSS. `@replaces` own header/footer markup.

## When to use
| Class | When |
|---|---|
| `.k-nav` in `.k-on-dark` | over a dark hero (transparent, white CTA) |
| `.k-nav--light` | pages that start on beige |
| `.k-menu` | a dropdown under one nav item |
| `.k-footer` | every page |
| `.k-announce-bar` | offer / announcement above the nav (dark), closable |
| `.k-announce-bar--quiet` | contact or service line (phone, mail, hours) above the nav |
| `.k-float` | one floating action (chat, call) bottom right |
| `.k-consent` | cookie consent – only when the page sets non-essential cookies |
| `.k-ctabar` | phone only: the page's main action pinned at the bottom after the hero |

## Copy-paste HTML
**Nav on dark (hero)**
```html
<div class="k-demo__frame k-on-dark" style="background:var(--dark)"><nav class="k-nav" aria-label="Main"><a class="k-nav__brand" href="#"><svg class="k-glyph" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 1h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.5 4.5v9h2.6v-3.2h1.2l2.1 3.2h3l-2.5-3.6a2.9 2.9 0 0 0-1.4-5.4H6.5Zm2.6 2.2h1.8a.95.95 0 0 1 0 1.9H9.1V7.7Z"/></svg> Kestrel</a><ul class="k-nav__links"><li class="k-nav__item"><button class="k-nav__link" type="button" aria-expanded="false">Product <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></button><div class="k-menu"><a class="k-menu__link" href="#"><span class="k-menu__title">Agents</span><span class="k-menu__desc">Goals, rules and limits</span></a><a class="k-menu__link" href="#"><span class="k-menu__title">Audit log</span><span class="k-menu__desc">Every action with its evidence</span></a></div></li><li><a class="k-nav__link" href="#">Stories</a></li><li><a class="k-nav__link" href="#">Careers</a></li><li><a class="k-nav__link" href="#">Contact</a></li></ul><div class="k-nav__end"><a class="k-btn k-btn--secondary" href="#">Get started</a><button class="k-icon-btn k-nav__burger" type="button" aria-label="Menu" aria-expanded="false"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></button></div><div class="k-nav__sheet"><a class="k-nav__link" href="#">Product</a><a class="k-nav__link" href="#">Stories</a><a class="k-btn k-btn--secondary" href="#">Get started</a></div></nav></div>
```

**Nav on beige**
```html
<div class="k-demo__frame"><nav class="k-nav k-nav--light" aria-label="Main (light)"><a class="k-nav__brand" href="#"><svg class="k-glyph" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 1h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.5 4.5v9h2.6v-3.2h1.2l2.1 3.2h3l-2.5-3.6a2.9 2.9 0 0 0-1.4-5.4H6.5Zm2.6 2.2h1.8a.95.95 0 0 1 0 1.9H9.1V7.7Z"/></svg> Kestrel</a><ul class="k-nav__links"><li><a class="k-nav__link" href="#">Product</a></li><li><a class="k-nav__link" href="#">Stories</a></li><li><a class="k-nav__link" href="#">Contact</a></li></ul><div class="k-nav__end"><a class="k-btn k-btn--primary" href="#">Book a walkthrough</a><button class="k-icon-btn k-nav__burger" type="button" aria-label="Menu" aria-expanded="false"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></button></div><div class="k-nav__sheet"><a class="k-nav__link" href="#">Product</a><a class="k-nav__link" href="#">Stories</a></div></nav></div>
```

**Footer**
```html
<div class="k-demo__frame"><footer class="k-footer">
 <div class="k-footer__top">
 <div class="k-footer__brand"><a class="k-nav__brand" href="#"><svg class="k-glyph" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 1h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.5 4.5v9h2.6v-3.2h1.2l2.1 3.2h3l-2.5-3.6a2.9 2.9 0 0 0-1.4-5.4H6.5Zm2.6 2.2h1.8a.95.95 0 0 1 0 1.9H9.1V7.7Z"/></svg> Kestrel</a><p class="k-footer__tag">Agents for finance and operations teams.</p><ul class="k-certs k-footer__seals"><li class="k-cert"></li></ul></div>
 <ul class="k-footer__col"><li><p class="k-footer__label">Company</p></li><li><a class="k-footer__link" href="#">Stories</a></li><li><a class="k-footer__link" href="#">Careers</a></li><li><a class="k-footer__link" href="#">Contact</a></li></ul>
 <ul class="k-footer__col"><li><p class="k-footer__label">Resources</p></li><li><a class="k-footer__link" href="#">Security</a></li><li><a class="k-footer__link" href="#">Privacy</a></li></ul>
 <ul class="k-footer__col"><li><p class="k-footer__label">Developers</p></li><li><a class="k-footer__link" href="#">API reference</a></li><li><a class="k-footer__link" href="#">Changelog</a></li></ul>
 </div>
 <div class="k-footer__bottom"><span>© 2026 Kestrel Ltd.</span><span>Made in Lisbon</span></div>
</footer></div>
```

## Do / Don't
- Do: one CTA in the nav (white secondary on dark, primary on beige).
- Do: the brand mark is the user's; `{glyph}` is only a placeholder.
- Don't: more than one level of menus.
- Don't: a sticky coloured nav bar on the dark hero.

## Page chrome (bars, floating button, consent, phone action bar)
Built because a change test showed builders invent each of these parts and stack them over each other. All of them stand directly in `body`: bars as the first children (above the nav), floating button, consent card and action bar as the last ones. Behaviour lives in (part of `components.js`).

| Part | z-index token | Edge distance | Ground (light → dark mode) | Shadow | Phone | Focus |
|---|---|---|---|---|---|---|
| `.k-announce-bar` | none (in the flow) | – | `--dark` → turns light | – | links never wrap; close button stays right | close = `.k-icon-btn`, system focus ring |
| `.k-announce-bar--quiet` | none | – | `--surface` → sinks below the page | – | `__item--wide` (hours) hides | links get the system ring |
| `.k-float` | `--z-float` 20 | 24 (phone 16) + safe area | `.k-btn--secondary` raised white | `--shadow-lift` | rises above a shown `.k-ctabar` | system ring |
| `.k-consent` | `--z-consent` 45 | 24 (phone 12, full width) | raised white | `--shadow-ring` + `--shadow-dialog` (measured consent dialog) | button and bar wait while it is open | first button gets focus when reopened |
| `.k-ctabar` | `--z-sticky` 10 | flush bottom + safe area | raised white, top hairline | – | only ≤ 767, appears after the first section, hides while `data-k-ctabar-hide` target shows | – |

Rules (with reasons):
- **At most two bars, never two equal grounds on top of each other, never the ground of what follows.** Two dark bars read as one 72 px block; a dark bar on the dark hero disappears. Above the dark hero: one quiet bar, or offer (dark) on top + contact (quiet) below.
- **Consent = two equal choices.** "Reject" and "Accept" are the same quiet button; "Settings" opens the categories (checkboxes with a `name`), "Save choice" appears with them. The choice stays in `localStorage` (`k-consent`), `<html data-k-consent="…">` and the event `k-consent` tell your scripts when to load trackers; `data-k-consent-version` asks again after a change; any `[data-k-consent-open]` link reopens the card. No trackers → no consent card.
- **One element at the bottom of the phone at a time** (checker FE1: never covering each other, ≤ 35 % of the phone screen together). Keep the consent text to 1–2 sentences.
- **Floating button:** the secondary (white) button – the one orange stays with the page's main action. Messengers: speech-bubble icon + the word, the messenger's own logo only from the user.

```html

<div class="k-announce-bar" id="offer"><span>Winter offer: 3 months for the price of 2 until 31 January.</span> <a href="#pricing">See the offer</a><button class="k-icon-btn" type="button" aria-label="Close" data-k-dismiss="offer"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>
<div class="k-announce-bar k-announce-bar--quiet"><span class="k-announce-bar__item"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg><a href="tel:+442079460321">+44 20 7946 0321</a></span><span class="k-announce-bar__item"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg><a href="mailto:hello@example.com">hello@example.com</a></span><span class="k-announce-bar__item k-announce-bar__item--wide"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg>Mon–Fri 8:00–18:00</span></div>

<a class="k-btn k-btn--secondary k-float" href="https://wa.me/…" aria-label="Chat on WhatsApp"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.992 16.342a2 2 0 0 1.094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg> Chat</a>
<div class="k-ctabar" data-k-ctabar-hide="#contact"><span class="k-ctabar__text">Free first visit</span><a class="k-btn k-btn--primary" href="#contact">Book now</a></div>
<div class="k-consent" role="region" aria-label="Cookie settings" data-k-consent-version="1" hidden>
 <p class="k-consent__title">Cookies on this site</p>
 <p class="k-consent__text">We use necessary cookies to run the site. With your consent we also count visits. <a href="/privacy">Privacy policy</a></p>
 <fieldset class="k-consent__options" hidden><legend class="k-small">Choose</legend><label class="k-consent__opt"><input type="checkbox" checked disabled> Necessary</label><label class="k-consent__opt"><input type="checkbox" name="analytics"> Visit statistics</label></fieldset>
 <div class="k-consent__actions"><button class="k-btn k-btn--quiet" type="button" data-k-consent-act="reject">Reject</button><button class="k-btn k-btn--quiet" type="button" data-k-consent-act="accept">Accept</button><button class="k-btn k-btn--quiet" type="button" data-k-consent-act="save" hidden>Save choice</button><button class="k-consent__more" type="button" data-k-consent-act="settings" aria-expanded="false">Settings</button></div>
</div>
```
Icons are the Lucide files from `components/icons/` inlined as `<svg class="k-icon">`. The consent card carries `hidden` in the markup: without JS it stays closed; opens it when no choice is stored.
