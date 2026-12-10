# GRAPHICS – graphic craft of the Datasheet style

Measured on the reference (home, compute, ai; DOM of the product mocks, text-art probe, live motion). The source's own graphics (hardware photos, its ASCII artworks, its console screens) are NEVER shipped – these are recipes for drawing the USER's subject in the same craft. Classes exist in `components/` (docs per family); examples in (`#native`, `#szene`, `#console`, `#format`) and `sections/`.

## G-1 Character profile (what makes this style read as itself – check every graphic against it)
| # | Character | Means in practice | Why |
|---|---|---|---|
| C1 | **The product in the moment something happens** | ≥ 3 layers: ghost/ground · the working view · an event card (confirmed, sent, reached) that overlaps ONE corner. Recipe `.k-ebenen`, docs `components/docs/ebenen.md`. | a frozen screen shows a tool; the moment shows the benefit |
| C2 | **Tonal depth, not colour** | 3–5 grey steps carry depth; colour is a DATA area (fill under a curve, one marked row, the bar at its limit); the second actor is the second tone (`data-ton="2"`); red only as a status stroke | colour that means nothing competes with the one thing the text names |
| C3 | **Hairlines as the frame** | rows under tiles, column rules, spec tables, leader lines, icon rows with edge rules; filled grey boxes are the exception | a datasheet is ruled, not boxed; fills make the page heavy |
| C4 | **The graphic body moves, its labels stand** | loops by content (§G4b): the curve is, the bar fills, the pointer walks, the event card arrives; text never cycles; one spinner at most per page | moving text cannot be; a loop must say what the product does |
| C5 | **Quiet two-tone voice** | one weight, claim + qualifier in one element, kicker in accent, mono only for labels | engineering datasheet, not advertising |
| C6 | **Calm and edge** | only the home hero runs full width; every other section and the footer sit in the container | the one break-out is the signature; more of them is noise |
| C7 | **Datasheet details** | "Fig. n" boxes, icon tiles (accent glyph on the deep accent surface), icon rows with edge rules, spec tables, numbered lists | details carry the genre at a glance |

## G0 Decide first
1. **What must the visitor see?** → its **native form** (a booking = calendar, a workout = timer, a call = call window, a delivery = route map, a log = terminal). Rows-in-a-panel only when the native form IS a list. Table: `components/docs/scene.md` §Decision table.
2. **Stage it in the source's composition** (`.k-scene`): panel/tile stage → ONE main native object → 1–2 satellites from the same story (status badge, spec mini card, terminal strip, toast) → one entrance + one idle loop. Never a lone flat object; never every graphic as list cards.
3. Write `<!-- Scene: <what the visitor sees> → <native form> → <composition + loop> -->` above each graphic. Mark it `data-grafik` and `data-k-play`.

## G0b Scene grammar (parts and counts)
| Part | Count | Choose when … | Why |
|---|---|---|---|
| frame / stage | 1 | always: `.k-scene`, `.k-figure__stage`, tile stage, or the card itself (`.k-randkarte__art`) | the graphic needs one ground to read as one object |
| main object | exactly 1 | the native form of the subject (`components/docs/scene.md` §Decision table) | two objects of equal weight = no focus |
| rows / items in it | 2–5 readable (≤ ~20 readable parts in total) | always; more rows fade under a bottom mask, never smaller type | over 5 rows the eye stops reading and sees texture |
| event / satellite | 0–2 (one accent) | something was just confirmed, sent, reached, signed off (C1) | the moment proves the benefit |
| ghost | 0–1 | the main object has "more of the same" behind it | depth without a shadow |
| accent | exactly 1 | the thing the caption names | one focus |
| motion | 1 entrance + 1 loop by content | always (reduced motion = end state) | C4 |
One scene says ONE thing: never two scene types in one frame (a calendar AND a chart = two graphics). When content does not fit, drop a part – never shrink type or spacing.

**Content type → options (signal = what decides)**
| Content | A | B | C | Signal |
|---|---|---|---|---|
| a booking / slot | calendar + "Booked" event | ticket with steps | list with the slot lit | time of day matters → A; order matters → B |
| a value over time | curve with reading (`.k-kurve` + `lesen`) | stat tile + spark | bars | one moment's value is the claim → A |
| value against a limit | quota rows (`.k-quote` + `fuell`) | gauge | bars at limit | several rows → A; one → B |
| a command / log | console (R1) | code panel | text art trace | the system answers → A |
| two people on one thing | plane with two pointers (`.k-ebene` + `zeiger`) | thread with two avatars | doc with a margin note | they act at once → A |
| a hand-off along a route | `.k-fluss` | map with route | ticket steps | places matter → B |

## G0c Placement (relations · forbidden middle · reason)
- **Edge band:** a framed object keeps ≥ `--card-pad` from every edge of its stage, OR is cropped by the stage edge by ≥ `--sp-6` (`data-sitz`, `data-k-crop`). **Never 0–8 px** – it reads as a near miss. *Checker:* A8 + D2, A11.
- **Centred unless seated:** the main object is centred on both axes; a seated object sits flush to its edge. Never top-anchored with empty space below. *Checker:* A8, FP1 `leer_ueberhang`.
- **Event overlap:** the event card overlaps ONE corner by `--sp-6`, covering only the reserved strip (padding, chart area, ghost) – never a content row. *Checker:* A12 skips the wanted stack; visual review for the covered row.
- **Front window width = its content** (`--ebenen-main-w`), never a share of the stage.
- **Phone (< 300 px of stage):** the event card stacks above the main object, the ghost hides; both take the full stage width.
Good: ticket centred in its stage, "Van 3 left" overlapping its top-right corner by 24. Bad: the ticket 6 px from the stage's left edge, the event card covering the total row.

## G1 Primitives (by role → class)
| Role | Classes |
|---|---|
| stage / surface | `.k-scene` (`--panel`), `.k-figure__stage` (`--tile`, `--grid`), `.k-ebenen` (layered scene), `.k-randkarte` (edge card), `.k-tilecard`, `.k-feature__stage`, `.k-panel` |
| framed panels | `.k-console` (tab bar or mono title), `.k-appshell` (framed app panel), `.k-call` – never a device frame |
| app parts (mock scale) | `.k-mini` scope + `.k-datatable`, `.k-minilist`, `.k-filterchip`, `.k-toast`, `.k-spec`, `.k-stat` |
| text art | `.k-ascii` (+ `--lg`, `--fill`, `--block`, `--trace`, `--grid`, `--box`), generators `K.artNoise / artBars / artTrace / artGrid` |
| figures & charts | `.k-gauge`, `.k-bars`, `.k-chart`, `.k-timer`, `.k-heat`, `.k-wave` |
| places & time | `.k-map`, `.k-cal`, `.k-player` |
| documents & settings | `.k-doc`, `.k-ticket`, `.k-set`, `.k-switch`, `.k-seg`, `.k-perm`, `.k-ba` |
| people | `.k-avs`, `.k-av`, `.k-person`, photo slot `[data-foto]` |
| status & labels | `.k-badge` (+ tones), `.k-dot`, `.k-ping`, `.k-fig`, `.k-callout`, `.k-kicker` |
| lines | `.k-leader`, 1 px `--line` rules, `.k-fluss` connector (no dot or line patterns as texture) |

## G2 Recipes
**R1 Console / terminal** (source: hero console 396 × 251, CLI/API/CONSOLE tabs). `--surface-2` panel, radius 4, 40 px tab bar with 1 px rule, mono 12/14.4 lines: prompt `~>` in `--text-4` (decor), command in `--text`, output `--text-3`, success `--accent`, error `--error`, keys `--alt`. Caret 1 px line or block, 800 ms steps (`data-k-loop="caret"`). Tabs switch panels with the measured 150 ms + 8 px x hand-off; a tour autoplays every 4 s (`data-k-autoplay`). Use for: commands, logs, APIs, any "the system answers" moment – not as decoration on non-technical pages (use the native form there).

**R2 Mini UI in a stage** (source feature tiles: instance list, firewall rules, power table, disk bar). The stage is `--stage-tile` (original `--surface-2`; radius 2, aspect 17.5 / 12.5); inside, ONE small app part on `--page` with 1 px `--line` rows, 11–12 px text, mono 10 labels; exactly one row/cell in the accent set (`--accent-surface` + `--accent` text + 15 % ring) = the thing the caption names. 3–5 readable rows; more rows fade under a bottom mask.

**R3 App window showcase** (source "Fig. 2" web console). `.k-appshell` at `.k-mini` (sidebar 160, page title 20 in `--accent`, toolbar with a 24 px primary xs button, `.k-datatable` with status badges and skeleton bars). Loop = the measured demo: a dialog leaves (300 ms), a new row enters (350 ms) with the 2 s halo, a toast enters (300 ms). Opacity only. Ghost cards beside it (`--surface-2`, skeleton bars) may peek out from behind – opaque, never translucent.

**R4 Text art** (source: 9 animated `<pre>` renderers). Monospace cell grid, two tones of ONE ramp: dim `--ascii-dim` (texture, ≈ 2:1) + bright `--accent`/`--accent-3`; neutral lines `--text-4`; readable values `--text` (`.v`); errors `--error`. Character sets: box drawing `┌─┐│└┘├┤`, blocks `▁▂▃▅▆▇█▊⎕`, dots/noise `., - ~:; =`, brackets `+ | \`<!-- Scene: <what the visitor sees> → <native form> → <composition + loop> -->`. Motion in DISCRETE frames at the measured steps (`--art-step-noise` 160, `-cell` 240, `-type` 600, `-trace` 1800 ms), pausing offscreen; never CSS tweens. Draw the user's subject (a building, a probe, a route, a waveform), never the source's art. Text art counts as a motif (graphic), not as text: keep real labels outside it or in `.v` spans ≥ 12 px.

**R5 Figure with caption and leader** (source home s2, Fig. 1–3). Stage radius 4; "Fig. n" boxed number + mono title above (12 below) or inset top-left (8 from the corner on a page-coloured chip); optional 1 px vertical leader (`--line`, 64 high, 10 % ) down to a two-tone caption. Callouts: hairline + mono 10 label pinned to a point (`.k-callout`).

**R6 Charts** (source: quota chart, signal traces). Hairline axes (`--line`), mono 10 tick labels (`--text-3`), STEPPED/square-wave lines in `--accent` with an `--accent-surface` fill below; one highlighted bar/point in the accent, the rest `--surface-3`/`--line-raise`; a hover card is `--surface` + 1 px `--line-strong`. Redraw loop: wipe the svg box open (clip-path), stand, fade, restart – never dash a `non-scaling-stroke` line.

**R7 Plan views** (source: 3D explorer stage). A plan (floor, rack, seating map) is drawn as hairline boxes with labels (`.k-ebene__teile`) or as text art – never on a dot matrix or line-grid texture. The grid lives in the content, not behind it.

**R8 Photo slot** (source: hardware photography, people photos on the about page). `[data-foto]` takes the user's `<img>` (WebP, cut to the slot, width/height set); radius 4, `object-fit: cover`, no overlay, no filter. Without a photo the slot hides and the drawn alternative next to it (`data-grafik`) shows – never a placeholder picture, never stock in deliverables. **Never ship an empty slot:** a `[data-foto]` without `<img>`, a `.k-person__tile` without a face, a `.k-call__tile` without a person and a `.k-player__art` without a cover photo are placeholders – put the user's photo in (WebP, cut to the slot, width/height) or delete the slot so the drawn alternative carries the section. The checker's placeholder rule (`checker/CHECKER.md`) finds every one. Seated on an edge (`data-sitz`) → radius 0 on that edge.

**R9 Card pair with connector and pill** (source: every solution-page hero band, 6/6). Two small cards of ONE event (status card ↔ answering card), joined by a 1 px `--line-strong` connector; the confirmed state as a round `.k-pill[data-zustand]` on the line. Status tags in their semantic tone (`--info` STARTING, accent RUNNING, `--notice` waiting, `--error` limit). Phone: first card only. `.k-paar` (components/docs/repertoire.md).

**R10 Product surface** (source: 3 product page heads). One `--surface-2` panel, inset 60: live card (stepped line + label/value under a hairline) → short vertical joint → data plate (`.k-spec` with one state tag and one `.k-copy` value) on the left 5/12; the product on the right 7/12, bleeding to the panel's right and bottom edge (user photo, else our own isometric). `.k-produkt`.

**R11 Isometric drawing – our own subjects** (family from the source: hairline isometric parts with one focus). Primitives board · box · part · rack · dach (roof) · zylinder (tank) · cable, 30° projection, hairline `--line-raise` strokes, three face tones from the surface ramp; exactly ONE `fokus` part in accent; `--alt` only for a second actor, `--error` only for a real limit/failure. Caption = `.k-iso__notiz` (accent lead line + mono name). Never a chip-with-pins board, never traced, never a boxed "Fig. n" on a drawing. `.k-iso[data-k-iso]`.

**R12 Tinted card art** (source: featured cards filled per category). The card is filled with its category tone (`.k-tint`, 2 steps); inside, a SMALL drawing of the card's own topic in the same tone – a box-glyph diagram, a mini scale, a small isometric. Never a filler pattern, never noise. ≤ 2 categories per row.

**R13 Series figure** (source: article figure with legend). Stacked areas in series order: accent → accent-3 → info → alt, hairline grid, legend chips under it, a `.k-fig` caption. Only real series. `.k-stapel` + `.k-legende`.

**R14 Step rail** (logic from the source: a path beside numbered steps; motif ours). A hollow node per step on its title line, the goal node filled, a dotted rail between, a broken leader to the step. `pre.k-pfad[data-k-pfad]`.

**Semantic tones in every recipe** (INVENTAR §d): accent = running / ours · `--info` = starting · `--notice` = waiting / external · `--error` = limit / failure · `--alt` = second series / actor / category. A tone appears only where that meaning is true; one graphic uses accent + at most one other tone, except a legend of real series.

## G3 Grey ramp and tints (mock tones)
From the source's neutral ramp (hue 260): stage `--surface-2` → raised mock `--page` (darker!) or `--surface` → hover/selected-neutral `--surface-hover` → skeleton/track `--line-strong` → dividers `--line`. Tints: always `color-mix(<tone> N %, <surface>)` or the tone set's `-light`; categorical colours ONLY from `--g-1…6` (accent, alt purple, info blue, notice amber, error red, neutral). Status hues only as small marks for real states. Every mock uses ≥ 2 grey steps.

## G4 Motion for graphics
ONE entrance for every part: opacity 0 → 1, `--dur-enter-g` (350 ms), `--ease-out`, reading order, `--enter-stagger` 150 ms – no rise, no blur (the source's mock parts fade). Overlapping parts (satellites, avatar stacks) wipe open with an opaque clip-path instead of fading. Idle loop by content – see the table in §G4b. Loops pause offscreen and on hover and stop under reduced motion.

### G4b Loop by content (component · never)
| Content | Loop (`data-k-loop`) | Component | Never |
|---|---|---|---|
| a result arrives | `ereignis` (event card wipes out and back) | `.k-ebenen` + `.k-ereignis` | an opacity fade over the main object |
| a value over time | `lesen` (cross, point and tip step along the curve) | `.k-kurve` | moving the axis labels |
| value against a limit | `fuell` (bars grow, one tips to `--error`) | `.k-quote` | rotating the rows |
| two actors | `zeiger` (named pointers walk) | `.k-ebene` | more than one pointer per actor |
| a status moves through steps | `cycle` (`.is-on` walks) | ticket, list, seats | rotating a fixed-order list |
| a figure counts | `count` | `.k-stat`, `.k-gauge` | counting text that is not a figure |
| a command runs | `caret` / typing | `.k-console` | typing in a non-technical page |
| text art | `art` (discrete steps) | `.k-ascii` | CSS tweens on glyphs |
| a chart line is the whole claim | `draw` (the `.k-draw` line wipes open, stands, fades) | `.k-chart` | a redraw inside a scene that already has another loop – one loop per scene |
Rules: from 3 scenes on a page, no loop kind in more than half of them (variety = the product does several things). A spinner or halo (`ping`) only where something really loads or runs, at most once per page. Before waits, after works: the state change itself is the animation (morph, FLIP for lists), never a cut. *Why:* a loop that repeats on every graphic is decoration; a loop that shows the content's own change is information.

## G5 Rules (checked)
- Real content from the brief (names, values, states); ≥ 40 % of the stage filled; 3–5 readable rows; text never the majority of a graphic (native text forms exempt).
- Never label a graphic with meta words (`Illustration`, `Example`, `Beispiel`, `Symbolbild`, `Mockup`).
- No device frames (phone, tablet, browser chrome): show the product UI as panels. No "9:41" status bar, notch, home bar or address bar (GR1). *Why:* device frames look cheap next to calm panels.
- Never fake seals, badges or logos; logos/badges are `data-logo` slots or the row is left out.
- Colours only from roles and the tone set; a coloured area ≥ 24 px must match a brand role.
- One accent per graphic (the thing the text names).
- Both modes: graphics use roles only, so they follow `data-modus`; a deliberate contrast object keeps its own role set.
- **Caps:** ≤ ~20 readable parts, ≤ 5 rows (more under a mask); fill ≥ 40 % (V2); one scene type per frame.
- **Depth/focus/tone:** ≤ 3 layers via surface steps + overlap (no shadows in dark); one focus = the only accent element; ≤ 3 palette tones per graphic; a tone keeps its meaning page-wide (green = done, purple = the other actor).
- **Lines:** a line ends on an object or a fade (text-art lines too) – never in the void; skeleton bar widths jump (never three equal bars); progress lives in the component's padding, one progress style per page.
- **Figures:** the figure in the display/title role, **the unit and the label in text tracking** (`--font-unit`, `--ls-unit`; the mono label tracking never reaches a unit); the delta on the baseline, coloured by meaning; tabular figures. *Why:* tracked units read as a separate label and break the number.
- **Icons:** one icon style per role, one stroke (`--icon-stroke`), caps and joins follow the crisp 1/2/4 px corner language (`--icon-cap` butt/square, `--icon-join` miter) – never round bubble arrows. *Why:* round caps on a square-cornered page look borrowed.
- **Switchers:** tab and console stages take the height of the tallest panel (one grid cell, inactive panels `visibility: hidden`); one DOM copy per switcher; every panel shows its own scene. *Why:* a jumping stage moves the page under the reader.

## G6 Good / bad per recipe
| Recipe | Good | Bad |
|---|---|---|
| R1 console | 3 command lines, the answer in accent, a caret | 12 lines of fake log in one tone |
| R2 mini UI | 4 rows, one lit with the accent ring, the caption names it | a full table with 3 lit rows |
| R3 app window | dialog leaves, row enters with its halo, toast confirms | a static window with lorem rows |
| R4 text art | the user's subject (a route, a waveform) in two tones, stepped | the source's own artwork, tweened |
| R5 figure | "Fig. 2" box that never wraps, caption beside it, leader to the text | a caption that wraps the box ("FIG." / "2") |
| R6 chart | stepped line, fill under it, one reading tip | three coloured lines, a legend, no claim |
| R7 plan | hairline boxes with labels, one lit, two pointers | the plan on a dot-matrix texture |
| R8 photo | the user's WebP, cut to the slot; until then the designed slot with a shot brief | a stock picture or a blank grey box |
| R9 card pair | status card ↔ answer card, one pill with the confirmed state | three cards in a cha, a pill without a state |
| R10 product surface | live card + data plate left, the product bleeding right | a spec table floating in an empty panel |
| R11 isometric | our roofs, tanks, crates; one accent focus; lead-line caption | a chip with pins on a board, a boxed FIG. 1 |
| R12 tinted art | the card's topic drawn small in its tone | a noise field as filler |
| R14 step rail | nodes on the step titles, goal filled | the numbered staircase with arrows |
| scene | ticket + ghost + "Van 3 left" overlapping one corner, ticket steps cycling | the ticket alone, centred on a grey box, a halo pulsing |

## G7 Check before hand-off (visual review – what the checker cannot )
1. Does every graphic show a moment (C1) with ≥ 3 layers – or is it a frozen screen?
2. Is colour a data area or the one accent – or decoration?
3. Hairlines or filled boxes? (C3)
4. Does the graphic move and the text stand? Is any loop kind in more than half the scenes? Any spinner without something loading?
5. Anything 0–8 px from an edge? Anything top-anchored with empty space below? An event card over a content row?
6. Units in text tracking? Pills hugging their content? Initials ≈ 3/8 of the circle? Figure labels on one line?
7. Tab stages fixed height? Hover lift never clipped? No big empty bands (phone too)?
8. Dark mode: same depth order, no inverted bars, every pair readable?
