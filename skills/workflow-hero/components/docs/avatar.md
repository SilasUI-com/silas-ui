# avatar – initials avatar, group, person, logo, logo tile, logo grid, marquee, ticker

Measured: avatar ring 2 px. Logo tile 96 h, surface `--surface-subtle`, 1 px line, radius 6, padding 0/24, logo 20 h, single-color (`filter: brightness(0)`). Grid 5 × 3 or strip 8 × 1, gap 12. The measured reference shows customers as a tile grid; a marquee is only prepared (`25s linear`).

**Motion in one line:** logo opacity 0.7 → 1 and tile a touch darker (200 ms); marquee linear ≈ 55 px/s, pauses on hover/focus; step ticker moves one entry every 1 s (icon ticker above the title: graphic.md) (500 ms `--ease-shift`); with reduced motion both stand still (the marquee becomes horizontally scrollable).

## When to use which
| Class | When |
|---|---|
| `.k-avatar` (`--sm` 24, 32, `--lg` 40) | Person: **always a photo from 40 px** (`<img>` in the avatar; in drafts a kit portrait from `components/images/avatar-128/`, rules; checker V2). Initials only up to 32 px (meta lines, tables, feeds) or as the fallback; color `--1`…`--6` = graphic light steps `--g-N-light`, `--neutral` gray |
| `.k-avatar-group` | Team, participants; −8 overlap, ring 2 px; `.k-avatar--more` for "+n" |
| `.k-person` | Quote/card foot: avatar + name 14/500 + role 12 |
| `.k-logo` | Logo without tile (row, ticker, quote head) |
| `.k-logo-tile` in `.k-logo-grid` | Customer grid (default of the measured reference), 5 columns |
| `.k-logo-grid--strip` | narrow strip 8 × 1 under a head |
| `.k-marquee` + `data-k-marquee` | many logos in little height, motion wanted |
| `data-k-marquee="step"` | calm ticker (steps instead of flow) |

Real customer logos as `<img>`/`<svg>` in `.k-logo` – they become single-color automatically. `alt` = company name, `width`/`height` = real aspect ratio (the CSS sets the height), `loading="lazy" decoding="async"`. For demos and templates: 25 placeholder marks in `components/logos/marks/` (rules and names ), markup `<span class="k-logo k-demo-logo" role="img" aria-label="Name (placeholder logo)" data-k-mark="m1"><svg …/><b>Name</b></span>` (CAPS names + `k-demo-logo--caps`); never the same mark twice on one page. Photos in the avatar: `<img alt="">` in `.k-avatar`.

```html
<span class="k-avatar k-avatar--2" aria-hidden="true">LM</span>

<div class="k-avatar-group" role="img" aria-label="5 people on the team">
 <span class="k-avatar k-avatar--1">AK</span><span class="k-avatar k-avatar--2">LM</span><span class="k-avatar k-avatar--more">+3</span>
</div>

<div class="k-person">
 <span class="k-avatar k-avatar--lg k-avatar--3" aria-hidden="true"><img src="images/avatar-128/approachable-product-manager-in-morning-light.webp" width="128" height="128" alt="" loading="lazy" decoding="async"></span>
 <span class="k-person__text"><span class="k-person__name">Jana Sommer</span><span class="k-person__role">Head of Operations</span></span>
</div>

<ul class="k-logo-grid" aria-label="Customers">
 <li><a class="k-logo-tile" href="#"><span class="k-logo"><img src="logo-kunde.svg" width="120" height="32" alt="Customer A" loading="lazy" decoding="async"></span></a></li>

</ul>

<div class="k-marquee k-marquee--tiles" data-k-marquee>
 <ul class="k-marquee__track" aria-label="Customers">
 <li><span class="k-logo-tile"><span class="k-logo"><img src="logo-a.svg" width="120" height="32" alt="Customer A" loading="lazy" decoding="async"></span></span></li>

 </ul>
</div>
```
Speed: `style="--marquee-speed: 40"` (px/s) on `.k-marquee`; direction `--reverse`; logos without tile: `.k-marquee` without `--tiles`.

## Do / Don't
- Do: logos single-color and equal height (20). Don't: colorful logos or different heights.
- Do: tile grid as the default, marquee only with > 10 logos. Don't: two marquees on one page.
- Do: avatar colors from `--g-*` (graphic palette). Don't: pastel as a surface outside avatars/graphics.
- Do: the marquee pauses on hover and stands still with reduced motion (built ). A logo marquee whose set is narrower than its window stands still (`.is-static`) instead of repeating logos. Don't: custom keyframes.
