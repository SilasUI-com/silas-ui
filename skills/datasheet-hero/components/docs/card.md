# card – link card, icon card, feature card, tile card, panels, mini list

Four card anatomies plus two panels. Link card: 1 px `--line`, radius 4 (`--r`), pad 20 (`--card-pad`), title 18 `--ink` + ▸, text 14 `--text-3`; hover fills `--surface` instantly. Feature card: mono kicker over a `--surface-2` stage with a native mini UI, two-tone rows below. Tile card: `--surface-3` tile with title + text at one edge and a graphic inside. Cards size from content; equal heights come from the grid.

`@replaces: generic card, feature tile, bento cell, icon box, panel`

## When to use / not for
| Need | Use |
|---|---|
| link to a page or topic | `.k-card` (`<a>`) |
| same + a symbol | `.k-card` with `.k-card__icon` |
| show a capability with a small live UI | `.k-feature` |
| carry a graphic (console, ASCII) with a short claim | `.k-tilecard` |
| plain window body for a console/table/scene | `.k-panel` (`--framed` on `--page`) |
| three audiences or options in one band | `.k-splitpanel` |
| not for | plan comparison (`.k-plan`) or people (`.k-person`) – see `mehr.md` |

## Anatomy
- `.k-card` – column, gap `--sp-1`, container. `.k-card__title` (18/24, 400, `--ink`; its `.k-tri` is `--accent`) · `.k-card__text` (14/18 `--text-3`).
- `.k-card__icon` – 24 tile (`--sp-6`), `--accent-surface`, `--accent` 12 px icon, radius `--r-xs`, `--sp-4` below.
- `.k-feature` – column, gap `--sp-3`. `.k-feature__stage` – ratio 17.5 / 12.5, `--surface-2`, radius `--r-sm`; holds `.k-minilist` or another native mini UI (`data-grafik`).
- `.k-tilecard` – `--surface-3`, pad `--sp-5`, gap `--sp-6`, radius `--r`. `data-kopf="unten"` puts the head at the bottom. `.k-tilecard__head` (max 42ch; text switches to `--text-2`) · `.k-tilecard__art` (min 200, centred).
- `.k-panel` – `--surface-2`, radius `--r`. `.k-panel--framed` – `--page` with 1 px `--line-strong`.
- `.k-splitpanel` – one `--surface-2` band, auto-fit columns (min 240) split by 1 px `--line`.
- `.k-minilist` / `.k-minilist__row` – rows on `--page` inside a stage; `.is-on` = selected.

## Copy-paste HTML
```html
<a class="k-card" href="#">
 <span class="k-card__title">Air quality surveys<span class="k-tri" aria-hidden="true"></span></span>
 <span class="k-card__text">Map CO₂ and particulates room by room, then hand the client a report the same day.</span>
</a>

<a class="k-feature" href="#">
 <span class="k-kicker">Live readings<span class="k-tri" aria-hidden="true"></span></span>
 <span class="k-feature__stage" data-grafik>
 <span class="k-minilist">
 <span class="k-minilist__row"><span class="k-micro">North wall</span><span class="k-code">412 ppm</span></span>
 <span class="k-minilist__row is-on"><span class="k-micro">Meeting room</span><span class="k-code">1 180 ppm</span></span>
 </span>
 </span>
 <ul class="k-tonerows"><li><b>One-second</b> sampling</li><li><b>Threshold</b> alerts on site</li></ul>
</a>

<div class="k-tilecard">
 <div class="k-tilecard__head"><span class="k-card__title">Calibrated before every survey</span><span class="k-card__text">Each probe checks itself against a sealed reference cell.</span></div>
 <div class="k-tilecard__art" data-grafik></div>
</div>
```

## States
- Hover (instant, `--dur-hover` = 0): `a.k-card` → `--surface` fill; `a.k-feature` → kicker `--ink`. Nothing lifts.
- Selected mini-list row: `.is-on` → `--accent-surface` + 1 px `--accent-ring` inset + `--accent` text.
- Focus: global `--focus-w` `--accent` ring around the whole link card.
- Disabled: not defined – omit the link.
- Both modes: colours are roles; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
Graphics inside stages/tiles enter with `data-k-play` (`--dur-enter-g` 350 ms) and keep moving with `data-k-loop` – see `motion.md`.

## Container behaviour
`.k-card`, `.k-feature` and `.k-tilecard` are containers: at ≤ 300 px wide card and tile padding drops to `--sp-4`. Cards never read the viewport; put them in `.k-cards` (mehr) for balanced rows.

## Do / Don't
- Do keep frames at 1 px `--line` and radius 4 (`--r`); depth comes from surface steps, not shadows.
- Do use `--text-2` for text on `--surface-3` tiles (built into `.k-tilecard__head`, else `.k-on-tile`).
- Do fill stages with a native mini UI, console or ASCII drawing of the user's subject – or the user's own photo slot.
- Don't put a placeholder image or stock photo in a stage.
- Don't add hover lifts, scale or glow; one instant surface step only.
