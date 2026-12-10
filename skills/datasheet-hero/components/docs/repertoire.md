# repertoire – the graphic families of the whole source site

CSS, JS (runs before ). Demo `#repertoire` in the catalog. Source basis: Messung §c (graphic families G1–G21) and §d (colour semantics).

**Job:** give every content shape its own graphic, so a page is not built from one recipe. Pick by **what the section says**, never to fill a slot. Already existing parts are reused, not duplicated: named cursors `.k-zeiger` (ebenen.md), quota rows `.k-quote` + `.k-fuell[data-grenze]`, chart reading `.k-kurve` + `.k-chart__lesen`, cut-off edge cards `.k-randkarte`, status tags `.k-badge--*`.

## Semantic tones (one meaning each – never decoration)
| Tone | Token | Badge | `data-zustand` | Means |
|---|---|---|---|---|
| accent (green) | `--accent` | `.k-badge` | `laeuft` | running, ours, done, the brand's own object |
| info (blue-violet) | `--info` | `.k-badge--info` | `startet` | starting, in progress, being set up |
| notice (amber) | `--notice` | `.k-badge--notice` | `wartet` | waiting, warning, external, needs a look |
| error (red) | `--error` | `.k-badge--error` | `grenze` | limit reached, failed, blocked |
| alt (purple) | `--alt` | `.k-badge--alt` | – | second series, second actor, second category |

Rule: a tone appears only where its meaning is true for the content. One section uses at most accent + one other tone, except a legend of a real series. Brand files keep working: each brand sets the roles, never the families.

## Families
| Family | Class | Take it when | Why | Never |
|---|---|---|---|---|
| card pair + connector + pill | `.k-paar[data-ungleich]` (`__link`, `.k-pill[data-zustand]`; `data-ungleich`: the two cards differ in size on purpose) | two objects of one event: request → answer, device → gateway, order → kitchen; a centred hero band (HV3) | the line is the relation, the pill is the moment | more than 2 cards; a pill without a state |
| copyable value | `.k-copy` | an address, code, key, number the reader would copy | the underline + copy icon say "this is real data" | on prose words |
| product surface | `.k-produkt` (`__links`: `__karte` live card, `__steg`, `.k-spec`; `__rechts`: `[data-foto]` or `.k-iso`) | a physical or nameable product with a live value and a data plate (HV2 head) | the reader sees the thing, its state and its facts at once | without a product: use T21 cards instead |
| code over its run | `.k-ueber` (`.k-codepanel` over `.k-console`) | a setting/plan and what it caused | cause and effect in two layers | code nobody would write |
| tinted cards | `.k-tint` (`data-ton` 2/3/4, `data-stufe="2"`) | featured posts, events, categories where colour = category | the tone carries the grouping, the art repeats it | more than 2 tones in one row; tone without category |
| isometric drawing | `.k-iso[data-k-iso]` (board, box, part, rack, dach, zylinder, cable; `fokus`, `ton`, `zustand`) + `.k-iso__notiz` | a building, a site, a machine, a crate, tanks – a thing with physical parts | our own line drawing names the parts; the focus part is the subject; the lead-line caption names it | traced from a photo or another site; a chip-with-pins scene (the source's motif); a boxed "Fig. 1" caption; more than one focus |
| stacked series + legend | `.k-stapel[data-k-reihen]` + `.k-legende` | real series over time (article figure) | the order of tones = the order of series | invented data presented as fact |
| step rail | `pre.k-pfad[data-k-pfad="#list"]` | an ordered process of 3–6 steps | our own rail: hollow node per step on its title line, goal filled, dotted rail, broken leader | the source's numbered staircase with arrows; fewer than 3 steps; inside a card |
| hero band texture | `data-textur="lineal|ohne"` on a hero band | T2 centred hero band (faint, sides only) | OUR OWN measuring-ruler texture: it frames the band like a datasheet margin | the source's dot/tick field (never rebuild its signature motifs; better none than a look-alike); inside cards or graphics; below the hero; on phones (hidden) |
| heading build-up | automatic on `main h1–h4` | always – one fixed entrance for every heading | (the source's headings are static) | per-heading variants; repeat on scroll |

## Isometric primitives (`data-k-iso`)
JSON list of parts. Units = grid steps (20 px at scale 1). `x, y` on the board plane, `z` height above it, `w` width, `d` depth, `h` height.
- `board` – the ground plate (always first, one per figure).
- `box` – a housing or building; `part` – small component; `rack` – stacked units (`n`); `dach` – gable roof prism on a box (`z` = box height, ridge along x); `zylinder` – tank, t, riser (`r` radius, `h` height).
- No chip-with-pins primitive: that scene is the source's signature motif.
- `cable` – `pfad: [[x,y,z], …]`, drawn last.
- `fokus: true` – accent outline, exactly one per figure. Caption: `figcaption.k-iso__notiz` (accent lead line + mono name; `data-notiz="unten-links"` pins it into the corner). `ton: 2` – alt tone. `zustand: "grenze"` – error tone (only if the content says limit/failure).
- Motion: every part is a `data-k-part`, so the D2 entrance plays part by part in reading order. No loop.

## Heading build-up
Each word gets a `span.k-gw` overlay; each character starts left → right with a small fixed jitter, shows 1–3 glyph ticks (`--art-step-d2`) from a text-art glyph pool, then locks on its real character. Whole heading ≤ `--dur-aufbau` (600 ms). The real text keeps its box (transparent fill under the overlay) → no layout shift; when built, the word spans are removed again (plain heading text). Runs once, when 6 % inside the viewport. Reduced motion or no JS: text shows at once. Headings inside `[data-grafik]` (mock UI) and catalog captions do not build up.

## Checks
- Contrast: `.k-pill` and `.k-tint` fills × text are checked in both modes (checker K1, DM1–DM5).
- `info.varianten` in the report lists the families and pattern variants a page uses.

## List filter
`[data-k-filter="#list"]` around `select[data-k-filter-feld="x"]` (rows carry `data-x`) and `input[type=checkbox][data-k-filter-flag="y"]` (rows carry `data-y`); non-matching rows get `hidden`. Used by T31.

## Own motifs, not the source's
The families keep the source's logic (hairline isometrics with one focus, a band texture at the sides, a path beside steps); the motifs are ours: ruler texture instead of the dot/tick field, roofs/tanks/crates instead of chip-with-pins boards, a lead-line caption instead of a boxed figure number, a node rail instead of the numbered staircase. No text-art numerals and no 404 text art.
