# GRAPHICS – the craft of product vignettes
## 0 Principles for every new graphic (read first; they rank above all §§ below)

Reason: drawing every topic in the reference's format (list cards there, app windows with rows here) looks good but does not fit the content ("looks nice, but it's deceptive"); flat native objects alone lose the style. Hence these principles; they rank above the recipes.

### 0.1 Content plan first, then the graphic
Every graphic starts in the content list step 1): what must the visitor SEE here – the product at work or the thing itself? Only then shape and scene. Reason: whoever starts with patterns and vignettes builds the reference's page with new words.

### 0.2 Native form, composition of this style (the middle way)
- **Content = native form** of the product or the thing: a meeting tool shows a call window with tiles and captions, fitness a timer with sets, a school a weekly timetable, a coach a conversation th. Decide per graphic: (1) What must be seen? (2) What does it look like in reality? (3) Draw it with the kit (`components/docs/format.md`,,; table §G.6).
- **Composition = this style:** stage (`.k-stage` gray on 1360 pages, `.k-wash` pastel on 960 pages, §27) → ONE main object in the system's surfaces (white app window `.k-window` or panel at `.k-mini` scale, with the native format inside) → 1–2 satellites from the same story (front window `.k-window--soft`, floating pill `.k-vpill--float`, small panel; `.k-stage.k-sat` or `.k-stage--duo`) that overlap only the main object's inner marg, never its content → one fade-in + one idle loop (G.1a). Ready examples: #szene`, `#chat`.
- **Reason:** the content makes the graphic true, the composition makes it this style; either alone fails (row windows for everything = the reference's content; a flat single object = no style). Never a device frame (phone, tablet, browser with address bar, status bar "9:41", notch): the product UI stands as a panel (checker GR1).
- **Rows only where the native form is a list** (receipts, tasks, notifications, logs). A window with rows is ONE format among many. Never checklists as a card graphic.

### 0.3 One color derivation for all graphics and components
All colors come from the brand roles: neutrals (ink, three grays, surfaces), graphic palette `--g-1…8` with `-light`, chart colors `--chart-*`, status. **Category colors** (people, portraits, series, rings, calendar events) = tone set `--tone-1…6` in this order (tokens.css §13a = `--g-1…6`); **tints** always `color-mix(in oklab, var(--tone-N) N %, var(--page))` or `--tone-N-tint`. A thing with its own color role (integration, agent, file type) keeps its tone across the page (§30). Status colors only for real states – as a surface only where the surface itself is the state (arc segment, status cell). **Checker C3:** a colorful surface ≥ 24 × 24 in a graphic/component with a hue that belongs to no brand role → finding; escape hatch `data-fremdfarbe="<reason>"` (foreign color) only if the brief demands foreign colors. Reason: tiles and device parts in foreign colors (teal, neon) do not belong to the page; one rule, checked, applies to every brand (new brand: change only `--g-*`).

### 0.4 Seats per card type and flush edges
Where a graphic sits in a card belongs to the card type (table "seat per card type" in `components/docs/card.md`), never to page CSS:
| Card type | Seat of the graphic | Radius |
|---|---|---|
| feature cell `.k-card--cell` | stands alone | 8 all around |
| white feature card with graphic | inside, inset by the card padding | 8 all around |
| media card with surface, product/agent card with graphic | flush at the top | 0 on top (the card clips) |
| case card | inside | 8 |
| dark media card | fills the card | 0 |
| price, person, quote card | no graphic seat | – |
**Flush edge → radius 0 at that edge:** an object that ends at a container edge (card, stage, tile) ends straight; the components do this themselves, otherwise `data-buendig="oben|unten|links|rechts"` (flush top|bottom|left|right; several allowed). Reason: a round radius at a cut edge looks like a mistake; fixed in the component, no builder can get it wrong.

### 0.5 User material goes into slots, never drawn substitutes
Logos, certificate seals (`.k-certs >.k-cert > img.k-cert__img`, monochrome and equal height via tokens) and photos (`data-foto` (photo)) take the user's files. Never a drawn seal (a check in a circle), never invented wordmarks, never stock faces. An empty slot hides itself; no files → the row is dropped. A person's qualifications are equally sized text chips (`.k-pcard__cred`), not seals. Reason: a drawn seal is a false claim.

### 0.6 Guardrails per page (findings, escape hatch `data-ausnahme="<reason>"` (exception) on the section or page)
- **GV1 format variety:** from 3 graphics on, no format carries more than half (counted by `fingerabdruck.format_klassen`: call, dokument, timer, player, ring, kalender, route, handy, vorher-nachher, chat, person; a window without a format counts as the row/window format). Reason: the same format everywhere makes every graphic look alike and hides what the content is. Escape hatch e.g. a pure receipts page whose sections really are all lists.
- **GT1 text share:** text is the minority in every graphic (≤ 60 % of words in sentences of 6+ words). Native text forms do not count (conversation `.k-thread`, document `.k-doc`, captions `.k-caption`, history `.k-feed`/`.k-chat`, timeline). Reason: "too much text" – a graphic shows, it does not tell.
- **Mono only for IDs and times** (clock times, durations, codes); names, measurements (5.2 km, 41 m) and figures in the text or head font with tabular figures. Reason: mono reads as "machine data" and turns every topic into a log.

### 0.7 Components survive any container; motion stays opaque and continuous
- **Own width instead of the screen:** every graphic component adapts to its own width (`@container` or `.is-kompakt`/`.is-schmal` (compact/narrow) from a ResizeObserver), never to the viewport – it also works in a 340 px card or a tab. Measured parts (wires, ticker, carousel, T13 roll, duo stage) never measure at width 0 and redraw as soon as they become visible; a revealed tab/accordion part replays its fade-in (`window.kGrafik.replay`).
- **Overlapping parts never fade in via opacity** (avatar group, front window, floating pill, card stack, before/after halves, any group with `[data-ueberlapp]` (overlap)): an opaque clip-path wipe on the same beat; idle motion on them via ring/scale, never opacity. Reason: otherwise the part behind shows through.
- **A drawn line is one continuous stroke:** `[data-k-draw]` wipes the SVG open from the left; stroke drawing only with `pathLength="1"` and never on `vector-effect: non-scaling-stroke` (otherwise strokes are in screen space → "dashed, paused"); no stop in the middle of the stroke. Checker M9 (hint).

---

## G Graphic grammar – build scenes from parts, don't adapt templates (read first)

Reason: graphics that are "at their core the reference's graphics, adapted" are not acceptable. The building AI should understand **how** a scene is built and compose its own for new content. §§ 1–32 below are the fine parts; this section says how they belong together.

### G.1 What a scene consists of
**Scene = frame + object + content rows + accent + motion.** Each part occurs exactly once, and each has a reason.

| Part | What | Choice (reason) |
|---|---|---|
| **Frame** (exactly one) | window `.k-window` · panel (`.k-vtile__card`, `.k-vcard`, white card without a bar) · none | **Window** when the content is a screen of the product in which someone works (list, table, chat, form, document). **Panel** when it is a single result, a notification or a card. **None** when the object itself is a shape (arc, network, chart, map, canvas `.k-flow`): a window around a shape talks without showing anything. The frame sits on a stage or tile (surface per §27); variant per §28. |
| **Object** (exactly one) | the thing the section text talks about | from table G.3. It is the focus (composition of a vignette, point 1). Two objects = two messages = two scenes. |
| **Content rows** | 2–5 readable rows, nodes, entries or values | from the brief or plausible sample data (§22a). More only as ghosts under a mask (§2, §25). The number of rows follows the data, not the template. |
| **Accent** (exactly one) | the one part in the focus hue or a status color: pill `.k-vpill`, click `.k-vclick`, active row, delta `.k-vfig`, status dot `.k-vdot--live`, check after spinner | what the section text names ("new query", "checked", "+12 %"). One accent = one message; two accents compete (§30). |
| **Motion** | **fade-in + idle loop, always** | exactly one loop that fits the object (table G.1a). A fade-in alone is too little (see below). |

### G.1a Motion: fade-in + idle loop, always (binding)
In the reference **every** graphic keeps moving – each has small, constant details, not just a fade-. Graphics with only a fade-in are wrong. Therefore **every** scene (`[data-grafik]`) has two motion parts: the fade-in on coming into view (`data-k-play`) **and** an idle loop that quietly runs afterwards. Reason: a still graphic next to moving ones looks like a screenshot; the loop shows that the product is working.

| Scene type | Loop | Component today / planned |
|---|---|---|
| List | row beat (a new row comes ) | `data-k-cycle`. On lists with a fixed order (months, rank, steps) nothing rotates (§31); there the highlight travels over the rows or the active row's status pulses – highlight run planned |
| Flow, canvas | traveling dot or pulse on the active wire | flowing stroke on `.k-flow__wire` or `.k-vwire--dash`; traveling dot planned |
| Figure | counter ticks (last digit) or bars breathe (± a few percent) | bars grow only once; counter tick and bar breathing planned |
| Document | caret / typing or cursor with click | `data-k-type`, `.k-vcaret`, `.k-vcursor` |
| Status | pulse | `.k-vdot--live`, `.k-vrec`, `.k-vspin` → `.k-vok` |
| Chart | line redraws or the last point updates | the line draws once; redraw on a beat planned |
| Place, map | route flows, place pulses | `.k-vwire--dash`, `.k-vdot--live` |
| People | the person's status pulses or the avatar row shifts | `.k-vdot--live`; `data-k-cycle` on the row |
| Setting | slider or switch changes on a beat, preview follows | autoplay switcher planned |
| Before (generic) | quiet waiting loop: a gray dot pulses slowly or a caret blinks in an empty field – it waits, but nothing works | `.k-vdot--off` + pulse or `.k-vcaret` (§24) |

- **Pauses:** every loop pauses outside the viewport and on hover and stands still in its end state under "reduce motion" (`.is-live`).
- **Quiet:** the loop moves details (a row, a dot, a digit), never the whole scene, never text outside the mock.
- **Check:** M7 is meant to require a repeating animation (idle loop) per `[data-grafik]`, not just a fade-in (not yet enforced).

### G.2 Base forms (what exists in `components/`)
Combine only these parts; build a missing part from base forms per DESIGN §13 ("invented parts") and list it as invented in the build report.

| Role | Base forms (classes) | Doc |
|---|---|---|
| Frame and surface | `.k-stage`, `.k-stage--duo`, `.k-wash`, `.k-vtile`, `.k-vtile__card`, `.k-window` (+ `__bar`, `__section`, `__split`, `__side`, `__rail`), `.k-window--soft`, `.k-window--mono`, `.k-vcard` | graphic.md, vignette.md |
| App components at mock scale | `.k-mini` as the wrap; inside it `.k-dtable`, `.k-table`, `.k-lrows`, `.k-tiles`, `.k-feed`, `.k-kv`, `.k-field`, `.k-check__box`, `.k-fchip`, `.k-switch`, `.k-range`, overlays with `.k-embed` |, datatable.md, form.md |
| Rows | `.k-mrows` / `.k-mrow` (+ `__label`, `__val`, `__sub`, `__dot`), `.k-tick`, ghost rows `.k-mask-steps` | graphic.md, §2 |
| Chips and pills | `.k-tag[data-state]`, `.k-vpill`, `.k-vpill--sm`, `.k-vpill--float` | badge.md, §5 |
| Figure | `.k-stat`, `.k-vfig` (+ `__delta`), `.k-change` (before → after) | figure.md, §9 |
| Bars and charts | `.k-vbar`, `.k-barlist`, `.k-mbars`, `.k-vcols`, `.k-barchart`, `.k-vline`, `.k-spark`, `.k-vgauge`, `.k-progress` | vignette.md, §7, §8 |
| People | `.k-avatar`, `.k-avatar-group`, `.k-vdisc`, `.k-person` | avatar.md, §10 |
| Pointer and input | `.k-cursor`, `.k-vcursor`, `.k-vclick`, `.k-vcaret` | §6, §14 |
| Lines | `.k-vguides`, `.k-vhair`, `.k-vwire`, `.k-vwire--dash`, `.k-flow` with `.k-flow__wire`, `.k-timeline--marks`, `.k-vig-timeline` | §11, graphic.md |
| Status | `.k-status`, `.k-vdot` (+ `--live`, `--warn`, `--fail`, `--off`), `.k-vrec`, `.k-vspin`, `.k-vok` / `.k-vok--no` | §12, §13 |
| Nodes | `.k-node` (+ `__title`, `__meta`, `__port`) | graphic.md |
| Native formats (§G.6) | `.k-call`, `.k-caption`, `.k-doc`, `.k-timer`, `.k-player`, `.k-ringset`, `.k-heat`, `.k-cal`, `.k-route`, `.k-ba`, `.k-thread`, scene helper `.k-stage.k-sat` | format.md, |
| Page components for new content | `.k-pcard` / `.k-pcard-grid`, `.k-plans` + `.k-card--price`, `.k-certs` |, card.md, badge.md |
| Marks | `.k-glyph` (focus), `.k-gtile` (object tile, only per DESIGN §5 icon-tile rule), `.k-skel` (background only) | §15, §3 |

### G.3 Content type → scene type
First check §G.6 (formats for content outside software interfaces); if nothing fits there: first write the section's message in one sentence, then determine the content type, then choose one of the options by its signal. The options are starting points: rows, accent and frame come from the content.

| Content type (recognizable from the brief) | Option A | Option B | Option C |
|---|---|---|---|
| **List of things** (receipts, tasks, notifications, integrations) | window + `.k-mrows` (3–5 rows: tile/glyph · label · value · status), accent = the new or active row (surface `--sel-bg`, ring `--sel`; never a series color), row beat only per §31 | stack `.k-vcard` without a frame, top card as a ghost (`.k-mask-t`), pill at the bottom – when "things keep coming in" is the message | value bar list `.k-vbar` / `.k-barlist` – when the things have a quantity to compare |
| **Flow, process, data flow** | canvas `.k-flow`: trigger → 2–4 nodes → result, active wire in the focus hue, nodes one after another (`data-k-play="steps"`), no frame | window with a step list ("Working now") from `.k-mrows`, spinner travels and turns into a check – when the steps run inside one tool | timeline `.k-timeline--marks` with a pill at the current station – when the steps are phases with dates |
| **Place** (locations, area, route) | full stage as a map (§32), centered head – when the route or the location is the message | split: map + front panel `--soft` with `.k-kv` (address, hours) – when a text explains the place | window with a place list (name · distance · status) – when there are many places and location doesn't matter (then no map) |
| **Result, figure** | panel with `.k-vfig` (number + delta) over `.k-vline` / `.k-spark` – development over time | arc `.k-vgauge` with a legend – share of a whole | `.k-vcols` or `.k-change` – two states compared. Numbers that read as proof only from the brief (§22a) |
| **Document, evidence** (invoice, certificate, report) | window with a document body: head (title, number), `.k-kv` rows, total strong, accent = status chip `.k-tag[data-state="ok"]` | two layers: document behind (masked) + front panel with the check result (`.k-mrows` with `.k-tick`) – when the product reads or checks the document | stack `.k-vcard` with a file type tile – when many documents come in |
| **Before / after** | pair of two windows: left `--mono`, generic, still; right normal, builds itself up (§24, T30) | one window with a switcher, autoplay between both states – when there is no room for two (phone, tile) | `.k-change` rows in a panel – when the change is a number |
| **Setting, configuration** | `.k-window__split`: controls left (`.k-switch`, `.k-range`, `.k-check__box`), preview right that changes on a beat – when the setting has a visible effect | form rows `.k-field` with caret `.k-vcaret` – when entering is the message | option list with allowed/blocked (`.k-vok`, `.k-vok--no`) or role chips (`.k-vig-roles`) – when permissions are meant |
| **People** (team, contacts, teachers) | panel with `.k-person` rows (avatar, name, role) + status – who is working on what | `.k-avatar-group` + pill "In use by …" – when the number of people is the message | role list with permission chips – when roles and rights are the message. Photos only if real (§26) |
| **Comparison** (options, vendors, plans) | window with a mini table (`.k-table` in `.k-mini`), one column `--surface-subtle` – features across options | option list with `.k-vok` check/cross – allowed or not | two identically built panels with one `.k-vfig` each – two options, one figure. Every comparison statement needs the brief (DESIGN §10.2) |
| **Timeline, history** (log, history, plan) | `.k-vig-timeline`: spine, new entries on top, older ones fade (`.k-mask-steps`), beat per §31 | `.k-timeline--marks` horizontal, color line up to today – plan or project phases | `.k-feed` in a window (time · person · event) – history with people |

If no type fits: the message usually has two parts – then two sections, or one section with a switcher. Never two scene types in one frame (§25 "every scene says one thing").

### G.4 Library vignettes are worked examples
The vignettes in `components/docs/vignette.md`, the scenes of the pattern demos and the reference's mocks show how the parts play together. They are **examples, not templates**.
- **Reuse only for an exactly matching job:** same content type AND same message (ranking for "who leads", arc for "share on target"). Then take the vignette and swap only the data.
- **Otherwise recompose** per G.1–G.3 from the base forms in G.2.
- **How to tell that you composed** (self-test before hand-off):
 1. Every part of the scene has a reason in the content (frame per G.1, object per G.3, row count from the data, accent = what the text names).
 2. If the content changes (one more row, a different status, no value), the scene changes with it.
 3. The template would not fit its original text again without parts shifting. If it does, it is adapted, not composed.
 4. The same class sequence and nesting as a vignette or reference mock, only with other words, is adapted.
- **Write down the scene:** directly before every `[data-grafik]` a one-line comment, e.g. `<!-- Scene: list with state; panel + 3 rows, accent "due today", row beat -->` or `<!-- Scene: …; vignette ranking, job fits: who leads -->`. In no-copy builds the checker compares graphics with the library and reference mocks (KD1, planned).
- **Good:** learning platform, "review vocabulary" → content type list with state → panel with three vocabulary rows (word · due · status), accent "due today" as a pill, row beat because new cards become due. **Bad:** the same message as the library's activity stack with three cards and the pill "In use by 27 people", merely relabeled.

### G.5 Procedure per scene
0. What must be seen, and what does it look like in reality (§0.2)? 1. The section's message in one sentence. 2. Format (G.6), otherwise content type (G.3). 3. Option by signal. 4. Frame (G.1), surface (§27), variant and scale (§28). 5. Rows from the brief, accent = the thing from the text, one focus hue (§30). 6. Motion (§18, §31). 7. Phone (§29). 8. Scene comment (G.4).

### G.6 Formats – the style stays, the format follows the content (§0.2; components `components/docs/format.md`,)
**Style** = surfaces, radii, type roles, palette/tones, stage and wash, app window frame, glyphs, the one fade-, the idle loops – fixed for every graphic. **Format** = what is drawn inside the frame – chosen by what the content IS. Rows in a window are one format among many. Reason: the style makes the page recognizable, the format makes the content readable; a workout as a row list looks styled but says "database".

| Content | Format (in the window/panel on the stage) | Class | Idle loop |
|---|---|---|---|
| Meeting, live class, video consultation | call tiles + caption bar | `k-call` + `k-caption` | speaker ring pulses, captions roll |
| Report, contract, notice, minutes with a decision | document with a marked passage + margin note | `k-doc` (`k-doc__mark`) | caret in the note |
| Training, interval, exercise | timer ring with set counter and next exercise | `k-timer` | counts down |
| Course, lesson, video, recording | player with chapter marks and a real poster photo that matches the subject (`img.k-player__poster`, never a gradient only) | `k-player` | progress runs within the chapter |
| Progress, goal, share | rings with a legend (share of a whole: `k-vgauge`) | `k-ringset` | number ticks |
| Habit, attendance, streak | weekly grid with today + streak | `k-heat` | today's cell breathes |
| Appointments, timetable, classes with times | day calendar with columns | `k-cal` | dot on the now line |
| Route, delivery, run, locations | route on the map (`k-vmap`) + distance chip | `k-route` | runner travels the route |
| App feature, mobile use | the product UI as panels, never a device frame (GR1) | `k-window` + `k-mrows`/`k-vpanel`/`k-cal` | loop of the panel content |
| Change, correction, improvement | before/after halves (whole windows: T30, numbers: `k-change`) | `k-ba` | before waits, after works (§24) |
| Conversation, coaching, support, assistant | conversation thread | `k-thread` | typing dots |
| Team, teachers, contacts | person card (always a photo, a kit portrait in drafts; equal chips; §26b) | `k-pcard` | – (page component) |
| Prices, plans | price cards in a grid, monthly/yearly | `k-plans` + `k-card--price` | – (page component) |
| The user's certificates | seal slot with their images | `k-certs` | – |
| Receipts, tasks, notifications (list) | window with rows | `k-window` + `k-mrows` | row beat (§31) |
| Flow, data flow, automation | canvas with nodes | `k-flow` | flowing wire |
| Figure over time | panel with number + line | `k-vfig` + `k-vline` | line redraws |
Table G.3 remains for content types at home in software interfaces; if a row here fits, it takes precedence. Every row applies together with §0.2 (stage → main object → satellites) and §0.3 (tones). Self-test: if the format would fit another section's text just as well, it is the wrong one.

---
