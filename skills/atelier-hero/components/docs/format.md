# format – graphic formats in the same style (mini scale)

Ten formats beside the record card: progress ring, bar chart with one highlight, week heatmap, timer dial, route line, app panel, media player with chapters, before → after, metric tile with sparkline, avatar stack. Same surfaces, radii, type roles, colours, shadows, ONE entrance and idle loops as every graphic – only WHAT is drawn changes. Pick by what the content IS (GRAPHICS §G.9). Chat thread: `k-chat`; checklist: `k-checklist`.

Evidence: style values are the measured mock values (GRAPHICS §1, §G.5–G.5c); the formats themselves are derived (the source draws only software mocks). CSS, JS (timer count only). `@replaces` record-card rows used for non-list content.

## Shared parts
| Class / variable | What |
|---|---|
| `.k-fcard` (`--sm` 280, `--flush` picture on top) | the object surface: raised (white) r6 + `--shadow-xs` on light, `--dark-raised` + `--dline` hairline on dark; pad 14 / 16 / 16, parts 12 apart |
| `.k-fcard__head` / `__foot` / `__title` / `__meta` / `__note` / `__body` | title 13 strong + meta 12 muted (no divider: a divider makes it a list aga) |
| `.k-ffig` | figure: head face 20/28, tabular (stat-tile scale); `<small>` for the unit |
| `.k-delta` (`--down`) | change: 11/16 strong, `--kf-up` |
| `.k-flegend` | colour dot · label · value rows (ring, chart) |
| `.k-fchip` | fact chip on an object: label + **value** |
| `--kf-raised`, `--kf-accent`, `--kf-track` (text 8 %), `--kf-quiet` (text 20 %), `--kf-soft` (text 4 % on raised), `--kf-edge`, `--kf-shadow`, `--kf-up` | role variables; `.k-on-dark` swaps them |

## When to use (content → format)
| Content | Format |
|---|---|
| workout, session, interval | timer `k-timer` |
| progress, goal, completion | ring `k-ring` or bar chart `k-bars` |
| schedule, habit, attendance | week heatmap `k-heat` |
| trend, result, KPI | bar chart `k-bars` or metric tile `k-metric` |
| route, outdoor, delivery | route `k-route__map` |
| app feature | the real component in an app panel `k-pane` (docs/native.md), never a phone frame |
| course, lesson, video | player `k-player__*` |
| transformation | before → after `k-ba` |
| community, team, class | avatar stack `k-avstack` |
| records, matching, ledger | record card `k-mockcard` + `k-mrow` (docs/graphic.md) |
| conversation, coaching, support | chat `k-chat` |
| steps a person ticks off | `k-checklist` |

Each graphic: `.k-stage.k-mini` with `data-grafik`, `data-k-play` on the format's root, `data-reveal` on each part (one entrance), one idle loop (`data-k-loop` + `data-k-breathe="pulse"`, or the format's own loop). Note: `data-k-breathe` alone is not started by – always pair it with `data-k-loop` on the same element.

## 1 Progress ring / activity rings
**Classes:** `.k-ringset` > `.k-ring` (figure: `svg.k-ring__svg` with `circle.k-ring__track` + `circle.k-ring__arc` per ring, `figcaption.k-ring__centre` with `.k-ffig` + `.k-ring__cap`) + optional `.k-flegend`

**Variables:** `--p` (0–100) on each `.k-ring__arc` (pathLength 100 → dash = value); ring 1 = `--kf-accent`, `.k-ring__arc--2` = `--g-3`, `--3` = `--g-6`, any ring `--c`; diameter `--kf-ring-d` (112, derived). Radii in the 120 viewBox: 54 · 41 · 28, stroke 10.

**When:** progress toward a goal, a share of a whole, completion of a plan (sessions done, course progress, savings goal).

**Counts:** few: 1 ring with centre figure + caption · normal: 2 rings, centre figure = ring 1, legend names both · many (3): no centre figure (the inner hole is too small) – the legend carries the values; more than 3 → bar chart.

**Phone:** the card wraps: legend drops under the ring (`.k-ringset` flex-wrap); ring keeps 112.

**Idle loop:** the accent arc breathes (`data-k-loop data-k-breathe="pulse"` on ring 1).

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-fcard" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">This week</p><p class="k-fcard__meta">Mon – Sun</p></div>
 <div class="k-ringset">
 <figure class="k-ring" data-reveal>
 <svg class="k-ring__svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
 <circle class="k-ring__track" cx="60" cy="60" r="54"/><circle class="k-ring__arc" cx="60" cy="60" r="54" pathLength="100" style="--p:72" data-k-loop data-k-breathe="pulse"/>
 <circle class="k-ring__track" cx="60" cy="60" r="41"/><circle class="k-ring__arc k-ring__arc--2" cx="60" cy="60" r="41" pathLength="100" style="--p:75"/>
 </svg>
 <figcaption class="k-ring__centre"><span class="k-ffig">72%</span><span class="k-ring__cap">of goal</span></figcaption>
 </figure>
 <ul class="k-flegend" data-reveal>
 <li class="k-flegend__item"><span class="k-flegend__dot"></span><span class="k-flegend__label">Active minutes</span><span class="k-flegend__value">108 / 150</span></li>
 <li class="k-flegend__item"><span class="k-flegend__dot" style="--c:var(--g-3)"></span><span class="k-flegend__label">Sessions</span><span class="k-flegend__value">3 / 4</span></li>
 </ul>
 </div>
</div></div>
```

## 2 Bar chart with one highlight
**Classes:** `.k-bars` (`--n` columns) > `.k-bars__col` (`.is-hi` on the ONE highlight) > `.k-bars__plot` > `.k-bars__fill`; `.k-bars__val` (value label, only in the highlight) and `.k-bars__x` (axis label); optional `.k-bars__goal` (dashed guide + label)

**Variables:** `--v` (0–100, share of the chart's max) on fill and value label; `--goal` (0–100) on the guide; height `--kf-chart-h` (112, derived); quiet bars `--kf-quiet`, highlight `--kf-accent`.

**When:** a trend over time or a comparison of a few periods where ONE point matters (best day, this month, the change after a step).

**Counts:** few (3–4 bars): wider bars, same gap · normal: 5–8 (a week, half a year) · many (> 12): switch to the metric tile's sparkline or a line – thin bars turn into texture. Exactly one `.is-hi`; never label every bar.

**Phone:** columns shrink with the card (minmax 0); axis labels stay one letter / short; at < 5 px bar width use the sparkline.

**Idle loop:** the highlighted bar breathes (`data-k-breathe="pulse"` + `data-k-loop` on its fill).

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-fcard" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Minutes trained</p><p class="k-fcard__meta">This week</p></div>
 <div class="k-bars" style="--n:7">
 <div class="k-bars__col" data-reveal><div class="k-bars__plot"><span class="k-bars__fill" style="--v:44"></span></div><span class="k-bars__x">M</span></div>
 <div class="k-bars__col" data-reveal><div class="k-bars__plot"><span class="k-bars__fill" style="--v:55"></span></div><span class="k-bars__x">T</span></div>
 <div class="k-bars__col" data-reveal><div class="k-bars__plot"><span class="k-bars__fill" style="--v:22"></span></div><span class="k-bars__x">W</span></div>
 <div class="k-bars__col is-hi" data-reveal><div class="k-bars__plot"><span class="k-bars__val" style="--v:76">42 min</span><span class="k-bars__fill" style="--v:76" data-k-loop data-k-breathe="pulse"></span></div><span class="k-bars__x">T</span></div>
 <div class="k-bars__col" data-reveal><div class="k-bars__plot"><span class="k-bars__fill" style="--v:51"></span></div><span class="k-bars__x">F</span></div>
 <div class="k-bars__col" data-reveal><div class="k-bars__plot"><span class="k-bars__fill" style="--v:65"></span></div><span class="k-bars__x">S</span></div>
 <div class="k-bars__col" data-reveal><div class="k-bars__plot"><span class="k-bars__fill" style="--v:9"></span></div><span class="k-bars__x">S</span></div>
 <span class="k-bars__goal" style="--goal:55" data-reveal><span>Goal</span></span>
 </div>
</div></div>
```

## 3 Week calendar / streak heatmap
**Classes:** `.k-heat` > `.k-heat__week` rows (first row may hold `.k-heat__d` day initials) > `.k-heat__c` cells; `.k-heat__legend`; foot row `.k-fcard__foot` with `.k-fcard__note`

**Variables:** `data-l="0–3"` on a cell (0 = track, 1 = 35 %, 2 = 65 %, 3 = full of ONE hue); hue `--kf-hue` (default `--g-2`); `.is-today` (accent ring in the ground colour), `.is-future` (outline only).

**When:** a schedule, a habit, attendance, practice days, opening days – anything that happens on days.

**Counts:** few: one week row = week calendar · normal: 4–6 weeks (a streak) · many: up to 12 weeks still; a year → summarise in a metric tile. Always 7 columns; the week starts on the user's locale day.

**Phone:** cells are square and scale with the width; 7 columns never wrap; below 768 rows marked `.is-old` hide (show the last 2 weeks; the note keeps the streak count).

**Idle loop:** today's cell breathes.

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-fcard k-fcard--sm" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Spanish practice</p><p class="k-fcard__meta">4 weeks</p></div>
 <div class="k-heat" aria-label="Practice days, last four weeks">
 <div class="k-heat__week" data-reveal><span class="k-heat__d">M</span><span class="k-heat__d">T</span><span class="k-heat__d">W</span><span class="k-heat__d">T</span><span class="k-heat__d">F</span><span class="k-heat__d">S</span><span class="k-heat__d">S</span></div>
 <div class="k-heat__week is-old" data-reveal><i class="k-heat__c" data-l="1"></i><i class="k-heat__c"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c"></i><i class="k-heat__c"></i><i class="k-heat__c" data-l="1"></i></div>
 <div class="k-heat__week is-old" data-reveal><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c"></i></div>
 <div class="k-heat__week" data-reveal><i class="k-heat__c" data-l="1"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="3"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="1"></i></div>
 <div class="k-heat__week" data-reveal><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="3"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c is-today" data-l="3" data-k-loop data-k-breathe="pulse"></i><i class="k-heat__c is-future"></i><i class="k-heat__c is-future"></i></div>
 </div>
 <div class="k-fcard__foot" data-reveal><p class="k-fcard__note"><b>12 days</b> in a row</p><span class="k-heat__legend">Less<i class="k-heat__c"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c" data-l="2"></i><i class="k-heat__c" data-l="3"></i>More</span></div>
</div></div>
```

## 4 Timer / dial
**Classes:** `.k-fcard.k-timer` > `.k-timer__dial` (svg `.k-timer__track` + `.k-timer__arc`, `.k-timer__centre` with `.k-timer__time` + `.k-timer__unit`) + `.k-timer__sets` (`.k-timer__set` text + `.k-timer__pips` of `<i>` with `.is-done` / `.is-now`)

**Variables:** `--p` (0–100) on the arc (drawn inside a 270° window, gap at the bottom); `--n` pips; dial `--kf-dial-d` (144, derived); time in the head face at `--fs-h2`, tabular figures.

**When:** a workout, an interval, a session, a cooking step, a countdown – content with a running time and rounds.

**Counts:** sets 2–6 as pips; > 6 → "Set 7 of 12" text alone, no pips.

**Phone:** dial keeps 144; the card is 280 (`--sm`) and fits a 390 screen.

**Idle loop:** `data-k-count` on the time counts it down once a second while visible, wraps to its start; reduced motion: still.

```html
<div class="k-stage k-mini k-on-dark" data-grafik style="background:var(--dark);min-height:0;display:grid;place-items:center"><div class="k-fcard k-fcard--sm k-timer" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Plank hold</p><p class="k-fcard__meta">Core</p></div>
 <div class="k-timer__dial" data-reveal>
 <svg class="k-timer__svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle class="k-timer__track" cx="60" cy="60" r="54" pathLength="100"/><circle class="k-timer__arc" cx="60" cy="60" r="54" pathLength="100" style="--p:60"/></svg>
 <div class="k-timer__centre"><span class="k-timer__time" role="timer" data-k-loop data-k-count>00:48</span><span class="k-timer__unit">left in this set</span></div>
 </div>
 <div class="k-timer__sets" data-reveal><p class="k-timer__set">Set 2 of 4</p><span class="k-timer__pips" style="--n:4" aria-hidden="true"><i class="is-done"></i><i class="is-now"></i><i></i><i></i></span></div>
 <p class="k-fcard__note" data-reveal>Next: rest 30 s</p>
</div></div>
```

## 5 Route / map line
**Classes:** `.k-fcard.k-fcard--flush` > `.k-route__map` (svg: `.k-route__park`, `.k-route__road`, `.k-route__line`, two `.k-route__runner` paths (bead + `--core`), `.k-route__start`, `.k-route__end`) + `.k-fcard__body` with head and `.k-route__chips` of `.k-fchip`

**Variables:** the route `d` is the content – draw it in the 320 × 160 viewBox, line + runners share it with `pathLength="100"`; ground `--kf-soft`, roads `--kf-raised`, line `--kf-accent`.

**When:** a run, ride, walk, delivery, a visit route, a trip – anything that moves through a place.

**Counts:** 1 route per map; 2–3 fact chips (distance, pace, time); more facts → a metric tile beside it.

**Phone:** the map keeps 2:1 and scales; chips wrap.

**Idle loop:** a dot travels the line (stroke-dash runner on the svg's `.is-live`), 8 s, fades at the ends.

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-fcard k-fcard--flush" data-k-play>
 <div class="k-route__map" data-reveal>
 <svg class="k-route__svg" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" data-k-loop>
 <rect class="k-route__park" x="138" y="96" width="76" height="44" rx="6"/>
 <path class="k-route__road" d="M0 34H320M92 0V160M0 140L320 108M236 0L256 160"/>
 <path class="k-route__line" pathLength="100" d="M36 118C60 118 74 82 104 72S160 58 182 76S226 122 254 96S276 50 290 40"/>
 <path class="k-route__runner" pathLength="100" d="M36 118C60 118 74 82 104 72S160 58 182 76S226 122 254 96S276 50 290 40"/>
 <path class="k-route__runner k-route__runner--core" pathLength="100" d="M36 118C60 118 74 82 104 72S160 58 182 76S226 122 254 96S276 50 290 40"/>
 <circle class="k-route__start" cx="36" cy="118" r="5"/><circle class="k-route__end" cx="290" cy="40" r="5"/>
 </svg>
 </div>
 <div class="k-fcard__body">
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Morning run</p><p class="k-fcard__meta">Saturday</p></div>
 <div class="k-route__chips" data-reveal><span class="k-fchip">Distance <b>5.2 km</b></span><span class="k-fchip">Pace <b>5:41 /km</b></span><span class="k-fchip">Time <b>29:34</b></span></div>
 </div>
</div></div>
```

## 6 App feature – a panel, never a device
**No device frames (phone, tablet, browser chrome): show the product UI as panels.** An app feature is the REAL component (ring, heatmap, checklist, feed …) in `.k-pane` with a `--pad` body (`docs/native.md` §1), or the cards straight on the stage. No status bar (9:41), notch, island, home bar, bezel, address bar or window dots. Why: device mock-ups read as cheap stock art and pull the eye away from the product; the checker reports them (GR1, no escape).

```html
 <div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-pane" data-k-play style="--kn-pane-w:var(--mock-w-sm)">
 <div class="k-pane__body k-pane__body--pad">
 <div class="k-fcard" data-reveal>
 <div class="k-fcard__head"><p class="k-fcard__title">Today</p><p class="k-fcard__meta">3 of 4</p></div>
 <div class="k-ringset">
 <figure class="k-ring">
 <svg class="k-ring__svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle class="k-ring__track" cx="60" cy="60" r="54"/><circle class="k-ring__arc" cx="60" cy="60" r="54" pathLength="100" style="--p:75" data-k-loop data-k-breathe="pulse"/></svg>
 <figcaption class="k-ring__centre"><span class="k-ffig">3 / 4</span><span class="k-ring__cap">sessions</span></figcaption>
 </figure>
 </div>
 </div>
 <div class="k-fcard" data-reveal>
 <div class="k-fcard__head"><p class="k-fcard__title">This week</p><p class="k-fcard__meta">3 of 7</p></div>
 <div class="k-heat"><div class="k-heat__week"><i class="k-heat__c" data-l="2"></i><i class="k-heat__c"></i><i class="k-heat__c" data-l="3"></i><i class="k-heat__c" data-l="1"></i><i class="k-heat__c is-future"></i><i class="k-heat__c is-future"></i><i class="k-heat__c is-future"></i></div></div>
 </div>
 </div>
</div></div>
```

## 7 Media player with chapters
**Classes:** `.k-fcard.k-fcard--flush` > `.k-player__screen` (`img.k-player__poster` first, `.k-player__play` glass button, `.k-player__badge` duration) + `.k-fcard__body` with `.k-player__track` of `.k-player__seg` (`.is-done`, `.is-now`) and `.k-player__now` (`.k-player__chapter` + `.k-player__time`)

**Variables:** `--w` (chapter length, relative) and `--f` (0–100, played share of the current chapter) on segments; `--poster-focus` (object-position of the poster, default `50% 35%`). Play button and badge on shade 60 % (white text ≥ 4.5:1 on light art and on any photo).

**Poster (required):** the screen always shows a REAL frame or photo that matches the subject – `<img class="k-player__poster" src="…" width="…" height="…" alt="" decoding="async">` as the screen's first child, WebP cut to the slot (16:9, about 2× the rendered width, e.g. 960 × 540). Use the user's own video still or a photo of the same subject (a workout → a person training or being coached; a cooking lesson → hands at the stove). The art slot underneath (`k-art` `data-art="verlauf"`) is only the fallback while the image loads; a `--shade` scrim keeps play button and badge readable in light and dark mode; the photo is never tinted or inverted. Never ship a gradient-only player: the checker reports it (craft k). No fitting photo → ask for one or choose another format (timer, ring, checklist), never an unrelated photo.

**When:** a course, a lesson, a video, a webinar, a podcast episode with parts.

**Counts:** 2–8 chapters (segment gaps are the ticks); > 8 → no ticks, one track + chapter title.

**Phone:** 16:9 screen scales; the chapter line truncates the sub line, never the title.

**Idle loop:** none on the poster – a photo never drifts; the art slot's light field only runs while the poster loads.

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-fcard k-fcard--flush" data-k-play>
 <div class="k-player__screen k-art" data-art="verlauf" data-tone="2" data-reveal>
 <img class="k-player__poster" src="images/poster-960/guided-movement-in-a-bright-clinic.webp" width="960" height="540" alt="" loading="lazy" decoding="async">
 <span class="k-player__play"><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 1.8v8.4a.6.6 0 0 0.9.5l6.6-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z"/></svg>Play</span>
 <span class="k-player__badge">12:40</span>
 </div>
 <div class="k-fcard__body">
 <div class="k-player__track" data-reveal aria-hidden="true"><span class="k-player__seg is-done" style="--w:3"></span><span class="k-player__seg is-now" style="--w:4;--f:40"></span><span class="k-player__seg" style="--w:3"></span><span class="k-player__seg" style="--w:2"></span></div>
 <div class="k-player__now" data-reveal><p class="k-player__chapter">Box breathing<span>Chapter 2 of 4 · Breathing basics</span></p><span class="k-player__time">03:10</span></div>
 </div>
</div></div>
```

## 8 Before → after
**Classes:** `.k-ba` > `.k-ba__half--before` + `.k-ba__half--after` (each `.k-ba__label` + `.k-ffig` + note/delta) + `.k-ba__line` + `.k-ba__handle`

**Variables:** before = `--kf-soft` ground + muted text, after = raised + full text; the change as `.k-delta` (`--kf-up`); handle `--kf-handle` (24).

**When:** a transformation, a fix, an improvement, a redesign, a cleanup – the same thing at two times.

**Counts:** exactly 2 states; 3+ states → bar chart or timeline (`k-feed`). One figure or 2–3 short lines per half, same slots on both sides.

**Phone:** stays side by side down to 280 (the card is `--mock-w` with max-width 100 %).

**Idle loop:** the handle nudges ±4 px sideways (`translate`, never the reveal's `transform`).

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-ba" data-k-play>
 <div class="k-ba__half k-ba__half--before" data-reveal><p class="k-ba__label">Before</p><p class="k-ffig">74 <small>bpm</small></p><p class="k-fcard__note">Resting pulse · week 1</p></div>
 <div class="k-ba__half k-ba__half--after" data-reveal><p class="k-ba__label">After</p><p class="k-ffig">62 <small>bpm</small></p><span class="k-delta">↓ 12 bpm · week 12</span></div>
 <span class="k-ba__line" aria-hidden="true" data-reveal></span>
 <span class="k-ba__handle" aria-hidden="true" data-reveal data-k-loop><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg></span>
</div></div>
```

## 9 Metric tile with sparkline
**Classes:** `.k-metrics` (grid) > `.k-fcard.k-metric` > `.k-metric__label`, `.k-metric__row` (`.k-ffig` + `.k-delta`), `svg.k-spark` (`.k-spark__area`, `.k-spark__line`, `.k-spark__end`)

**Variables:** the points are the content (120 × 32 viewBox); the end dot is the accent in ONE tile, `.k-spark__end--quiet` in the others; `.k-delta--down` for a fall that is not good news.

**When:** a result, a KPI, a health value, a trend summary – a figure that changed over time.

**Counts:** 1–3 tiles in `.k-metrics`; 4+ figures → the page's `k-stats` or `k-stattiles` (≤ 4 big figures per section).

**Phone:** tiles wrap to one column below 2 × 140.

**Idle loop:** the accent end dot breathes.

```html
<div class="k-stage k-mini" data-grafik style="min-height:0;display:grid;place-items:center"><div class="k-metrics" data-k-play>
 <div class="k-fcard k-metric" data-reveal>
 <p class="k-metric__label">Average sleep</p>
 <div class="k-metric__row"><p class="k-ffig">7 h 12</p><span class="k-delta">↑ 38 min</span></div>
 <svg class="k-spark" viewBox="0 0 120 32" aria-hidden="true" focusable="false"><path class="k-spark__area" d="M2 26L18 22L34 24L50 17L66 19L82 12L98 14L116 7V32H2Z"/><path class="k-spark__line" d="M2 26L18 22L34 24L50 17L66 19L82 12L98 14L116 7"/><circle class="k-spark__end" cx="116" cy="7" r="3" data-k-loop data-k-breathe="pulse"/></svg>
 </div>
 <div class="k-fcard k-metric" data-reveal>
 <p class="k-metric__label">Steps per day</p>
 <div class="k-metric__row"><p class="k-ffig">8,240</p><span class="k-delta">↑ 6%</span></div>
 <svg class="k-spark" viewBox="0 0 120 32" aria-hidden="true" focusable="false"><path class="k-spark__area" d="M2 20L18 24L34 18L50 21L66 15L82 17L98 11L116 13V32H2Z"/><path class="k-spark__line" d="M2 20L18 24L34 18L50 21L66 15L82 17L98 11L116 13"/><circle class="k-spark__end k-spark__end--quiet" cx="116" cy="13" r="3"/></svg>
 </div>
</div></div>
```

## 10 Avatar stack
**Classes:** `.k-avrow` > `ul.k-avstack` > `li.k-avstack__item` (initials) … `li.k-avstack__item--more` ("+n"); optional `.k-avstack__live` dot

**Variables:** size `--kf-av` (28); ring = `--kf-av-ring` (the ground: `--k-card` on a stage, the card inside `.k-fcard`); tints cycle `--g-1/3/4/6/5` at 24 % on the raised surface.

**When:** a community, a team, a class, attendees, reviewers – "people are in this" without photos.

**Counts:** show 3–6 initials + "+n" (n = the real rest); never invent a count. Photos: only the user's (R9).

**Phone:** same size; the note wraps under the stack.

**Idle loop:** the live dot breathes.

```html
<div class="k-stage k-mini k-on-dark" data-grafik style="background:var(--dark);min-height:0;display:grid;place-items:center"><div class="k-fcard k-fcard--sm" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Saturday group class</p><p class="k-fcard__meta">9:00</p></div>
 <div class="k-avrow">
 <ul class="k-avstack" aria-label="23 people joined">
 <li class="k-avstack__item" data-reveal>AM<span class="k-avstack__live" data-k-loop data-k-breathe="pulse"></span></li>
 <li class="k-avstack__item" data-reveal>JK</li>
 <li class="k-avstack__item" data-reveal>LR</li>
 <li class="k-avstack__item" data-reveal>SB</li>
 <li class="k-avstack__item" data-reveal>TO</li>
 <li class="k-avstack__item k-avstack__item--more" data-reveal>+18</li>
 </ul>
 </div>
 <p class="k-fcard__note" data-reveal><b>23 joined</b> · 4 spots left</p>
</div></div>
```

## Do / Don't
- Do: pick the format by what the content IS, then fill it with the brief's real values (minutes, days, names). The style never changes between formats.
- Do: one accent per scene – the highlighted bar, ring 1, today's cell, the current chapter, the route line, the one end dot.
- Do: an element flush with a container edge has radius 0 on that edge (bar foot on the axis, map and poster at the card top, halves in the before/after frame); the container clips.
- Do: mono only for ids and times (chapter time, durations); labels, figures and measures in the text/head face with tabular figures.
- Don't: use the same format for most graphics of a page (> half of ≥ 3 graphics → finding, GRAPHICS §G.9 c).
- Don't: draw a chart without values from the brief, a ring without a goal, an avatar count that is not real.
- Don't: sp, bounce or count up on entrance – the entrance is the ONE rise-out-of-blur; loops are quiet.

## Map with place names (`.k-route__label`)
A location map needs 2–4 names, or it reads as a diagram: streets and areas quiet (`--street`), the destination as a raised chip (`--place`). Labels sit inside `.k-route__map`, positioned by `--x`/`--y` in % of the map (the viewBox is 2:1 like the box); keep them within 8–92 %. Under the card: one quiet link "Plan your route" to the user's real map URL.
```html
<div class="k-route__map"><svg class="k-route__svg" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" data-k-loop>…roads, park, line, start, end…</svg>
 <p class="k-route__label k-route__label--street" style="--x:24;--y:16">Elm Street</p>
 <p class="k-route__label k-route__label--street" style="--x:36;--y:62">Park Lane</p>
 <p class="k-route__label k-route__label--place" style="--x:80;--y:30">Your practice</p>
</div>
```
