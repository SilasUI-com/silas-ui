# base – foundation: icon, type roles, container, stack/cluster, dark context, motion

All other families build on this. Load: `rules/brand.css` → `rules/tokens.css` → `components/components.css` (contains ) → `components/components.js` (contains ).

**Motion in one line:** text stands still; only the inner parts of graphics appear once (opacity + 8 px + blur 2 px, 300 ms `--ease-enter`, +40 ms per element); nav letters roll (−1.5 em, 500 ms `--ease-roll`, +10 ms per character).

## Icon
Lucide from `icons/` (list ): copy the `<path>` lines into the SVG, never draw your own. Size = font size (1em), stroke `--icon-stroke` (1.7 in viewBox 24) scales with it, as in the measured reference.

| Class | Size | For |
|---|---|---|
| `.k-icon--xs` | 12 | Mock rows |
| `.k-icon--s` | 14 | Chips, search, tabs |
| `.k-icon--m` | 16 | Buttons, lists, chevron (default) |
| `.k-icon--l` | 18 | Cards |
| `.k-icon--xl` | 24 | Card icon, tile |
| `--muted` / `--fill` | | muted / filled glyph |

```html
<svg class="k-icon k-icon--m" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>
```

## Type roles
Heads in the heading font with **one** weight (500); only display, H1 and H2 run tighter (`--ls-head`). Text and UI in the text font. No UPPERCASE except `.k-eyebrow--mono`.

| Class | Size (mobile) | When |
|---|---|---|
| `.k-display` | 72 (48) | centered product hero, once per page |
| `.k-h1` | 48 (36) | page H1 left |
| `.k-h2` | 36/40 (30/34) | section title; lead below with 20 (`--head-gap-h2`) |
| `.k-h2--cta` | 36/40 (24) | closing band, card head (without tight tracking) |
| `.k-h2--xl` | 48 (30) | large section title on product pages |
| `.k-h3--lg` | 30 (24) | prose subhead, metric title |
| `.k-h3` | 20/28 | card and tile titles, always 500 (no 600 head) |
| `.k-h4` | 16/24 | list/pill label |
| `.k-quote` | 20/28 (16) | quote, heading font 400 |
| `.k-eyebrow` | 14 muted | eyebrow in sentence case |
| `.k-eyebrow--mono` | 12/500 UPPERCASE mono | date, version |
| `.k-lead` | 16/24 muted | lead under H1/H2 |
| `.k-body` | 14/20 muted | body text, card text; `--prose` = 1.625 (22.75) and ≤ 75 characters |
| `.k-ui` | 14/500 ink | control text |
| `.k-small` / `.k-meta` | 12/16 muted | legend, legal, meta |
| `.k-label` | 12/500 ink | small label |
| `.k-mono-figure` | mono 60/300 (40) | metric; `--m` 36 in a quote, `--s` 12/500 date (role mono-label) |

```html
<p class="k-eyebrow">Eyebrow</p>
<h2 class="k-h2">Section title in one sentence</h2>
<p class="k-lead">A lead with the message.</p>
<div class="k-stack k-gap-2"><p class="k-small">Hours saved per month</p><p class="k-mono-figure">1,280</p></div>
```

## Container, stack, cluster
`.k-container` = 1440 outer, 40 inner margin (mobile 24) → 1360 content. `.k-container--narrow` = 960 column (product pages). `.k-stack` vertical, `.k-cluster` horizontal wrapping; gap via `.k-gap-1…12` (×4 px) or roles: `.k-gap-head` 16 (eyebrow → title → lead), `.k-gap-content` 48 (head → content), `.k-gap-grid` 20, `.k-gap-tiles` 12. Modifiers `--center`, `--start`, `--between`, `--nowrap`.

## Dark context
`.k-on-dark` on the dark band or dark card: surface ink, text white, text-2 white 68 %. All families read the context and swap their roles themselves (buttons, fields, tabs, badges, footer). Dark band: optional, at most one per page, only for a real high point.

## Motion basics
- **Reveal:** `data-k-reveal` (equivalent to `data-reveal` from the rule set) on every element inside a graphic; `data-k-reveal-group` on the parent assigns `--i` automatically (otherwise `style="--i: 2"`). `data-k-reveal="step"` = step sequence "working …" (350 ms, every 300 ms). Without JS everything is visible.
- **Letter roll:** `<span class="k-roll">Text</span>` in a link/button. splits the text, sets `aria-label` on the link and `aria-hidden` on the characters.
- **Reduced motion:** `--motion-on: 0` (tokens.css) sets all durations to 0, reveal targets are there immediately, rolls and loops (`.k-loop`, marquee, pulse) stand still.

```html
<div data-k-reveal-group> 
 <div data-k-reveal>Row 1</div>
 <div data-k-reveal>Row 2</div>
</div>
<a class="k-nav__link" href="#"><span class="k-roll">Pricing</span></a>
```

## Do / Don't
- Do: reveal only inside mocks/graphics. Don't: fade in headings, leads, cards or logo grids.
- Do: one head weight (500). Don't: mix 600/700 for H1/H2.
- Do: icons from `icons/` with `.k-icon`. Don't: draw icons, Unicode arrows "→", custom `stroke-width`.
- Do: spacing via `.k-gap-*`/tokens. Don't: `margin` in px on components.
