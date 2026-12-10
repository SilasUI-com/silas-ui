# Native formats (format)

The topic of a graphic appears in its **own form** – video call, workout timer, calendar, route, phone app – but staged like every scene of the style (GRAPHICS §G, middle way): surface by page width (`.k-stage` gray on 1360 pages, `.k-wash` on 960 pages, §27) → **one** main object (white `.k-window` or panel in `.k-mini`) → 1–2 satellites (front window `--soft`, floating pill, small panel) that cover only the **inner margin strip** of the main object, never its content → entrance + **one** quiet loop.

Reason: content tests showed that building AIs drew every topic (fitness, meeting, teaching) as list/app-window cards like the measured reference. A timer explains "interval training" instantly; a list of exercises does not.

Load: tokens.css, brand file,,,, ****; JS:, (travel dot, counter), **** (countdown, captions). Examples: (all formats + narrow 340 px cases), (two finished scenes).

## Which format when (content → format)

| Content in the brief | Format | Main object / satellite (suggestion) |
|---|---|---|
| Meeting, online class, office hours, video consultation | Call `.k-call` + captions `.k-caption` | Call window; satellite summary (front window, `.k-stage--duo`) |
| Minutes, resolution, notice, contract with one decisive passage | Document `.k-doc` with `.k-doc__mark` + margin note | Document window; satellite approval pill or note |
| Training, interval, study time, pomodoro, therapy exercise | Timer `.k-timer` | Timer panel; satellite streak `.k-heat` (`.k-sat`) |
| Course, lesson, recording, tutorial in chapters | Player `.k-player` | Player window; satellite chapter list or note |
| Daily goal, shares of several goals, progress per area | Rings `.k-ringset` | Panel; satellite floating pill with delta |
| Habit, attendance, practice days, streak | Week/streak `.k-heat` | Panel; satellite pill "12 days in a row" |
| Appointments with times, weekly schedule, occupancy | Calendar `.k-cal` | Calendar window; satellite appointment panel |
| Run, delivery route, directions, distance | Route `.k-route` (around `.k-vmap`) | Map panel; satellite distance chip `.k-route__chip` |
| "The app can …", mobile feature | the real component as a panel (`.k-window` + component), **no device frame** | Panel on stage; satellite pill |
| Improvement, switch-over, before/after at component level | Before/after `.k-ba` | One panel with a pair (for two whole windows keep T30) |

**First check whether it already exists** (don't build twice): share of a whole = arc `.k-vgauge` (vignette.md §3); progress bar = `.k-progress`; number before → after = `.k-change` (figure.md); development over time = `.k-vline`/`.k-barchart`; two whole windows before/after = T30 with `.k-window--mono`. The formats here only add what was missing.

## Reused from the style

| Part | From | Used here for |
|---|---|---|
| `.k-vmap` (`__road`, `__minor`, `__route`, `__place`) | | Map in `.k-route`; adds only frame, chip, runner |
| `data-k-travel` | | Runner on the route (loop) |
| `data-k-draw` | | Route wipes in on entrance (never dash patterns on non-scaling-stroke) |
| `data-k-tick` | | Number in the ring center counts (loop) |
| `.k-vlegend`, `.k-vdot` | | Ring legend (dot color = tone of the ring) |
| `.k-skel` (+ `--soft`) | | Skeleton rows in the document and in "before" |
| `.k-vcaret` | | Caret in the margin note (loop) |
| `.k-vdot--wait`, `.k-vdot--live` | | Before waits, after works (§24) |
| `.k-vok` | | Checkmark in the decision chip |
| `[data-ueberlapp]` | | Opaque entrance for satellites, halves, chips (never opacity < 1) |
| `.k-stage--duo`, `.k-stage__frei`, `.k-wash`, `.k-window--soft` | | Stage, front window, wash |

## Shared rules

- **Tone hook:** `data-tone="1…6"` on the format or on a part sets `--k-f-tone` (full tone = `--tone-N`), `--k-f-tint` (14 % in `--page`), `--k-f-mark` (26 %), `--k-f-half` (45 %), `--k-f-ink` (tone text, tone 45 % in `--ink`). Categories (people, rings, appointment types) take the tones **in order** 1, 2, 3 …; the same thing has the same tone in all scenes of a page (§30). Status colors only as a small mark for real states (checkmark "decided", pulse "running").
- **Scale:** formats sit in `.k-mini` (row 28, text 13, meta/chip 12) and read only role tokens (`--g-pad`, `--g-stack`, `--g-item-gap`, `--g-row-gap`, `--g-icon-gap`, `--g-tile`, `--g-bar-h` …).
- **Type:** mono only for clock times and durations (`0:28`, `09:00`, `28:40`); names, labels, quantities (`5.2 km`, `82 %`, `Set 3/5`) in the text font with `tabular-nums`.
- **Own width:** every format is a container (`container-type: inline-size`) and rearranges by its width – 340 px card, 220 px phone content, 1440 stage. Never viewport media queries. Thresholds: call: 2 columns, ≥ 480 three (3/5/6 tiles), ≥ 720 four in a row, < 360 at most 4 tiles; document ≥ 440 (margin column); timer < 300 (stacked); player < 300 (3 chapters); rings ≥ 380 (legend beside); calendar < 520 (3 days) / < 340 (2 days); before/after < 420 (stacked); satellite `.k-sat` < 640 (below, without overlap).
- **Flush edge → radius 0:** `.k-player--flush`, `.k-route--flush` (flush with the window edge), inner edges of `.k-ba`.
- **Entrance:** `data-k-play` + `data-reveal`. If a part overlaps something (satellite, chip on a card, halves, seam button): `data-ueberlapp` → opaque wipe. Arcs (timer, rings) draw via stroke with `pathLength="1"` (once, no hold).
- **One loop per scene:** every format brings exactly one (table below). If two formats stand in one scene, the second rests (`.k-heat--still`, captions without `data-k-captions`). All pause outside the viewport and on hover (`.is-live`), and stand still with reduced motion.

## Loops

| Format | Loop | Mechanism |
|---|---|---|
| `.k-call` | Speaking ring pulses (2 ↔ 4 px, ring instead of opacity); with `data-k-captions` the captions advance and the ring moves to the speaking person | CSS `k-call-speak`; (`data-who` on line and tile) |
| `.k-doc` | Caret in the margin note | `.k-vcaret` |
| `.k-timer` | Time counts down every second, the arc follows, restarts; the current set pip breathes (CSS, so the loop is visible without JS too) | `data-k-countdown="<total seconds>"` + `.k-timer__pips >.is-now` |
| `.k-player` | Fill + head run in the current chapter (`--k-player-from` → `--k-player-to`) | CSS, `--loop-step × 5` |
| `.k-ringset` | Number in the center counts slightly | `data-k-tick` |
| `.k-heat` | Today breathes (scale 1 ↔ 1.08) | CSS, `--loop-breathe`; off with `.k-heat--still` |
| `.k-cal` | Dot of the now-line pulses | CSS, `--dur-pulse` |
| `.k-route` | Runner travels the route | `data-k-travel` on the path; flow stroke and place pulse of `.k-vmap` rest inside `.k-route` |
| `.k-ba` | Before waits (`.k-vdot--wait`), after works (status pulse or the content's loop) | §24 |

## 1 Video call `.k-call` + captions `.k-caption`

Classes: `.k-call[data-tiles="2…6"]` > `.k-call__grid` > `.k-call__tile[data-tone][data-who]` (`.is-speaking`) > `.k-call__face` (photo `<img>`; initials only as the fallback) + `.k-call__name` (chip with `.k-call__mic` / `.is-off`, `.k-call__level`); optional `.k-call__bar` > `.k-call__btn` (`--end` in ink). Captions: `.k-caption` > `.k-caption__lines[data-k-captions]` > `.k-caption__line[data-who]` with `<b>Name</b>` – two lines are visible, the lower one is the newest. At least three lines, so the cycle has a supply.

```html
<div class="k-call" data-tiles="4">
 <div class="k-call__grid">
 <div class="k-call__tile is-speaking" data-tone="1" data-who="1" data-reveal><span class="k-call__face">MK</span><span class="k-call__name"><svg class="k-call__mic" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><rect x="4" y="1" width="4" height="6.5" rx="2"/><path d="M2.5 5.5a.6.6 0 0 1 1.2 0 2.3 2.3 0 0 0 4.6 0.6.6 0 0 1 1.2 0 3.5 3.5 0 0 1-2.9 3.45v1.55h-1.2V8.95A3.5 3.5 0 0 1 2.5 5.5Z"/></svg><span class="k-call__level" aria-hidden="true"><i></i><i></i><i></i></span>Mia</span></div>

 </div>
 <div class="k-caption" data-reveal>
 <div class="k-caption__lines" data-k-captions>
 <p class="k-caption__line" data-who="1"><b>Mia</b>We can finish sheet 4 by Friday.</p>
 <p class="k-caption__line" data-who="2"><b>Jonas</b>Then I'll split up the tasks.</p>
 <p class="k-caption__line" data-who="3"><b>Aylin</b>I'll take the regression.</p>
 </div>
 </div>
</div>
```

## 2 Document with a decision `.k-doc`

Classes: `.k-doc[data-tone]` > `.k-doc__head` (`.k-doc__title`, `.k-doc__meta`) + `.k-doc__body` (`.k-doc__text`, `.k-skel`) with **one** `mark.k-doc__mark` + `.k-doc__note` (`.k-doc__chip` with `.k-vok`, text, `.k-doc__who`). On entrance the mark draws in like a highlighter from the left (background width, opaque). From 440 the note sits in the margin column with a dashed connector.

```html
<article class="k-doc" data-tone="5">
 <header class="k-doc__head" data-reveal><p class="k-doc__title">Math department meeting</p><p class="k-doc__meta"><span>Nov 14</span><span>6 participants</span></p></header>
 <div class="k-doc__body">
 <span class="k-skel" style="--w:92%" data-reveal></span>
 <p class="k-doc__text" data-reveal>The grade 7 exam is postponed. <mark class="k-doc__mark">New date: November 28.</mark></p>
 <span class="k-skel k-skel--soft" style="--w:64%" data-reveal></span>
 </div>
 <aside class="k-doc__note" data-ueberlapp data-reveal>
 <span class="k-doc__chip"><span class="k-vok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 12.4 10 16.4 18 8"/></svg></span>Decided</span>
 <span>Inform parents<span class="k-vcaret"></span></span>
 </aside>
</article>
```

## 3a Timer `.k-timer`

Classes: `.k-timer[data-tone]` (`--k-timer-p` = remaining share 0…1) > `.k-timer__dial` (svg `.k-timer__svg` with `.k-timer__track` + `.k-timer__arc` `pathLength="1"`, `.k-timer__mid` with `.k-timer__time[data-k-countdown]` + `.k-timer__label`) + `.k-timer__info` (`.k-timer__set` with `<b>`, `.k-timer__pips` with `.is-done`/`.is-now`, `.k-timer__next` with `.k-timer__next-label`, `.k-timer__next-time`).

```html
<div class="k-timer" data-tone="1" style="--k-timer-p:.62">
 <div class="k-timer__dial" data-reveal>
 <svg class="k-timer__svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle class="k-timer__track" cx="60" cy="60" r="54" stroke-width="8"/><circle class="k-timer__arc" cx="60" cy="60" r="54" stroke-width="8" pathLength="1"/></svg>
 <div class="k-timer__mid"><span class="k-timer__time" data-k-countdown="45">0:28</span><span class="k-timer__label">Plank</span></div>
 </div>
 <div class="k-timer__info">
 <p class="k-timer__set" data-reveal>Set <b>3</b>/5</p>
 <span class="k-timer__pips" data-reveal aria-hidden="true"><i class="is-done"></i><i class="is-done"></i><i class="is-now"></i><i></i><i></i></span>
 <p class="k-timer__next" data-reveal><span class="k-timer__next-label">Next</span><span>Rowing</span><span class="k-timer__next-time">0:40</span></p>
 </div>
</div>
```

## 3b Player with chapters `.k-player`

Classes: `.k-player` (`--flush` flush, `--k-player-from`/`--k-player-to` run within the chapter) > `.k-player__screen` (`img.k-player__poster` first, then `.k-player__play`, `.k-player__now`) + `.k-player__bar` (`.k-player__time` ×2, `.k-player__track` > `.k-player__chapter[style="--len:N"]` with `.is-done` / `.is-now` > `.k-player__head`) + optional `ol.k-player__chapters` > `li` (`.is-now`) with `.k-player__ts`. Chapter marks = gaps between the segments; length via `--len` (share). All segments equal height; the current one stands out via surface, fill and head. Image 2: 1, at most 4 × the play button high.

**Poster required:** a video mock always shows a real frame or photo that matches the subject of the video (a back-care course → a physio scene), never a gradient only. `img.k-player__poster` with `width`/`height`, `decoding="async"`, `object-fit` via `--photo-fit`; crop via `--k-player-focus` (e.g. `50% 30%`, so faces stay in the flat image). On top sits `--k-player-scrim`, built from `--shade`: the same in light and dark (object role, never inverted), so the play button and the chapter chip stay readable. The tone gradient of the surface is only a loading fallback. In drafts use a photo from `components/images/poster-960/` (2: 1, 960 × 480); before going live use a real frame of the video. If no photo fits the subject, use another format instead of a player. Checker V2 "video slot".

```html
<div class="k-player k-player--flush" data-tone="1" style="--k-player-focus:50% 30%">
 <div class="k-player__screen" data-reveal><img class="k-player__poster" src="images/poster-960/guided-movement-in-a-bright-clinic.webp" width="960" height="480" alt="" loading="lazy" decoding="async"><span class="k-player__play"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 3.2v9.6a.7.7 0 0 0 1.06.6l7.4-4.8a.7.7 0 0 0 0-1.2l-7.4-4.8A.7.7 0 0 0 5 3.2Z"/></svg></span><span class="k-player__now">Chapter 2 · Breathing technique</span></div>
 <div class="k-player__bar" data-reveal>
 <span class="k-player__time">06:12</span>
 <div class="k-player__track" aria-hidden="true"><span class="k-player__chapter is-done" style="--len:22"></span><span class="k-player__chapter is-now" style="--len:36"><span class="k-player__head"></span></span><span class="k-player__chapter" style="--len:30"></span><span class="k-player__chapter" style="--len:12"></span></div>
 <span class="k-player__time">18:30</span>
 </div>
</div>
```

## 4 Rings `.k-ringset` / `.k-ring`

Classes: `.k-ringset` > `.k-ringset__fig` (svg `.k-ring` with 1–3 `<g data-tone style="--p:.82">` each with `.k-ring__track` + `.k-ring__arc` `pathLength="1"`; `.k-ringset__mid` with `.k-ringset__num`, `.k-ringset__unit`) + `ul.k-vlegend` (li with `data-tone`, `.k-vdot`, `<b>`). Radii 54 / 41 / 28, stroke 10 in viewBox 120. For a single share with segments (healthy/at risk) the format is `.k-vgauge`, not this one.

```html
<div class="k-ringset">
 <div class="k-ringset__fig" data-reveal>
 <svg class="k-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
 <g data-tone="1" style="--p:.82"><circle class="k-ring__track" cx="60" cy="60" r="54" stroke-width="10"/><circle class="k-ring__arc" cx="60" cy="60" r="54" stroke-width="10" pathLength="1"/></g>
 <g data-tone="2" style="--p:.62"><circle class="k-ring__track" cx="60" cy="60" r="41" stroke-width="10"/><circle class="k-ring__arc" cx="60" cy="60" r="41" stroke-width="10" pathLength="1"/></g>
 </svg>
 <div class="k-ringset__mid"><span class="k-ringset__num"><span data-k-tick="1">82</span> %</span></div>
 </div>
 <ul class="k-vlegend" data-reveal><li data-tone="1"><span class="k-vdot"></span>Exercise <b>41 min</b></li><li data-tone="2"><span class="k-vdot"></span>Steps <b>6,200</b></li></ul>
</div>
```

## 5a Week / streak `.k-heat`

Classes: `.k-heat[data-tone]` (`--still`) > `.k-heat__head` (`.k-heat__streak` with glyph + `<b>`) + `.k-heat__grid` (7 × `.k-heat__day`, then cells `i.k-heat__cell[data-v="0…3"]`, `.is-today`, `.is-future`) + optional `.k-heat__legend`. **Future ignores any fill** (even with `data-v`): hairline only. Today = ink ring inside.

```html
<div class="k-heat" data-tone="1">
 <div class="k-heat__head"><span class="k-heat__streak"><b>9</b> days in a row</span></div>
 <div class="k-heat__grid" aria-label="This week">
 <span class="k-heat__day">Mo</span><span class="k-heat__day">Tu</span><span class="k-heat__day">We</span><span class="k-heat__day">Th</span><span class="k-heat__day">Fr</span><span class="k-heat__day">Sa</span><span class="k-heat__day">Su</span>
 <i class="k-heat__cell" data-v="3" data-reveal></i><i class="k-heat__cell" data-v="2" data-reveal></i><i class="k-heat__cell is-today" data-v="1" data-reveal></i><i class="k-heat__cell is-future" data-reveal></i><i class="k-heat__cell is-future" data-reveal></i><i class="k-heat__cell is-future" data-reveal></i><i class="k-heat__cell is-future" data-reveal></i>
 </div>
</div>
```

## 5b Day-column calendar `.k-cal`

Its own form when **appointments with times** are the message (streak/attendance = `.k-heat`). Classes: `.k-cal[style="--k-cal-days:5;--k-cal-rows:4"]` > `.k-cal__head` (`.k-cal__day` with `<b>`, `.is-today`) + `.k-cal__main` > `.k-cal__hours` (span per hour, mono) + `.k-cal__cols` > `.k-cal__col` (`.is-today`) > `.k-cal__event[data-tone][style="--s:1;--e:2.5"]` (`<b>` title, `<span>` time only at ≥ 1.5 h) and `.k-cal__now[style="--t:2.4"]`. Below 520 it shows the first three days, below 340 two, below 240 one – put today first (base values, rendered × 1.08). Column ≥ 94, otherwise the title gets cut.

```html
<div class="k-cal" style="--k-cal-days:5;--k-cal-rows:4">
 <div class="k-cal__head" data-reveal><span class="k-cal__day">Mon <b>3</b></span><span class="k-cal__day is-today">Tue <b>4</b></span><span class="k-cal__day">Wed <b>5</b></span><span class="k-cal__day">Thu <b>6</b></span><span class="k-cal__day">Fri <b>7</b></span></div>
 <div class="k-cal__main">
 <div class="k-cal__hours"><span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span></div>
 <div class="k-cal__cols">
 <div class="k-cal__col"><div class="k-cal__event" data-tone="1" style="--s:1;--e:2.5" data-reveal><b>Back class</b><span>10:00</span></div></div>
 <div class="k-cal__col is-today"><div class="k-cal__event" data-tone="2" style="--s:0;--e:1" data-reveal><b>Office hours</b></div><span class="k-cal__now" style="--t:2.4"></span></div>
 <div class="k-cal__col"></div><div class="k-cal__col"></div><div class="k-cal__col"></div>
 </div>
 </div>
</div>
```

## 6 Route `.k-route` (wrapper around `.k-vmap`)

New are only: frame with aspect ratio (`--k-route-ratio`, default 16: 9; the map fills with `preserveAspectRatio="xMidYMid slice"`), `--flush`, distance chip `.k-route__chip[style="--x:30;--y:12"]` (quantity in the text font, duration in a mono `<span>`) and the runner (`data-k-travel` on the route path). Roads, route, place: `.k-vmap` classes as in graphic.md. The route draws itself with `data-k-draw` (clip-path), never with a dash pattern.

```html
<div class="k-route k-route--flush" data-tone="1">
 <svg class="k-vmap" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 <path class="k-vmap__road" d="M-10 128 C 80 118, 170 140, 330 112"/><path class="k-vmap__minor" d="M-10 52 H330"/>
 <path class="k-vmap__route" data-k-draw data-k-travel d="M36 140 C 70 124, 92 124, 100 100 S 110 56, 160 52 S 236 60, 270 40"/>
 <circle class="k-vmap__place" cx="270" cy="40" r="5"/>
 </svg>
 <span class="k-route__chip" style="--x:30;--y:12" data-ueberlapp data-reveal>5.2 km <span>28:40</span></span>
</div>
```

**Location map with place names:** a location map stays drawn (no third-party tiles, no embed without consent) but gives orientation: 2–4 labels `.k-route__label` (streets quiet, the destination `--place` in ink) placed with `--x/--y` in % like the chip – HTML instead of SVG text, so the type does not scale with the map; the destination dot `.k-vmap__place`, the way from the stop or car park as `.k-vmap__route`, the arrival fact in the chip. **Labels never on a point or a line:** `--x/--y` is the point itself (destination dot: cx/viewBox width and cy/viewBox height in %; street: a spot on the line), the side `--right`/`--left`/`--above`/`--below` moves the text next to it; keep `--k-route-ratio` equal to the viewBox ratio, otherwise "slice" shifts the map against the percentages. The destination label draws the destination dot itself (a fixed dot exactly on `--x/--y`, same size at every width); the SVG circle `.k-vmap__place` then rests. Below it a "Plan your route" link (`k-btn--link`) to a map service – never an embedded map frame without consent (tracker). Address and hours beside it as `.k-spec` or `.k-kv`.

```html
<div class="k-route" data-tone="1" style="--k-route-ratio: 4 / 3">
 <svg class="k-vmap" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
 <path class="k-vmap__road" d="M-10 150 C 90 140, 200 160, 330 136"/><path class="k-vmap__road" d="M120 -10 C 126 80, 116 170, 128 250"/>
 <path class="k-vmap__minor" d="M-10 64 H330"/><path class="k-vmap__minor" d="M232 -10 V250"/>
 <path class="k-vmap__route" data-k-travel d="M128 236 C 126 190, 124 160, 150 146 S 220 140, 232 104"/>
 <circle class="k-vmap__place" cx="232" cy="104" r="6"/>
 </svg>
 <span class="k-route__label k-route__label--above" style="--x:20;--y:61">Harbour Road</span>
 <span class="k-route__label k-route__label--right" style="--x:38;--y:12">Linden Avenue</span>
 <span class="k-route__label k-route__label--place k-route__label--right" style="--x:72.5;--y:43.3">Our workshop</span>
 <span class="k-route__chip" style="--x:4;--y:24" data-ueberlapp>Bus 12 · Stop Mill Lane <span>3 min</span></span>
</div>
<a class="k-btn k-btn--link" href="https://www.openstreetmap.org/?mlat=53.55&amp;mlon=9.99#map=17/53.55/9.99">Plan your route</a>
```

## 7 No device frames (removed)

Phone, tablet and browser frames (status bar "9:41", notch/island, home bar, address bar) no longer exist. A mobile or "The app can …" story shows the real component as a panel: `.k-window` (title bar with `.k-vsearch`) holding `.k-mrows`, `.k-vpanel`, `.k-cal`, `.k-timer` … Reason: a device frame looks cheap and pulls attention away from the product. Checker rule GR1 reports every device frame. Example: pattern T9, window "In approvals".

## 8 Before / after `.k-ba`

Component level, one frame, two halves. Classes: `.k-ba[data-tone][data-ueberlapp]` > `.k-ba__half--before` + `.k-ba__half--after` (each with `.k-ba__label` first) + optional `.k-ba__seam` (arrow button on the seam). Inner edges radius 0, outside `--radius-md`; before gray, after in a tone tint (stands out from the frame); narrow → stacked (radii switch along). Halves and seam enter only opaquely (`data-ueberlapp`), never via opacity.

```html
<div class="k-ba" data-tone="1" data-ueberlapp>
 <div class="k-ba__half k-ba__half--before" data-reveal><span class="k-ba__label"><span class="k-vdot k-vdot--wait"></span>Before</span><span class="k-skel" style="--w:86%"></span><span class="k-skel k-skel--soft" style="--w:64%"></span></div>
 <div class="k-ba__half k-ba__half--after" data-reveal><span class="k-ba__label">After</span><ul class="k-mrows"><li class="k-mrow"><span class="k-vdot k-vdot--live"></span><span class="k-mrow__label">Sheet 4</span><span class="k-mrow__val">Fri</span></li></ul></div>
 <span class="k-ba__seam" data-reveal aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
</div>
```

## 9 Side scene satellite `.k-sat`

On a `.k-stage`: main object `.k-sat__main` on the left, satellite `.k-sat__side` on the right, vertically centered. Overlap exactly `--g-pad` = only the inner margin strip of the main object (its content starts at ≥ 16). `--k-sat-share` (default.36) = satellite width as a share of the stage inner width, `--k-sat-y` = height of the center. Below 640 the satellite sits below, without overlap. For "front window bottom left" `.k-stage--duo` remains responsible. HTML:, scene 2.

## Own tokens (only, on the component)

`--k-f-tone`, `--k-f-tint`, `--k-f-mark`, `--k-f-half`, `--k-f-ink` (tone hook) · `--k-call-face` (40), `--k-call-ring` (2) · `--k-timer-p`, `--k-timer-size` (144) · `--k-player-play` (40), `--k-player-head` (12), `--k-player-from`/`-to`, `--k-player-focus` (poster crop), `--k-player-scrim` (scrim from `--shade`) · `--k-ring-size` (144), `--p` per ring · `--k-cal-days`, `--k-cal-rows`, `--k-cal-row` (32), `--k-cal-gutter` (48), `--s`/`--e`/`--t` · `--k-route-ratio`, `--x`/`--y` · `--k-sat-share`, `--k-sat-y`. All derived from existing tokens; candidates for tokens.css §13 if they prove themselves.

## Do / Don't

- **Do:** show the topic in its own form (call instead of a list of people, timer instead of an exercise list) and still on stage/wash, in a white window, in `.k-mini`.
- **Do:** a scene comment before every `[data-grafik]` (G.4); one loop per scene, the second format rests.
- **Do:** categories in tone order, the same thing in the same tone across the page.
- **Don't:** put a format "naked" on the page (without stage, without window/panel) – it looks like a foreign UI kit.
- **Don't:** a satellite over the main object's content; overlap at narrow widths.
- **Don't:** device colors, hex values, foreign tones; status red as decoration (hang-up is ink).
- **Don't:** opacity entrance on overlapping parts; dash-pattern drawing on `non-scaling-stroke`; two loops in one scene.
- **Don't:** more text than form – except for the text forms document and captions.
