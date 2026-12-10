# GRAPHICS – recipes for drawn graphics

Principle: product images are **drawn** (HTML/CSS, role tokens), never a screenshot or a copy of third-party art. Style and logic yes, **signature motifs never** (patterns, illustrations, wordmark effects, icons, texts of a reference).

**Recipe pattern: SCENE = TILE + CONTEXT (muted) + ONE FOCUS + at most ONE FLOAT + ONE LIVING LOOP.**

**No device frames (checker GR1, all styles):** No device frames (phone, tablet, browser chrome): show the product UI as panels. No phone or tablet body, no notch or island, no status bar with "9:41", no home bar, no address bar or window dots. Mobile use, approval on the go, app screen = the same `.k-fenster` (with `.k-mtab`, `.k-pop`, `.k-termine`, `.k-verlauf` …) on its `.k-kachel`; the small form is a narrow panel (`.k-fenster--schmal`, A1 `.a-rahmen--telefon`). Reason: device mockups look awful and cheap. Finding without exception.

## 1 Surface
| Recipe | Class | Build | Mode |
|---|---|---|---|
| Paper tile | `.k-kachel` (+ `data-k-szene`, `data-k-leben`) | warm paper `--g-paper` → slightly darker floor `--g-floor` (last third); square as a minimum (`--kachel-format`, `--breit` 4: 3). **Default surface of every feature graphic.** | follows: dark recessed, floor deeper |
| Crop | `.k-kachel--anschnitt` + `.k-kachel__haupt` | the main window fills the tile within the padding and crops its rows at its OWN frame; floor fade above it (no graphic touches or crosses the stage edge, check rule o) | follows |
| Floor fade | `.k-kachel--boden` (included in `--anschnitt`) | layer ABOVE the content: floor opaque at the bottom, ~80 % at 100 px, clear at 160 px, softly stepped | follows |
| Stage / art surface | `.k-stage`, `.k-kunstflaeche` (band E: paper in window light, art colours constant) | head images (T2/T3), mega menu, story cards with text on them | one band treatment for everything dark |
| Band light | `.k-section--band`, `[data-k-bandlicht]` (comes automatically) | fine cotton paper in window light through old glass from the top left: long soft light folds with brighter cores, the penumbra softens with distance; light multiplies the paper colour, fibre catches raking light; light slightly warmer, shadow cooler, in the brand tone. Motion: form almost still, clouds dim and sharpen the light (40–120 s, irregular, drifting across the band); mouse = low raking lamp for the relief (spring), the window light never follows it. Colours from `--dark`, `--dark-deep`, `--accent`, `--on-dark`. One WebGL context for all bands, DPR ≤ 1.5, pause outside the viewport, still image under reduced motion, light map (soft-light on `--dark`) without WebGL. | band flipped to light in dark mode: same light, depth stays (light slightly brighter, shadow slightly dee), no cast |
| Placeholder | `.k-platzhalter--portrait` (≤ 320 px) / `--foto` (`--team`, `--landschaft`) / `--bildschirm` | space for a user photo or a film until it arrives: drawn in the paper language, one per media type | replaces empty/green image areas |

## 2 Focus
| Recipe | Class | Build |
|---|---|---|
| Context | `data-rolle="kontext"` (+ `aria-hidden`) | windows behind the focus: opacity `--g-context` (.5), not meant to be, not clickable |
| Float | `.k-schwebe` (`--unten`, `--oben`, `--klein`) | the ONE floating card: 6-layer deep shadow `--g-shadow-float`, 1.3 px light edge, radius 14 |
| Focus value | `.k-fokuswert` | the one near-black value; everything else muted ink |
| Feed | `.k-feed` > 6 × `.k-feed__karte` (`--i`) | 5 depth stations: centre 1/1, neighbours.72/.9, edges.4/.8, one hidden turning point |
| Stack | `.k-stapel` | main card in front, 1–2 cards behind it, staggered symmetrically |

## 3 Fill and type
- Ink in graphics: `--g-ink` (cells, values), `--g-ink-2` (axes, titles, legend, icons), `--g-ink-3` (decoration only). Never near-black except the focus value.
- Series: vertical tone gradient per series, top `--g-tone-top` (62 %), bottom `--g-tone-bot` (25 %) of the series colour over the window ground; stacked green · slate · mauve (`.k-c1`, `.k-c3`, `.k-c4`). Never solid tone, no outline.
- **Colour role contract:** series N = `.k-cN` = `--mock-cN` (series 1 = `--mock-brand`) = `--g-N` = accent N of the palette – in this order, never re-sorted by surface. Series colours only for series, node/tile families, selection in the mock and art tones. Status takes `--success`/`--danger`/`--info` (check mark, live dot, plus/minus, error), paper `--cream`, neutrals `--g-ink-*`/`--mock-text-*`, page text and links `--accent`. Good: check mark in the price list `--success-text`; code keyword in the window `--mock-brand`. Bad: check mark in `--g-2` (series 2 turns blue on a brand swap), keyword in the window with `--accent` (page role in the art).
- Axes 11 px (`--fs-g-achse`), legend 12 px.

## 4 Lines
- Grid dashed (`--g-dash` 6 / `--g-dash-gap` 4, ink 10 %), baseline solid, `.k-balken__skala` for the y values.
- Target/average line `.k-ziel style="--y:52%"`: 1 px dashed in the muted brand tone.
- Row lines belong to the row (checker Z1).

## 5 More parts
| Recipe | Class | Build |
|---|---|---|
| Window | `.k-fenster` (+ `__kopf`, `__inhalt`, `__reiter`) | radius 16, mock ground, inner light ring + 5 % outer ring + soft shadows |
| Table | `.k-mtab` (`--weit` in the crop, `.k-marke` initials) | label · values, hairlines, values right-aligned |
| Bars | `.k-balken` (`__b` single, `__stapel > i` stacked) | grow per series from the baseline |
| Allocation | `.k-allok` | total + change, segment bar, legend with share and amount |
| Task card | `.k-pop` | title + counter, 2–4 rows with a status chip, one action |
| Control window | `.k-fenster` + `.k-pop__eintrag` + `.k-mtab` | trust as real controls, no seals of approval (on the band) |
| Wheel of sources | `.k-rad` (T15) | ≥ 12 named sources on a circle around one statement; turns step by step, the source at the seat is named; never letter abbreviations without names |
| ~~Stroke texture~~ | removed | every dark surface carries only band E; a second band treatment is a finding (BE1) |

## 6 Motion
- Entrance per part ONCE out of the haze: opacity + blur 8 px (window, float, feed additionally 16 px lift and scale.94), 1100 ms out-expo. sets the order: axis/grid 0 → context 80 → main object 160 → rows/series +80 each (series layer by layer) → target line → float last (+240).
- After that exactly ONE living loop while the scene is visible (`data-k-leben` on the tile, `.k-leben` on the one living element). **The living loop follows the content of the scene** (nine scenes with the same status row + spinner made no sense):

 | Scene shows … | Life | living element |
 |---|---|---|
 | a value, counter, amount | `zaehler` (number counts on every 3 s, rises out of the blur; whole numbers only, `data-k-schritt`) | number `<span class="k-leben">` |
 | a list, inbox, log, chat | `zeile` (one row leaves and a new one arrives, 6 s) | row `.k-leben` |
 | a chart with a line | `linie` (line redraws, 6 s) | `<path pathLength="1" class="k-leben">` |
 | a setting, approval | `schalter` (toggle switches off and back on, 6 s) | `.k-schalter.k-leben` with `aria-checked="true"` |
 | a process, status, delivery | `fortschritt` (fill bar steps up to full, 6 s) | fill bar `.k-leben` in a track |
 | many cards of one kind | `feed` (stations, 18 s) | `.k-feed` |
 | two data states | `wechsel` (word pair `.k-wechsel` + `--h2`/`--a2`/`--y2`, every 6 s with a blur crossfade) | – |
 | something really loads | `schimmer` (status text with a light streak + half turn) – **at most 1× per page** | `.k-schimmer` |

 From 3 scenes on, no kind in more than half; spinner only where something loads. Icon and text of a row optically centred (same box, no foreign icon rule of the pattern above it). Checker: M11.
- Loops sit on their own elements (text span, icon, feed card), never on the element with the entrance (M10). Reduced motion: end state, no loop.
- Hover moves nothing, only colour/fill.

Switches: band colours `--art-*` (stage) and `--dark*` (band); pa, floor, shadow depth, tone steps in the brand file (`--g-paper`, `--g-floor`, `--g-depth`, `--g-tone-*`).

## People and media
- **No placeholder in a delivered page**: every photo, portrait, poster and video slot gets a real photo (the user's or a demo photo from `images/`, WebP, cut to the slot, width/height, a scrim from tokens wherever text or buttons sit on it); if there is none, the slot goes and the art surface carries the section. The `.k-platzhalter` family (portrait 4:5, `--foto` 16:9, `--team` 16:7) is a drafting aid only; the checker reports it (placeholder rule, `checker/CHECKER.md`). In a draft the old rule still holds: a silhouette, never initials.
- No stick figures, no clip-art people: they look cheap. **Initials in a circle only in app mocks** (chat bubble, member stack, assignee chip: `.k-nachricht__ava`), because real app interfaces look like that. **People outside mocks** (team, voices, quotes: `.k-person__ava`) = the user's photo in a circle or the flat silhouette on the tone surface, the same placeholder family as the portrait slot (`.k-platzhalter--portrait`); never initials in a surface. Avatars are cropped to a circle.
- Video/exercise/recording = `.k-player`: calm surface (`--mock-well`) with ONE play button, time chip and progress; the content stands in the window title, not as a drawing in the image.
- Native forms for other topics: calendar rows `.k-termine`, chat/transcript `.k-verlauf`, settings `.k-einstellung` + `.k-schalter`, scene on the tile (context + focus + float, below). Table only when the content IS a table.
- List rows are ONE object (row with dot, text, number appears together); lines belong to the row (checker Z1).

## 7 Space in the tile (rule depth P1)
Each rule: relation to tokens · forbidden middle · reason · good/bad · checker.

| Rule | Take when | Reason | Good / bad | Checker |
|---|---|---|---|---|
| **Scene centred on both axes**, outer spacing ≥ `--kachel-x` / `--kachel-y` (11 % / 13 %, min 24 / 32). The tile is a square as a MINIMUM (`grid-auto-rows: minmax(min-content, auto)`): a tall scene makes it grow. | always (default of `.k-kachel`) | pinned to the top with an empty band below it looked unfinished | good: window centred, air all around · bad: window at the top, 200 px empty below; window sticks out over the edge | A3, D2, A7 |
| **Stage edge (replaces the crop over the edge):** no part of a graphic (window, card, port, dot, badge, visible shadow) touches or crosses the edge of its stage; spacing ≥ 16 px (phone 12 px). Cropping only inside a window's or feed's own frame. | window, feed, float card, shadow | a graphic that sticks to the edge or runs over it looks unfinished | good: table ends in the window under the floor fade · bad: window 160 % wide, cut off on the right by the tile | o |
| **Fill**: scene ≥ 35–40 % of the tile; too small → stage rule (`--kachel-fenster` 360) or ONE support layer (float). Never shrink type or spacing to make it fit – rather leave a part out. Upper limits: ≤ ~20 readable parts, ≤ 5 rows (more only under the floor fade). | every scene | empty tile = placeholder impression; full = noise | good: 4 rows + 1 float · bad: 9 rows at 11 px | V2, FP1 (hint) |
| **Float card** lies only over padding, empty chart area, ghost rows or muted context – **never over a content row**; its sentence is never cut short with "…"; it wraps its content (`fit-content`) and stays within the tile padding. | hint, result, status for the main window | covered rows read as an error | good: card over the empty lower window edge · bad: card over order numbers | SW1 |

## 8 Depth and focus
- **≤ 3 layers**: context (muted, `data-rolle="kontext"`, `aria-hidden`) · main (window) · float. Reason: a fourth layer makes the focus unclear. Checker: visual check.
- **One focus**: the only element in full ink and accent; everything else `--g-ink-2`/muted. Tones: ≤ 3 palette tones per scene, **tone follows meaning across the page** (the same green = "done" in every scene). Good: one green "Done" chip; bad: three accent colours without meaning.
- **Contrast**: reading text in the focus ≥ 4.5: 1 in both modes (K1 hard); muted context is form, not content – it carries `aria-hidden` and nothing that must be.
- **Scene = image (website basics)**: every tile/stage with a product window carries `role="img"` and an `aria-label` ("Product view: …", one line on what it shows); drawn buttons/links inside it `tabindex="-1"`. Reason: otherwise a screen reader reads the mock rows as loose text and the Tab key lands on switches that do nothing. No `aria-hidden` on the whole scene: that also hides it from the checker (K1/text rules). Exception: real content (code to copy, real tabs) keeps its roles.

- **Depth through opacity**: layers behind the focus are slightly transparent, stepped by importance – focus 1, support layer `--g-support`.9 (the window under the float card, the first sheet in the stack, feed neighbour), far background `--g-context`.62 (context, second sheet). The opacity sits on the WHOLE layer, never only on its text; K1 checks the mixed colour (text and surface on the ground below). Reason:.88 pushed the muted label to 4.4: 1 – a layer that is read stays at ≥.9. Checker: TI1 (overlapping layers never all equal; focus = 1).
- **One border logic per scene**: every card, chip and box with a surface fill carries the scene border `--g-rand` (the outer ring of the window) – the float card, row boxes, time badge, tab pills, icon tiles. Not surfaces: tinted status chips, data marks, tracks, switches, buttons. Reason: the small chips in front without a border looked unfinished against framed cards. Checker: SR1.

## 9 Lines and ghosts
- A line never ends in nothing: it meets an edge, an axis or runs under the floor fade. Reason: loose ends look unfinished.
- Skeleton widths jump (60 / 85 / 40 %), never equal in length: equal bars read as a loading state.
- Ghosts only via a mask or the floor fade (`--g-fade-len`), **never via text opacity**: semi-transparent text reads as disabled and fails K1.

## 10 Motion – relations behind the living-loop table
- Lists with a fixed order never rotate; the focus moves (the row lifts), the order stays.
- The before scene waits, the after scene works: in a comparison only the new solution is alive.
- Spinner only before a sentence that then ends as a check mark – at most 1× per page (M11).
- One pointer per scene, none on the phone.
- The first scene of a standing stage is there when the stage comes into view (entrance starts 35 % before the viewport; checker: visual check).
- Every heading h1–h4 gets the word entrance automatically (off with `data-k-woerter="aus"`); text after it follows with `data-k-folge` (M12).
