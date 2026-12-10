# Graphics – graphic craft recipes of the Atelier style
## 0. Principles (with reasons)
1. **Art is a stage, never the message.** The tactile backdrop (art slot) only carries a product mock; the information sits in the mock. A slot without a mock is wrong; a mock may stand without art.
2. **Real graphics only.** Names, ids, amounts, states, dates from the brief – never grey bars, empty boxes or one chip in a big stage. Skeleton bars appear only in background layers (scene fragments).
3. **Mock text fits, it is not counted:** one line in its slot at role size; chips one or two words. Never abbreviate or translate to meet a character budget; a short row in a wide card means a narrower card, not invented values.
4. **Mock data vs. claims:** plausible sample data inside mocks is expected; claims about the product (figures in heads, proof, prices) need real numbers from the brief.
5. **Never label mocks.** Banned words on or next to a graphic: "Illustration", "Illustrative example", "Example", "Symbolic image", "Mock-up" and their German forms (all in on → grafik.verbotene_woerter`; checker V2b).
6. **Meaning colours only for state:** olive = resolved, orange-brown = exception, amber = pending/milestone, blue = system line, green = live/person. Never decorative.
7. **Every graphic moves: entrance + idle loop, always**: `data-k-play` on the graphic, `data-reveal` on its parts, and one idle loop per scene by scene type (§G.5). Loops pause offscreen and on hover; reduced motion stops them. The owner rule stands over the source, where only some mocks loop.
8. **Depict the native form, not the source's format**. In the source, list cards ARE the product's native UI (finance work is lists of invoices). What to copy is the PRINCIPLE – show your product's own UI, or the subject's real form, at work, drawn in this style – not the list format. Decision step for every graphic: (1) What must the visitor SEE – the product or the real thing? (2) What is its native form (a call window, a workout player, a calendar, a map, a document, a chat, a settings panel …)? (3) Draw it with the kit (`components/docs/native.md`, `format.md`) in the style. Text rows only when the native form IS a list. Why: a list card says the same thing in every section and hides what the product is; the native form is recognised in a second.
9. **A graphic shows, it does not tell.** Guardrail: text is a minority of a graphic (labels, one figure, short rows) – a graphic that is mostly sentences becomes copy in a box; escape `data-ausnahme="<reason>"` only when the native form is text (a document, a chat). Why: owner – "zu viel Text" in every mock card of both tests.

10. **Native content, source composition – one scene rule for EVERY native object**. Every major graphic (hero, step bands, tab stages, feature cards) = (a) an art slot with the organic gradient + warm accent (`k-art[data-art="verlauf"]`, §R8) → (b) ONE main native object of THIS product → (c) 1–2 satellites from the same story (`k-nscene`, or `k-sat`), overlapping only the main object's padding corner, never its content → (d) the one entrance + an idle loop. The objects are drawn in the system's surfaces (format card, call, panel, terminal surfaces, radii, hairlines, type) – never as a generic device mock-up with its own colours or bezels. *Why:* content makes the graphic true, the composition makes it look like this style; either alone fails (list cards = source content, flat objects = no style). Examples: #szene`.
11. **One colour derivation for every component and graphic.** All colours come from the brand roles: neutrals (ink alpha steps, surfaces), the accent, the art tones, pa. Categorical colours (people, tiles, series, rings, avatars) = `--tone-1…5` (tokens.css: pa, art tones, accent-into-pa, warm grey), in order; tints are always `color-mix(<tone> N %, <surface>)`. Status and terminal hues (`--g-3` green, `--g-7` amber, `--g-8` blue, status chips) only as SMALL marks for real states. Checker C3: a coloured area ≥ 24 × 24 inside a graphic or component whose hue is no brand-role hue → finding (escape `data-fremdfarbe="<reason>"` only when the brief demands foreign colours). *Why:* initials tiles and device parts in green/blue/amber had nothing to do with the page – one rule, enforced, works for any brand.
12. **Card seats are part of the card type**. Step card (`k-card--step`): the visual is a band at the card's bottom; its object sits on the band's bottom edge, band width minus `--art-inset`, flush bottom edge → radius 0 there (any native object, set by; `data-sitz="mitte"` floats it centred). Dark trust card (`k-card--dark`): the visual sits at the TOP, inset by the card padding on all sides, fully rounded, full inner width; the text block below. Plan / person / quote cards have no visual seat. *Why:* the seat decides which edges are flush; written into the component, no builder can get it wrong and any visual seats correctly.
13. **User assets are slots, never drawn substitutes.** Logos (`.k-logo[data-logo]`), certification badges (`.k-certs >.k-cert > img.k-cert__img`), photos (`data-foto`) take the USER'S files, made monochrome / height-normalised by tokens. Never draw a stand-in (text circles "SOC 2", invented wordmarks, stock faces). An empty slot hides itself; no files → the row is left out. *Why:* the source shows real badge images there; a drawn badge is a fake claim.

## 1. Mock scale (`.k-mini`, measured from the use-case hero card and the home case card)
| Part | Value | Token |
|---|---|---|
| card | white, r6, pad 14 / 16 / 16, shadow 0 1 2 ink 5 % | `--r-md`, `--mock-card-pad-t/-x/-b`, `--shadow-xs` |
| card width | 340 (hero), 280 (case) | `--mock-w`, `--mock-w-sm` |
| head | title 13/500 + meta 12 at ink 60 %, divider ink 13 %, 12 below | `--app-fs-title`, `--head-line`, `--mock-head-pb` |
| row | min-height 34, text 12/16, gap 10, divider ink 6 % | `--app-row-h`, `--app-cell-x`, `--row-line` |
| id column | mono 11, 66 wide, ink 70 % | `--app-ref-w` |
| status chip | 11/16, pad 2/8, pill, colour at 10 % | `.k-status`, `--mock-tint` |
| tag | mono 10/14, +0.08 em, uppercase, ink 70 % | `.k-tag` |
| amounts | tabular figures | `.k-mrow__amt` |
Rows are minimum heights: multi-line rows grow with `--row-pad-y` (8 in `.k-mini`).

## 2. Grey ramp and guides (share of ink, read from the mock CSS)
`--mock-gray-1` 5 % (neutral chip fill) · `--mock-gray-2` 6 % (row dividers) · `--mock-gray-3` 8 % (timeline spine, guides) · `--mock-gray-4` 13 % (head divider, skeleton bar) · `--mock-gray-5` 20 % (strong skeleton, connector lines). Guides: `--guide-line` 1 px (`--guide-w`) at gray-3 – never an opaque hairline colour. Every mock uses at least two grey steps.

## G. Scene grammar – how a NEW graphic is built
A graphic is a small, concrete scene: ONE product object doing one job with the user's content, in a frame, with one accent, and in motion. Build every new graphic from these five parts; the recipes R1–R10 are the parts' vocabulary.

### G.1 Frame – where the object stands
| Frame | When | Tokens / classes |
|---|---|---|
| art stage (hero half, step band) | the object is the hero of a section or the result of a step | `k-art` (user image first, see R8), stage padding `--g-stage-pad-t/-x/-b`, art inset `--art-inset`, light objects on dimmed art (`--art-dim`), dark objects on full-strength art |
| card surface | the graphic belongs to a card or panel on the page | `k-stage` on `--surface`, inset `--inset-min` |
| dark band | the scene is a stage moment (trust proof, scroll scene) | `.k-on-dark`, objects in `--dark-raised` / `--dark-terminal`, text `--on-dark-warm` |
The frame never carries information; empty frames are wrong (an art slot always holds an object).

### G.2 Object – one product object per scene
Mock card (`k-mockcard`, r6, white), terminal (`k-terminal`, r8, dark), lanes (`k-lanes`), case card with timeline (`k-mockcard` + `k-feed`), board of fragments (`k-frag`), stat strip (`k-stattiles--card`), dark work panel (`k-darkpanel`). Objects are built from real components inside `.k-mini` (rows 34, text 12, chips 11, mono tags 10). A second object is allowed only as a satellite that adds one fact (person chip on a panel, stat strip overlapping a case card, a tag line above a card) – never two equal objects competing.

### G.3 Rows – content-driven
- Row height = max(`--g-row-h`, content + 2 × `--row-pad-min`); objects in a row ≤ row − 2 × `--row-pad-min`, else the row grows. Parts of a row sit `--g-row-gap` apart, icons `--icon-gap` from their label; lines inside a mock `--g-stack`, blocks `--g-stack-lg`; content below a divider ≥ `--divider-gap`.
- Show a cut, not the dataset: rows per list stay inside the fingerprint's rows-per-list band; more rows only under a fade mask, never squeezed. Text lengths per slot: same file (language factor applies).
- Every row is real: id, amount, state, date, name from the brief. A short row in a wide card means a narrower card, never invented values.

### G.4 Accent – one per scene
One orange item per scene: the case being worked, the waiting step, the due chip (`--accent`, on dark `--accent-on-dark`). Status colours (`--success*`, `--danger*`, `--g-7` amber, `--g-8` blue) only for states the content actually has. Everything else is ink alphas and the grey ramp (≥ 2 grey steps per mock). Why: colour is meaning; a second accent makes the eye choose.

### G.5 Motion – entrance + idle loop, always
- **Entrance – ONE motion for every part:** ONE entrance for every element inside a graphic: opacity 0 → 1 + y `--enter-y` 10 px → 0 + blur `--enter-blur` 4 px → 0, `--dur-enter-g` 600 ms, `--ease-out`, one after another in reading order (top → bottom, left → right) at `--enter-delay` 60 ms + i × `--enter-stagger` 100 ms (index set by components.js when the graphic plays; a tab switch replays it for the new panel's parts). Mark every part with `data-reveal` (old values `objekt` / `satellit` / `rise` are aliases of the same motion). Source: the tab stage rises 10 px / 450 ms / 60 ms apart, the hero comes out of a 4 px blur in 600 ms – both on the same curve; merged into one. Why: mixed entrances (one part fades, the next blurs, the next pops) look broken; one motion reads as one system. The scene starts when 35 % of it is in view and above the bottom 15 % (`--play-at`; owner: "not too early, not too fast"). Trigger `data-k-play` on the graphic. Terminal rows, card rows, chips, stat strips and the main object all use it – no second entrance style inside a graphic.
- **Idle loop by scene type** (one per scene, on a `[data-k-loop]` element so it runs only while visible and not hovered):
| Scene type | Idle loop |
|---|---|
| a person or agent is working (panel, chat, case) | typing dots `k-dots` (`--dots-cycle`) |
| a live system / hub | status dot or hub pulse (`k-flow__pulse`) |
| a list being processed (record card, feed) | the open state breathes: `data-k-breathe="pulse"` on the accent/warning chip or the accent feed dot (opacity 1 → 0.55, 3 × `--dots-cycle`) |
| a terminal / command | caret on the last line: `data-k-breathe="caret"` on the last `.k-terminal__line` (1.5 × `--dots-cycle`, steps) |
| anything else (a single object on an art stage) | the main object floats 3 px: `data-k-breathe="float"` (6 × `--dots-cycle`, alternate, `--ease-scrub`; uses `translate`, never the reveal's `transform`) – the source's scene cards float idly |
| names / proof | marquee (`k-marquee`, trust row only) |
- **Default:** `components.js` (`K.idle`) gives every outermost `[data-grafik]` without a loop of its own the loop of its type (terminal → caret, state → pulse, else float) and starts loop parts (`k-dots`, `k-flow__pulse`, `k-bone`) by setting `data-k-loop` on the scene. A builder's own loop always wins; checker M7 counts `[data-k-loop]` and `[data-k-breathe]` as loop helpers.
- Loops pause off-screen and on hover, stand still under reduced motion (`--motion-on: 0`). Never bounce, never sp; the only whole-object motion is the 3 px float – the source's motion is quiet.

**Two motion craft rules:** (1) **Overlapping parts never animate opacity below 1** – a half-transparent front layer shows the one behind (avatar stack: "MR / JB / SK" bled through). Avatar stacks, satellites over a main object, stacked chips/cards and any `[data-ueberlapp]` group enter with an opaque wipe from below on the same timing; idle loops on them use scale/ring/brightness, never opacity. (2) **A drawn line is one continuous stroke** – the kit wipes the svg holding a `[data-k-draw]` path open left → right (the area follows); a dash draw only with a normalised length (`pathLength="1"`, dasharray 1, offset 1 → 0) and never on a `non-scaling-stroke` (dashes then live in screen space and show gaps); no keyframe holds mid-draw. Checker hint M9 flags both.

### G.5b Layout inside the frame – centre and satellites
- The main object sits **centred** in its stage (hero cluster `k-vig-cluster__group`, tab stage `k-vig-case__group`, `k-art__mock[data-anker="mitte"]`). Side facts are **satellites**, offset around it with `.k-sat[data-pos="ol|or|ul|ur"]` (above left, right upper third, below left, below right) or the stat strip bottom right – never inside the object, never two on one side. Phone: satellites stay inside the slot, the right-hand one drops.
- Size and air: objects keep their measured width (hero panel 314, case card 280, record card 340) – never shrink them to fit a busy stage; drop a satellite instead. Inside terminals rows sit `--terminal-gap` 8 apart with `--terminal-pad` 20 (trust cards 6 / 14), mock rows ≥ `--g-row-h`.
- Satellite chips: `k-satchip` (dark: chip tone + hairline, mono 10 uppercase) or `k-satchip--light` (raised, `--shadow-xs`, 12/16, optional `k-satchip__label`), the person chip `k-namechip`.

### G.5c Lines – ONE border rule
Measured on the rendered pixel (home, 2 places each): white mock cards have NO outline – `0 1 2` ink 5 % shadow only; dark terminals on art carry a 1 px white 8 % hairline (top and sides); dividers inside white mocks are ink 6 % (#F4F3F0, 9 of 11 lines), the card head divider ink 13 %; page dividers black 10 % (tabs, figures – dashed in the figures band).
**Rule:** an outer edge is drawn only where the surface would otherwise vanish into its ground – a dark object on bright art gets `--dline` (white 8 %), a light object on light art never gets a stroke, it lifts with `--shadow-xs`. Inside an object, lines divide content only: rows and tile grids `--row-line` (ink 6 %), the one head divider `--head-line` (ink 13 %). On the page: `--line` (black 10 %). Why: a grey outline on a light card is a second contour that competes with the content and reads as a wireframe; one hairline weight per surface keeps every mock in the same family.

### G.6 Content type → scene
| Content | Scene (frame · object · loop) | Recipe |
|---|---|---|
| a process step and its result – **technical audience** (developers, ops, finance systems) | art band in a step card · terminal flush bottom with 3–5 log lines · caret / next line | R1 + R8-B (V4) |
| a process step and its result – **everyone else (default)** | art band in a step card · the step's native object flush bottom: the screen it happens on as a panel (app panel, call window, settings card, calendar, ring, chat – never a device frame) – G.9 / native.md | G.9 |
| a matching / reconciliation / review job | art stage (dimmed) · record card with rows + summary footer · list cycle | R2 (V2) |
| one case or ticket followed to its result | collage panel · case card with a 3-item timeline + stat strip · typing dots | R3 + R4 (V3) |
| a person and an agent on one item | full-strength art · dark work panel + person chip · typing dots | R5 (V1) |
| systems / integrations | surface or none · lanes, or a flow with hub · hub pulse | R6 (V6, T10, T11) |
| many loose inputs → one organised result | deep dark band · scroll scene of fragments → board (T9; still board under reduced motion) | R7 (V7) |
| figures of an outcome | white strip · `k-stattiles--card` (inside a case scene) or `k-stats` on the page | R4 |
| governance / security proof – **default** | trust card · a depicted control UI: permission / role panel with toggles (`k-perm`), region picker (`k-region`), audit feed (`k-feed` in a card), settings card (`k-settings`) · one switch or row pulses | native.md §Security |
| governance / security proof – technical audience only | dark trust card · terminal of rules in `k-card__proof` · caret | R1 (V5) |
| trust points as text | `k-checklist` as TEXT under a head – never as a card's visual (checklists as card visuals look cheap) | |
| certifications the user holds | badge slot `.k-certs` with the user's badge images (never drawn seals); only formal certifications – a person's qualifications are `k-cred` chips | R10 |
| people / team | person card `k-pcard` (photo slot or drawn portrait tile, equal credential chips) – | R9 |
| a conversation (coach, support, assistant) | chat thread `k-chat` on an art slot; typing dots | |
| pricing | plan cards `k-plan` in `k-plans` (balanced grid) – page component, not a graphic | |

### G.6b Other domains – scene options in the same language
The objects above read as software (terminal, ledger). For other subjects keep the grammar and the STYLE, change the FORMAT to the subject's native form (§0.8, G.9): the table below is the fallback when no native form is obvious – first ask what the visitor must see (a workout player, a call window, a calendar, a map) and draw that with `format.md` / `native.md`. One main object + satellites, real content from the brief, one accent.
**Choice – terminal or not (explicit):** terminal ONLY for a technical audience (developers, IT, ops, finance/accounting systems people who read logs). Everyone else: the matching native object (cards, timelines, check lists, call window, phone screen, ring, calendar). **Labels:** mono uppercase labels (lane labels, satellite chips) are the technical voice – for non-technical content put `data-label="text"` on the graphic or section (text face, sentence case, caption size; base.md); ids and times stay mono.
| Domain | Main object (centred) | Rows / content | Satellites | Idle loop |
|---|---|---|---|---|
| services (agency, trades, consulting) | job card `k-mockcard` with a 3-step `k-feed` (requested → on site → done) | job id (mono), client, slot, state chip | person chip (assigned), light satchip "Quote · €1,480", dark satchip "4 jobs today" | accent feed dot breathes |
| education (school, course, academy) | lesson / module card `k-mockcard` with progress rows | module, duration (mono), state "done / due", one `k-days` week track | learner chip, satchip "Quiz 8/10", stat strip (completion %, streak) | typing dots on "feedback being written" |
| health (practice, care, therapy) | appointment card with a day timeline `k-feed` (times in mono) | time, patient initials only, type, state | satchip "Reminder sent", person chip (practitioner), dark satchip "Room 2" | pulse on the next appointment |
| commerce (shop, retail, D2C) | order card `k-mockcard` (rows = items, sum footer) | SKU (mono), item, qty, amount, ship state | satchip "Paid · €86.40", dark satchip "Ships today", stat strip (orders, returns) | float on the order card |
| people (HR, recruiting, community) | profile / pipeline card with a `k-lanes` stage list | name, role, stage chip, date | person chips (2 max), satchip "Interview Thu 10:00", stat strip (open roles) | pulse on the stage that waits |
| any → when no product exists | a decision or checklist card (`k-checklist` rows with `k-mark`) | the user's own steps | one satchip with the outcome | pulse on the open item |
Never use a terminal for a non-technical audience; mono stays for ids and times (labels in the text voice via `data-label="text"`).

### G.7 Vignettes are examples, not templates
V1–V7 show the grammar at work on sample content. A new subject gets a NEW scene from G.1–G.6 with the user's content – choose the object by the job, the rows by the data, the loop by the scene type. Never copy a vignette and swap the words: a vignette with someone else's data shape lies about the product (and checker KD1 flags structural copies).

### G.8 Craft bands
Empty space, fill, parts per scene, rows per list, row air, accent hues, type sizes and text lengths per mock slot are measured as bands on the source (checker FP1): outside min–max is a finding, outside p10–p90 a hint. Graphic share per section is a hint only – a graphic is as big as its content needs.

### G.9 Formats – the style stays, the format follows the content


**(a) Principle.** STYLE = surfaces, radii, type roles, colours, gradient art, light, shadows, the ONE entrance and the idle loops – fixed for every graphic. FORMAT = what the graphic draws (rows, a ring, bars, a calendar, a dial, a map line, a device, a player, a split, a tile, faces) – chosen by what the content IS. Rows-in-a-card is ONE format among many. Why: the style makes a page recognisable; the format makes the content readable. A workout drawn as ledger rows looks styled but says "database", so the reader has to translate it back; a timer says "workout" before a word is.

**(b) Content → format** (pick the row whose content matches; fill it with the brief's real values):
| Content | Format | Class |
|---|---|---|
| workout, session, interval | timer dial with set counter | `k-timer` |
| progress, goal, completion | progress ring, or bar chart with the goal line | `k-ring` / `k-bars` |
| schedule, habit, attendance | week calendar / streak heatmap | `k-heat` |
| trend, result, KPI | bar chart with one highlight, or metric tile with sparkline | `k-bars` / `k-metric` |
| route, outdoor, delivery | route line on a soft map | `k-route__map` |
| app feature | the REAL component of that feature in an app panel – no phone, tablet or browser frame (checker GR1) | `k-pane` + `k-fcard` |
| course, lesson, video | media player with chapter marks | `k-player__*` |
| transformation, fix, improvement | before → after split | `k-ba` |
| conversation, coaching, support | chat thread | `k-chat` |
| community, team, class | avatar stack | `k-avstack` |
| records, matching, ledger | mock card rows | `k-mockcard` + `k-mrow` |
| steps a person ticks off | checklist | `k-checklist` |
| technical process | terminal – technical audiences only | `k-terminal` |
Why: each format already carries the meaning of its content type (a ring = "how far to the goal", a calendar = "which days"), so the graphic explains itself; the table stops builders from defaulting to the one format the library showed first.

**No device frames (phone, tablet, browser chrome): show the product UI as panels.** No status bar (9:41), notch or island, home bar, bezel, address bar or window dots around a product graphic – draw the screen's real parts in `.k-pane` (docs/native.md §1) or as cards on the stage. Why: device mock-ups read as cheap stock art and hide the product; the checker reports them (GR1, a finding with no escape).

**(c) Guardrail – format variety.** On a page with ≥ 3 graphics, no single format may be used by more than half of them (count by the format's root class: `k-mockcard`, `k-terminal`, `k-ring`, `k-bars`, `k-heat`, `k-timer`, `k-route__map`, `k-pane` (counted by what it holds), `k-player__screen`, `k-ba`, `k-metric`, `k-avstack`, `k-chat`, `k-feed`, `k-checklist`) → finding. Escape: `data-ausnahme="<reason>"` on the page or section (e.g. a pure accounting page where every section really is a list of records). Why: content variety – one format everywhere makes every section look the same and hides what each section's content is; the reader stops looking at graphics that all look alike.

**(d) Mono only for ids and times.** Mono (`--font-mono`) is for ids, codes, clock times and durations (chapter time, "00:48" may use the head face with tabular figures). Labels, names, measures (5.2 km, 62 bpm, 42 m) and figures use the text or head face with `font-variant-numeric: tabular-nums`. Why: mono reads as "machine data"; on labels it turns any content into a log and was the main reason the fitness page looked technical.

**(e) Same rules as every graphic.** One object centred on its stage, one accent (the highlighted bar, ring 1, today, the current chapter, the route line), ≥ 2 grey steps (`--kf-track` 8 %, `--kf-quiet` 20 % of the text colour), one entrance (`data-k-play` + `data-reveal` on each part), one idle loop (`data-k-loop` + `data-k-breathe="pulse"`, or the format's own: route runner, timer count, poster drift, handle nudge). An element flush with a container edge gets radius 0 on that edge (bar foot on the axis, map and poster at the card top, the before/after halves) – the container clips. Light objects: shadow only; dark: the `--dline` hairline (§G.5c). Why: the formats must read as the same family as the record card and the terminal, or the variety looks like a second design system.
