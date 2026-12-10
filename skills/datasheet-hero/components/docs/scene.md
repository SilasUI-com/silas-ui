# scene – scene composition

**Middle path: native CONTENT, source COMPOSITION.** Flat lone objects lose the style; list cards for everything lose the content. Every major graphic is one scene:

**stage** (framed `--stage` field or filled `--stage-tile` panel – the colour role "stage"; original = page tone / `--surface-2`; optional `.k-dots`, optional `Fig. n` caption top-left) → **ONE main native object** (docs/native.md) → **1–2 satellites from the same story** (small mono-labelled card, status badge, terminal/log strip, toast) → **one entrance + one idle loop**.

Files:, demo (3 finished scenes + a compact cell). Measured parts: tile/panel surfaces, dot matrix, `.k-fig` box, card padding 20 (= the overlap), entrance timing. The scene grid itself is **derived**.

## Anatomy
```html
<!-- Scene: <what the visitor must SEE> → <native form> → <composition + loop> -->
<div class="k-scene k-dots" data-grafik data-k-play> 
 <span class="k-fig k-fig--inset" data-k-part><span class="k-fig__no">Fig. 1</span>Booking · week 11</span>
 <div class="k-scene__set"> 
 <div class="k-scene__main" data-k-part> …one native object… </div>
 <div class="k-scene__sats" data-lage="unten" data-k-part data-k-wipe> …1–2 satellites… </div>
 </div>
</div>
```
| Class / attribute | What |
|---|---|
| `.k-scene` | stage = size container `kscene`; ground `--stage` + 1 px `--line` frame by default (`data-buehne="foto"`: `--surface-3`), pad `--kn-stage-pad`, min height `--kn-stage-min` |
| `.k-scene--panel` | `--stage-tile` stage (= `data-buehne="kachel"`); objects switch to `--page` ground with a `--line-strong` edge (`--kn-obj*`) |
| `.k-dots` | 1 px dot matrix |
| `.k-fig.k-fig--inset` | Fig. caption in the top-left inset; the stage adds top room for it |
| `.k-scene__set` | grid: main = columns 1–2, satellites = columns 2–3; column 2 = `--kn-overlap` |
| `.k-scene__main` | the ONE native object; while side by side it gets `padding-inline-end: --kn-overlap` = the strip the satellite may cover |
| `.k-scene__sats` | satellite column; `data-lage="oben|unten"` (default centred); `.k-badge` children keep their size |
| `.k-satcard` | satellite card: `__label` (mono 10 + optional badge), `__value` (20, tabular), `__sub` (11), `__rows` > `__row` (`b` value, `time`, `.is-on`) |
| `data-sitz="unten"` / `"oben"` | the main object sits flush on that stage edge: radius 0 and no frame there; stacked satellites move above it (`unten`) |

## Rules
1. **Overlap = padding strip only.** `--kn-overlap` = card side padding (20). The main object reserves that strip; the satellite never covers content. Below **740 px** stage content width (= `--kn-main-w` 520 + `--kn-sat-w` 240 − overlap 20) the pair **stacks**: satellites in a row under the main object (above it when seated `unten`), no overlap. Container-query conditions cannot read custom properties – if you change the three tokens, change the 740 in too.
2. **Overlapping parts never fade.** Satellites enter with an opaque clip-path wipe on the entrance timing (`data-k-wipe`, `.k-scene__sats.k-part`); avatar stacks the same. The stage's other parts fade (opacity only, 350 ms ease-out, 150 ms apart, reading order).
3. **One main object, one story.** Satellites carry the next fact of the same story (the confirmed slot, the chapter list, the bike's status). Never a second unrelated object.
4. **Fill ≥ 40 % of the stage**, real content (names, values, states). Text never the majority except native text forms (chat, terminal, document).
5. **One colour derivation:** tones only via `[data-ton]` → `--g-*`; one accent per scene (the thing the section text names).
6. **Seats:** a scene in a step band seats its object `data-sitz="unten"`; a trust/feature card visual stays inset all round (default).
7. **Phone:** keep the main object and its accent; satellites stack below; days/columns marked `data-opt` drop inside objects.
8. **Loop:** each scene has one idle loop on the main object or a satellite (table below); paused offscreen/on hover, still under reduced motion.

## Decision table: content shape → native form → kit objects → loop
| Content shape | Native form | Kit objects (main + satellites) | Loop type |
|---|---|---|---|
| list (bookings, orders, inbox, chapters) | the real list in its app | `.k-cal` week / `.k-ticket` / `.k-satcard__rows` / `.k-thread` + badge | **row cycle** (`data-k-loop="cycle"`) |
| flow (route, delivery, hand-off, steps) | the path it takes | `.k-map` route, `.k-ticket__steps`, `.k-ba` + console strip | **travelling dot** (`route`) or step cycle |
| figure (goal, score, count, percentage) | the gauge/number people check | `.k-gauge`, `.k-bars` highlight, `.k-satcard__value` | **counter step** (`count`) / bars regrow (`draw`) |
| document (notes, contract, plan, transcript) | the page with one decision | `.k-doc` + `.is-decision`, `.k-msg__typing` | **caret / typing** (`type`, `caret`) |
| status (booked, live, sent, connected) | the badge/switch that flips | `.k-badge`, `.k-switch.is-on`, `.k-seg__opt.is-on`, `.k-cal__slot.is-on` | **ping** (`.k-ping` + `data-k-loop="ping"`) |
| chart (trend over time) | the line or bars of the metric | `.k-chart` step line, `.k-bars`, `.k-heat` | **line redraw** (`draw`: wipe → stand → fade → restart) |
| text art (field, level, cycle, occupancy) | a texture of the subject | `pre.k-ascii[data-k-art]` noise / bars / trace / grid, `.k-wave` | **art step** (`art`, 160 / 240 / 1800 ms) |
| time (workout, countdown, session) | the running clock | `.k-timer` dial | **tick** (one real second) |
| people (call, team, class) | the call or the group | `.k-call` speaking ring + caption, `.k-avs` | speaker **cycle** (caption swaps) |
| settings / access | the panel the admin sees | `.k-set`, `.k-perm` | **ping** on the changed row |

## Finished examples 
| Scene | Stage | Main | Satellites | Loop |
|---|---|---|---|---|
| Physiotherapy booking | tile + dots, Fig. 1 | week calendar, the patient's slot in the accent | "Next session" card + Confirmed badge | ping on the slot and badge |
| Podcast studio | panel, seated `unten`, Fig. 2 | live waveform (text-art bars, played 62 % in accent) + chapter ticks | chapter list card | art step 160 ms + chapter row cycle |
| City bike service | tile + dots, Fig. 3 | route map: roads, one accent route, pins, destination tag | battery badge + status terminal strip | travelling dot + caret |
| Compact check | tile in a ≈ 300 px cell | same calendar, 3 days | card stacked below | ping |

## Self-test before shipping a scene
Every part has a content reason · the scene changes when the content changes · no source text, names, products or art · the satellite covers only the padding strip · it stacks below 740 px · it reads in dark and in `[data-modus="hell"]` · one entrance + one loop.
