# native – the native-form kit

**Why:** the source draws consoles, terminals and ASCII art because that is ITS product. A page about a clinic, a gym, a podcast or a bakery must show ITS subject in its real shape (a calendar, a timer, a waveform, an order ticket) – drawn in this style. Export the style, never the source's formats.

Files: (objects), (text-art variants, docs/format.md), (loops + generators, needs first), demo. Scenes that combine these objects: docs/scene.md. Evidence: style values = measured rules (radii 1/2/4, 1 px hairlines, surface steps, mono micro labels, accent set, motion tokens); the forms themselves are **derived** (the source shows none of them).

## Decision step (before every graphic)
Write `<!-- Scene: <what the visitor sees> → <native form> → <composition + loop> -->` with three answers: **what must the visitor SEE** → **its native form** → **which kit objects + which loop**. Rows only when the native form IS a list (log, inbox, invoices). Never draw a subject as a console because the source did.

## Shared rules (all objects)
| Rule | How |
|---|---|
| Object ground | `var(--kn-obj, --surface-2)`; inner wells `var(--kn-obj-, --page)`; edge `var(--kn-obj-edge, transparent)`. A `--surface-2` stage (`.k-scene--panel`) flips them to `--page` / `--surface-2` / `--line-strong`. |
| Size container | every object has `container-type: inline-size` and a compact form (≤ 340 / ≤ 300 px of its OWN width). Never viewport media queries. Test mentally at 340 and 600 px. |
| Micro voice | labels, times, ids: mono 10 uppercase tracked `--text-3`; UI text 11 (`--fs-micro`) in `--text`; readable values never in `--text-4`. |
| Accent | only the live/selected thing: accent text on `--accent-surface` + `--accent-ring` (15 %). One per object. Other "on" states stay neutral (`.k-switch.is-set`). |
| Tones | categorical colours only via `[data-ton="1…6"]` → `--kn-c` (= `--g-N`), `--kn-c-l` (tint), `--kn-c-d` (dim). Tints of other surfaces: `color-mix(in srgb, var(--kn-c) 10 %, var(--kn-obj-))`. No foreign hues. Red (`--error`) only for a real error or "leave". |
| Radii | 1 px chips/badges/cells (`--r-xs`), 2 px controls (`--r-sm`), 4 px objects (`--r`). `--r-pill` only for status dots and the travelling dot. |
| Lines | 1 px solid; dashed/dotted only as glyphs (`.k-ticket__cut`). |
| Seats | `data-sitz="unten"` / `"oben"` on an object (or on the scene stage) → radius 0 and no frame on that edge. Default = inset all round (trust/feature card visual at the top). |
| Photos / logos | `data-foto` = the user's `<img>` filling its slot; no photo → keep the drawn graphic, never a placeholder picture. Logos only as the user's `data-logo` images (monochrome by filter, see card/navfoot); never drawn seals or invented logos. |
| Entrance | `data-k-play` on the object (children fade in reading order, 350 ms ease-out, 150 ms apart; no rise, no blur). Overlapping parts (avatar stack, satellites) **wipe** (`data-k-wipe` or `.k-avs > *`): clip-path on the same timing, opacity stays 1. |
| Loop | one idle loop per object (`data-k-loop`), paused offscreen/on hover, still under reduced motion. |
| Mock controls | spans, not buttons (pictures of controls). |

## Objects
| # | Object | Classes | Compact form | Loop |
|---|---|---|---|---|
| 1 | App panel | reuse `.k-console` + `__bar` (`.k-console__title` + `.k-console__live` status) + `.k-console__view` (`--split` 3: 2). For a sidebar app use `.k-appshell`. No address bar. | split stacks ≤ 440 | whatever it holds |
| 1b | Phone app | no phone frame: show the screen content itself as the native object (`.k-timer`, `.k-cal`, `.k-set`, `.k-thread` …) | the object's own compact form | content |
| 2 | Call window | `.k-call` > `__head` (`__title`, `.k-badge` Live, `__time`) · `__grid` > `figure.__tile[data-ton]` (a real photo `<img>` filling the tile – `components/images/call-400/` for demos, the user's photo on a live page; never initials – `figcaption.__name`; `.is-speaking`) · `__caption[data-k-caption]` (`__who` + text) · `__bar` > `__btn` (`--leave` = the only red) | ≤ 320: 4: 3 tiles, 24 px avatars, button labels hide | `cycle` with `data-k-sel=".k-call__tile" data-k-cls="is-speaking"`; tiles carry `data-k-who`/`data-k-say` → caption swaps |
| 3 | Document | `.k-doc` > `__head` (`__title`, `__meta`) · `p.__line` (`b` = term) · `.__line.is-decision` (badge + text + `.k-caret--line`) | ≤ 300: meta hides | `type` on the decision text `[data-k-line]` |
| 4 | Calendar | `.k-cal` > `__head` (`__title`, badge) · week `__week` (`__day` with `grid-column`, `__hour` with `grid-row`, `__slot[data-ton]` with `--d` column / `--h` row / `--len` span; `.is-on` = the visitor's slot) · month `__month` > `__date` (`.is-muted`, `.is-booked[data-ton]`, `.is-on`) | ≤ 340: 3 days; days/slots with `data-opt` drop | `ping` (`.k-ping` on the `.is-on` slot) or `cycle` over slots |
| 5 | Ring / gauge | `.k-gauge` > `__ring` (`--p` = lit segments of 24, `--kn-seg`) > `__val` (`[data-k-num]` + `__unit`) · `__label` | ≤ 200: 80 px ring | `count` on the ring: `data-k-to="20"` (segments), figure scales with it |
| 6 | Bar chart | `.k-bars` > `__plot` > `i.__bar` (`--v` 0–1; one `.is-on` with `__val`) · `__xs` > `__x` (`.is-on`) | ≤ 300: every 2nd x label hides | `draw` (bars regrow in 6 steps, stand, fade, restart) |
| 7 | Line / step chart | `.k-chart` > `__head` · `__y` > `__tick` · `__plot` > `svg.k-draw` (`path.__area`, `path.__line`, optional `__ghost`) + `__now.k-ping` (`--x`, `--y`) · `__x` | ≤ 300: y axis hides | `draw`: the svg box wipes open (one continuous stroke), stands, fades, restarts |
| 8 | Timer / dial | `.k-timer[data-k-from="mm:ss"]` > `.k-gauge__ring` (60 segments, `--kn-seg-fine`) > `__time[data-k-time]` · `__label` (`b` = current exercise) · `__next` | ≤ 240: smaller ring and figure | `tick` (one real second, `--kn-tick`) |
| 9 | Media player | `.k-player` > `__art` (user `data-foto` or a text-art field) · `__meta` (`__title`, `__time`) · `__track` (`--kn-at` progress, `__mark` `--at` chapter ticks) · `__row` > `__ctl` (mono bracket controls) · `ol.__chs` > `li.__ch[data-k-at]` (`time` + title, `.is-on`) | ≤ 300: art shrinks to 48, art text hides | `cycle` over `.k-player__ch` (sets `--kn-at`) |
| 10 | Map / route | `.k-map` (dot grid) > `svg` (viewBox 400 × 240, `preserveAspectRatio="none"`: `.k-map__area`, `.k-map__road`, `polyline.k-map__route[data-k-path]`) · `__pin` (`--x`/`--y` in % of the viewBox; `--to` = accent destination) > `__tag` · `__dot` | ≤ 300: 4: 3, only the destination tag stays | `route`: the dot hops along the path (`data-k-hops`), px from svg geometry, never while hidden, re-placed by ResizeObserver |
| 11 | Chat thread | reuse `.k-thread` / `.k-msg` / `.k-msg--own` / `.k-msg__typing` (needs tokens) | – | `caret` |
| 12 | Settings rows | `.k-set` > `__row` > `__texts` (`__label`, `__sub`) + `.k-switch` (`.is-on` accent = the changed row, `.is-set` = on but quiet) | ≤ 300: sub line hides | `ping` (`.k-ping` on the changed switch) |
| 13 | Permission panel | `.k-perm` > `__head` (`.k-av`, `__name`, badge) · `__row` (scope + `.k-seg` > `__opt.is-on`) · `__foot` (audit line) | ≤ 300: choice drops under the scope | `ping` on the changed option |
| 14 | Order / receipt | `.k-ticket` > `__head` (`__no`, badge) · `__cut` (glyph dashes) · `__line` (qty · `__item` · price; `.is-on` = the current line of a running order or queue) · `__total` · `__steps` > `__step` (`.is-done`, `.is-on`) | grid holds at 280 | `cycle` over `.k-ticket__step` at `--art-step-trace` |
| 15 | Before → after | `.k-ba` > `__side--before` (struck, `--text-3`) · `__arrow` · `__side--after` (accent ring, accent label) > `__label` + `__text` | ≤ 360: stacks, arrow turns ↓ | `ping` on a badge in the after side |
| 16 | Avatar stack | `.k-avs` > `.k-av[data-ton]` > `img` (a real photo; demos: `components/images/avatar-128/`; never initials) · `__more` | – | entrance wipe only; ping a new member if needed |
| 17 | Waveform | `.k-wave` > `__row` · `pre.k-ascii.k-ascii--block.k-ascii--fill[data-k-art="bars"]` · `__time` (`b` = played) | columns refit to width | `art` (bars scroll at 160 ms, played fraction `data-k-hi-frac` in accent) |
| 18 | Heatmap | `.k-heat` > `__labs` > `__lab` · `__grid` (`--kn-cols`) > `i.__cell[data-l="0…4"]` (`.is-on` today; `data-opt` on columns 9+) · `__foot` (`__legend`) | ≤ 300: 8 columns | `ping` on today's cell |

Levels of the heatmap come from the accent ramp only: 0 `--surface-hover` → 1 `--g-1-light` → 2 `--g-1-dark` → 3 `--accent-3` → 4 `--accent` (monotonic in both modes).

## Satellites (small objects that sit beside a main object)
`.k-satcard`, `.k-badge` (+ `.k-ping`), a `.k-console` strip, `.k-toast`, `.k-avs`. Rules: docs/scene.md.

## Both modes
Only role variables are used; no `[data-modus="hell"]` overrides exist or are needed. Checked by reading every role in brand.css: tints (`--g-N-light`) are dark in dark mode and light in light mode, marks (`--g-N`) flip contrast accordingly, the heat ramp stays monotonic, `--shadow-menu` is a near-invisible hairline in dark and a soft lift in light (satellites).

## Bad / good
- Bad: a fitness page showing a terminal with `workout start`. Good: the timer dial at 00:45 with "Round 3 of 8 · Plank".
- Bad: a phone, tablet or browser frame (status bar with "9:41", notch, home bar, address bar) – it looks cheap and dates the page. Good: the app's own screen content as a panel inside a scene with a "Next session" satellite (docs/scene.md).
- Bad: four call tiles in green/blue/orange/purple full-strength fills. Good: tiles tinted 10 % of their tone on the well, a real photo per tile, ONE accent ring on the speaker.
- Bad: grey bars only / "Illustration" labels. Good: real names, values and states from the story.
