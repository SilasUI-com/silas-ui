# navigation – header, dropdown panels, phone sheet, footer slab

72 px header, transparent over the page, glass tone after 8 px of scroll. Wordmark left, nav centred on the screen, sign-in + small ghost + small primary right. Footer: rounded dark slab, filled to the width – identity block left (wordmark, claim, contact), link columns right, newsletter under the columns, meta line across the full width; light in dark mode.

`@replaces: navbar, mega menu, mobile drawer, footer`

## States
- Dropdown: hover (fine pointer) or click opens; one at a time; Esc closes and returns focus; outside click closes. Panel: white card, hairline, mono caps group labels, a hairline between columns, opens 420 ms out-quint (fade 220 ms), closes 130 ms ease-in (fade 100 ms), slide 8 px. Chevron rotates 90° in 200 ms.
- Phone (< 1024): nav, sign-in and ghost hide; burger opens a full sheet under the header (clip-path opens 420 ms out-quint, closes 130 ms ease-), groups as `<details>`.

## Footer
```html
<footer class="k-footer">
 <div class="k-footer__id"><a class="k-footer__brand" href="/"><svg viewBox="0 0 24 24" …></svg>Brand</a><p class="k-footer__claim">One line on what you do.</p><address class="k-footer__contact"><span class="k-label">Contact</span><span>City</span><a href="mailto:hello@example.com">hello@example.com</a></address></div>
 <div class="k-footer__cols"><div><p>Product</p><a href="#">…</a></div><div><p>Company</p><a href="#">…</a></div></div>
 <div class="k-footer__meta"><span>© 2026 Brand</span><a href="#">Privacy</a><a href="#">Terms</a></div>
</footer>
```
- **Weighting:** the identity block always fills the left half (cols 1–5): wordmark top-left, a claim of at most 8 words in the band heading role (`--fs-sub1`, phone `--fs-sub2`), a dot-labelled contact block at its foot. Link columns (2–4, they share cols 7–12 evenly) and the newsletter (`.k-footer__news`, form.md) sit right; the meta line spans the full width under a band hairline, © left, legal links and language switch right. Never a lone small wordmark in the bottom corner: it leaves the left half empty and reads as broken.
- **Controls follow the surface:** inputs, selects and buttons inside the footer (or a band) take band roles – field = 5 % on-band tint of the footer tone, border = 50 % on-band mix (≥ 3: 1 in both modes), text/placeholder/focus in the on-band roles, button `.k-btn--light`. Never the page roles (`--card`, `--ink`, `--line`, `--focus`): they turn the field into a black or white foreign body on the slab.
- Phone (< 1024): one column – identity, columns in two, newsletter, meta (© on its own line).

## Copy-paste HTML
```html
<header class="k-header"><div class="k-header__in">
 <a class="k-header__brand" href="#">Brand</a>
 <nav class="k-header__nav" aria-label="Main">
 <div class="k-navitem"><button class="k-navlink" type="button" aria-controls="m1">Product <svg viewBox="0 0 24 24" stroke-width="1.5" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
 <div class="k-menu" id="m1"><div class="k-menu__col"><p class="k-menu__label">Platform</p><a href="#">Runs</a></div></div></div>
 </nav>
 <div class="k-header__actions"><a class="k-header__signin" href="#">Sign in</a><a class="k-btn k-btn--ghost k-btn--sm" href="#"><span>Contact</span></a><a class="k-btn k-btn--primary k-btn--sm" href="#"><span>Get started</span></a>
 <button class="k-burger" type="button" aria-label="Menu" aria-controls="sheet"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></button></div>
</div></header>
<nav class="k-sheet" id="sheet" aria-label="Menu"><a href="#">Pricing</a></nav>
```

## Variants (same header, no second row)
- **Contact links** (phone / e-mail): `<div class="k-header__contact"><a href="tel:+4930123456">030 123 456</a><a href="mailto:hello@example.com">hello@example.com</a></div>` inside `.k-header__actions`, before the primary button. With contact links the action group is contact + ONE primary button: they replace both the sign-in link and the small ghost button (sign-in moves into the sheet and the footer). Measured with a centred nav of 4–5 items: contact + sign-in or contact + ghost overlaps the nav at 1280 px (checker L1). 1280 px and up: both links; 1024–1279: the first link only; below 1024: hidden – repeat them at the end of the sheet in `<div class="k-sheet__contact">`. Reason: at 1024 the centred nav and three actions already fill the row; a fourth item overlaps the nav.
- **With an announcement bar** (T31): put `.m-announce` first in `<body>`, the header right after it. The kit then makes the header sticky under the bar (no overlap, the header stays at the top once the bar has scrolled away; closing the bar needs no code). Never put the bar inside the header or give the header a manual `top`.
- **Phone action dock**: `<div class="k-dock"><a class="k-btn k-btn--primary" href="#"><span>Book a visit</span></a><a class="k-btn k-btn--ghost" href="tel:+4930123456"><span>Call</span></a></div>` as a direct child of `<body>` (after the footer). Shown below 768 px only, at most two buttons, header glass + hairline, safe area via `env(safe-area-inset-bottom)` (add `viewport-fit=cover` to the viewport meta). The page gets `--dock-h` of room at its end automatically, so the footer stays visible.

## Layers
Every fixed or sticky part takes its z-index from the token ladder in `rules/tokens.css` (same ladder in every style of the kit family): `--z-raised` (1, a label over its own hover layer) < `--z-sticky` (10, phone dock) < `--z-float` (20, floating button) < `--z-popover` (30) < `--z-drawer` (40, menu sheet) < `--z-consent` (45, consent card) < `--z-dialog` / `--z-header` (50) < `--z-toast` (60). A page never writes a z-index number of its own; a new layer goes into the ladder first. Fixed parts dodge each other by themselves: the dock lifts the floating button, and while the consent card is open the button and the dock wait. The checker rule FE1 reports fixed parts that cover each other or, on phones, more than 35 % of the screen. The body reset (`margin: 0`, `box-sizing: border-box` on everything) is part of the kit (basis) – a page does not repeat it.

## Floating button and consent card
- **Floating button**: `<a class="k-btn k-btn--primary k-float" href="#contact"><span>Ask us</span></a>` as a direct child of `<body>`; `.k-float--left` for the left corner. One per page.
- **Consent card** (only when the site really sets non-essential cookies): `<div class="k-consent" role="dialog" aria-label="Cookies" data-k-consent-version="1" hidden><p class="k-consent__title">Cookies</p><p class="k-consent__text">We use statistics cookies only with your consent. <a href="/privacy">Privacy</a></p><div class="k-consent__options" hidden><label class="k-checkline"><input type="checkbox" checked disabled><span>Necessary</span></label><label class="k-checkline"><input type="checkbox" name="stats"><span>Statistics</span></label></div><div class="k-consent__actions"><button class="k-btn k-btn--ghost k-btn--sm" type="button" data-k-consent-act="reject"><span>Decline</span></button><button class="k-btn k-btn--primary k-btn--sm" type="button" data-k-consent-act="accept"><span>Accept</span></button><button class="k-link" type="button" data-k-consent-act="settings" aria-expanded="false">Settings</button></div></div>`. Accept and decline weigh the same (two equal buttons); a third action `data-k-consent-act="save"` stores the checked boxes. The choice is kept in localStorage (`k-consent`: choice, time, version); a new `data-k-consent-version` asks aga. Afterwards `<html data-k-consent="stats …">` and the event `k-consent` (detail = choice) – load trackers only then. Any `[data-k-consent-open]` link (e.g. in the footer) opens the card aga. Keep the text to 1–2 sentences: on phones the card must leave the page readable (FE1).

## Do / Don't
- Do keep 4–6 top items; group labels in the panel are nouns.
- Don't add a second header row or an announcement bar inside the header.
- Don't place a fixed bar of your own (top or bottom) – use the announcement bar or the dock above, so the layers and the page room stay right.
