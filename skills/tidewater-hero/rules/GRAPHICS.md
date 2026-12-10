# GRAPHICS – how to draw for Tidewater (recipes for NEW subjects)

The style shows its product as **drawn dark UI in one window on a dark metal stage**. No photos, no illustrations, no 3D, no icons as hero art. Every scene uses the art roles only (`--art-*`, `--on-art*`), mono 12 for text, ≥ 2 grey steps, one state colour, real content for the user's subject.

## 1 The stage (`.k-stage`)
- Layers (quiet grid V3 + gra): `--art-stage` base (role stage; the light field is blended with `luminosity`, so the stage hue of any palette tints the metal) → own smooth light field `components/art/stage-{1,2,3}-{1600,800}.webp` (broad smoothstep light, one soft sheen band, no baked gra, sub-LSB dither, WebP q90 – never a copied texture) → veil `--art-veil` → 64 px grid (`--grid-cell`, `--art-grid` white 3.5 %) with plus marks only at every 4th crossing (`--art-mark` 10 %) → fine grain as its own lossless layer (`--stage-grain`: SVG feTurbulence ≈ 1 px, 128 px tile, opacity 4.5 % light / 3.5 % dark). Never bake grain into the light field (banding, blocks); never use a coarse high-alpha noise (reads as dirt).
- One stage = one window (or one graph). Fill ≥ 40 % of the stage. Alternate `data-tex` 1/2/3 down a page.
- Radius 21 for section stages, 4.25 for tiles (`--r-tile`); identical in both modes (`data-kunst-insel`).

## 2 The window (`.k-window`)
- Bar 34 px: three dots (`--win-red/yellow/green`, or `--quiet` = all `--on-art-4`), mono title in `--on-art-3` ("tool — path" or "view · period"), live dot right (`.k-window__live`, pulses).
- Body padding 25, glass `--art-window` at 88 %, inner hairline `--art-edge`, shadow `--shadow-window`.
- Width via `--k-window-w`: 880–1008 in a section stage, 100 % in tiles and split stages.

## 3 Scene recipes (pick by the subject's verb)
| Subject does … | Scene | Parts | Idle loop |
|---|---|---|---|
| runs a long job | mission | `.k-app__head` + `.k-progress` + `.k-panes` (tasks / log) + `.k-keys` | state dot pulse |
| executes commands | terminal | `.k-term` verbs + `→` results + `.k-caret` | caret blink (steps(1)) |
| converses / assists | agent | `.k-app-split` with `.k-side` + `.k-step` + `.k-tool` + `.k-prompt` | live row pulse |
| measures / reports | usage | `.k-stats` (2–4) + `.k-bars` (3–5 rows, colours clay/rust/tan/dim) | live dot pulse |
| audits / logs | audit | `.k-stats` + `.k-log` with ok/warn words | live dot pulse |
| connects things | graph | `.k-chipgraph` (core node + 4–6 nodes, SVG lines `vector-effect: non-scaling-stroke`) | nodes drift 3 px |
| plans | checklist | `.k-tasks` with done ✓ / active (light row) / queued ○ | state dot pulse |
| books / schedules | week calendar | `.k-cal` day columns, `.k-cal__slot` (`.is-active` now, `.is-open` free); windows under 480 px show 3 days (container query) | live dot pulse |

Write the content from the user's subject (file names, item names, numbers that add up). Never placeholder words ("Lorem", "Item 1", "Label").

## 3a Graphic families and repetition
Every stage belongs to ONE family. A page shows each family **at most once** (checker V4, `grafik_familien` in on; tiles in one row are checked by V2). Pick the family from the section's verb, not from the previous stage. The family is read from the leading part, or named on the stage: `data-grafik="<family>"`.

| Family | Recipe (parts) | Pick when the section … | Idle loop |
|---|---|---|---|
| auftrag (job) | `.k-progress` + `.k-panes` + `.k-keys` | runs one long job | state dot pulse |
| terminal | `.k-term` + `.k-caret` | shows commands (software only) | caret |
| agent | `.k-app-split` + `.k-side` + `.k-step` + `.k-prompt` | talks with the user | live row pulse |
| nutzung (usage) | `.k-stats` + `.k-bars` | reports amounts over time | live dot |
| protokoll (log) | `.k-stats` + `.k-log` | proves what happened, line by line | live dot |
| graph | `.k-chipgraph` + `.k-node` | connects 4–6 things | node drift |
| checkliste | `.k-tasks` | plans steps with done / now / next | state dot |
| kalender | `.k-cal` | books or schedules | live dot |
| **akte (record)** – new | `.k-stats` (optional) + `dl.k-kv` (4–6 key → value rows) + one `.k-chips-art` status line | holds ONE thing and its facts (an order, a pilot, a patient, a contract) | live dot in the bar |
| **eingang (inbox)** – new | full-width `.k-side__row` list (dot state · title · `small` meta right), one `.is-active`, one `.is-live` | sorts incoming items (requests, tickets, applications) | live row pulse |
| **vorher-nachher** – new | `.k-panes` with the old values left (`--on-art-3`) and the new values right (`--on-art`), same rows on both sides; `data-grafik="vorher-nachher"` | changes a state (migration, cleanup, rewrite); also standard section S5 | none; the entrance carries it |
| **stapel (stack)** – new | main window + one `.k-window--float` satellite with the single result (`data-k-stack` on the stage); `data-grafik="stapel"` | one action yields one result (approval, receipt, alert) | satellite dot |

Order on a page: opening stage = the product's own view (auftrag, agent, terminal or the subject's native view, §7a); proof stages = protokoll or nutzung; plan/close = checkliste, kalender or akte. Two neighbouring stages never share a family, and the closing tile's stage takes a family the page has not used yet.

## 4 Charts inside windows
- Bars: 4 px tracks `color-mix(--on-art 10 %)`, fills from the art series (`--art-clay`, `--art-rust`, `--art-tan`, `--art-dim`; state `--art-ok/-warn/-hot`). Values right, tabular.
- Stat cells: mono caps label `--on-art-3`, sans 24 figure `--on-art`, unit small.
- No pie/donut, no 3D, no gradients inside charts.

## 5 Motion of every graphic (entrance AND idle loop)
- Entrance: `data-k-play` on the stage + `data-reveal` on the window/graph → rise 80 px, 850 ms out-quint, staggered 80 ms between parts (first frame already hidden by CSS → no flicker).
- Idle loop by type (table §3); runs only while visible (`.is-play`), never under reduced motion, never on the element that has the entrance.
- Home hero only: `data-k-zoom` (window scales.92 → 1 with scroll, `scale` property).

## 6 Tiles (`.k-stage--tile`)
Square, 4 per row; the window fills the tile inside a 25 px padding; every tile a DIFFERENT scene (checker V2: no repeated skeletons).

## 7 Closing tile (`.k-tile-dark`)
Dark art panel with the third light field, an outline mark (the user's logo mark or a simple geometric glyph), sub-1 sentence, light button.

## 7a Non-technical subjects
Set `<html data-label="text">`: window titles, slots and rows switch to the text face; times and ids stay mono. Draw the subject's own view (calendar, invoice list, practice chart), never a terminal.

## 8 Do / Don't
- Do: one scene per stage, real numbers, 2+ grey steps, mono 12 minimum.
- Don't: text on the stage outside the window, photos, the source's asterisk-like marks, copied UI strings, two stages in a row without paper between them.
- Don't ship a placeholder: no video or player mock without a real poster photo, no person or call tile without a face (`.k-ava` holds the demo portrait or the user's photo), no empty picture box, no `data:image/svg+xml` stand-, no dummy text. The stage art (`components/art/stage-*`) is drawn style art, not a photo slot. The checker's placeholder rule (`checker/CHECKER.md`) reports every one.
