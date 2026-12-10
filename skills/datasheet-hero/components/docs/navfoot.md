# navfoot – sticky header, field + subscribe row, footer

Header: 60 high (`--header-h`), sticky, page tone at 85 % (`--header-glass`) with a 12 px backdrop blur, inner `--container-wide` (gutter `--gutter-nav` 40); logo left, mono nav items (quiet buttons with chevron) centred-right, secondary + primary CTA at the right. Footer: starts `--section-gap-footer` (192; 112 on phones) below the last section, 1 px top rule, a large dim claim (50/55 in `--text-3`) left, link columns with mono heads right, newsletter field + socials in the bottom row. The shared field (`.k-field`) is defined here.

`@replaces: generic navbar, site header, footer, newsletter signup, text input`

## When to use / not for
| Need | Use |
|---|---|
| site header on marketing pages | `.k-header` |
| any single-line input | `.k-field` + `.k-field-label` |
| email signup row | `.k-subscribe` |
| site footer | `.k-footer` |
| not for | app navigation (appshell family) or multi-field forms (`.k-form`) |

## Anatomy
- `.k-header` – sticky, z-index 20. `.k-header__inner` – flex row, gap `--sp-4`.
- `.k-header__logo` – the user's logo or wordmark, `--accent`, mono `--fs-lead`.
- `.k-header__nav` – `.k-btn--quiet` items (+ `.k-btn__chev`), gap `--sp-1`. `.k-header__end` – `.k-btn--secondary` + `.k-btn--primary`. `.k-header__menu` – `.k-iconbtn` shown below 900 px.
- `.k-field` – 40 (`--field-h`), pad `--field-pad-x`, 1 px `--line-strong`, radius `--r-xs`, 14/18 `--ink`. `.k-field-label` – 14 `--text-2`, `--sp-2` below.
- `.k-subscribe` – field + `.k-btn--lg` in one row, gap `--sp-2`.
- `.k-footer` – pad `--sp-10` / `--sp-6`, rule above. `.k-footer__grid` – 12 columns. `.k-footer__claim` (span 6) · `.k-footer__cols` (span 6, 3 columns) · `.k-footer__head` (mono 10 `--text-3`) · links 14 `--text-2` · `.k-footer__bottom` (full row; subscribe up to 480 px; `.k-footer__social` icon links at the right, only real profiles).
- **Container:** the top rule runs full width, the CONTENT sits in the page container – `.k-footer__grid` sets `width: min(100% − 2 × --gutter, --container)` itself, so the footer never needs a wrapper and never runs to x = 0. Put the footer directly after `<main>`.
- **Gap:** the last section carries `data-pb="footer"` (192 / phone 112); the footer then adds no margin of its own (no doubled gap).

## Copy-paste HTML
```html
<header class="k-header">
 <div class="k-header__inner">
 <a class="k-header__logo" href="#" aria-label="Home">fieldkit</a>
 <nav class="k-header__nav" aria-label="Main">
 <button class="k-btn k-btn--quiet" type="button" aria-expanded="false">Kits <svg class="k-icon k-btn__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
 <a class="k-btn k-btn--quiet" href="#">Guides</a>
 </nav>
 <div class="k-header__end"><a class="k-btn k-btn--secondary" href="#">Try it</a><a class="k-btn k-btn--primary" href="#">Book a visit</a></div>
 <button class="k-iconbtn k-header__menu" type="button" aria-label="Menu"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg></button>
 </div>
</header>

<footer class="k-footer">
 <div class="k-footer__grid">
 <p class="k-footer__claim">Measure it.<br>Own the data.</p>
 <div class="k-footer__cols">
 <div><p class="k-footer__head">Kits</p><a href="#">Air</a><a href="#">Noise</a><a href="#">Light</a></div>
 <div><p class="k-footer__head">Help</p><a href="#">Manuals</a><a href="#">Contact</a></div>
 </div>
 <div class="k-footer__bottom">
 <form class="k-subscribe"><label class="k-field-label" for="kf-mail" style="margin:0">Newsletter</label><input class="k-field" id="kf-mail" type="email" autocomplete="email"><button class="k-btn k-btn--primary k-btn--lg" type="submit">Subscribe</button></form>
 <nav class="k-footer__social" aria-label="Social">
 <a href="#" aria-label="Instagram"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true"></svg></a>
 </nav>
 </div>
 </div>
</footer>
```

## States
- Nav item hover: `--surface-hover` + `--ink`; open menu `aria-expanded="true"` and current page `aria-current="page"` → `--ink` (button family).
- Footer link hover: `--text-2` → `--ink` (instant).
- Field: hover edge `--line-raise`; focus edge `--accent-3` + 1 px `--accent-3` ring; placeholder `--text-4`.
- Both modes: `--header-glass` and all tones are roles; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
None of its own; hover tones are instant (`--dur-hover`). Menus that open from nav items belong to the overlay family.

## Container behaviour
Viewport-based (page chrome): below 900 px the nav and the secondary CTA hide and `.k-header__menu` appears; footer claim and columns span the full row and the columns become 2. Section spacing tokens switch at 768 px.

## Do / Don't
- Do treat the header logo as a slot: the user's own logo file or wordmark, never an invented mark.
- Do keep nav items in the mono voice as quiet buttons; one primary CTA in the header.
- Do give every field a visible label (or a labelled row heading beside it).
- Do keep the footer claim at 400 in `--text-3` – large but dim.
- Don't add a shadow under the header in dark mode; the glass tone and the page do the separation.

## Page shell (website foundations)
```html
<body>
 <a class="k-skip" href="#main">Skip to content</a>
 <header class="k-header">…</header>
 <main id="main"> …sections, hero first… </main>
 <footer class="k-footer"> … legal links only as placeholders: <a href="#impressum">Imprint</a> <a href="#datenschutz">Privacy</a> </footer>
</body>
```
Icon-only links (social, close, menu) carry `aria-label`; decorative SVG `aria-hidden="true"`. Images: `width`/`height` = real pixels, `loading="lazy" decoding="async"`; the first-screen image `loading="eager" fetchpriority="high"`.
