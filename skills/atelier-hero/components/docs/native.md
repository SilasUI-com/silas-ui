# native – depict the product's native UI (mini scale)

## Decision step (link this from the graphics recipes and the build guide)
Before drawing any graphic, answer three questions in a `` comment:
1. **What does the visitor need to SEE?** The product at work, or the real thing the section talks about (a call, a document, a settings screen, a route, a room) – not a summary of it.
2. **What is its native form?** The shape it has in real life: a meeting tool is a call window plus the notes it writes; a security promise is the admin's permission panel, region picker and audit log; a finance tool is a list of invoices.
3. **Draw that form with the kit, in the style.** Same surfaces, radii, type roles, ONE entrance, one idle loop – only WHAT is drawn changes.

**Text rows only when the native form IS a list** (invoices, a log, an inbox). Why: the source draws list cards because finance work *is* lists; copying the list card for every product turns every graphic into a text-heavy table and hides the product. The principle to copy is "show your product's native UI", not "show a list".

CSS, JS (speaker rotation only). Builds on: the object surface `.k-fcard` and the role variables `--kf-raised`, `--kf-accent`, `--kf-track`, `--kf-quiet`, `--kf-soft`, `--kf-edge`, `--kf-shadow`, `--kf-up`. Evidence: style values = measured mock values (GRAPHICS §1, §G.5–G.5c); the native forms themselves are derived.

## Shared rules
| Class / variable | What |
|---|---|
| `--kn-hi` | the ONE highlighted line/row: accent 10 % (dark 18 %) on the raised surface |
| `--kn-accent-text` | accent as text (tags): `--accent-text` / `--accent-on-dark` – AA on both grounds |
| `--kn-on` | an ON switch that is not the look-here item = ink (white on dark), so only one accent stays per scene |
| `--kn-row-line` | row dividers: `--row-line` on light, `--dline` on dark (graphics lines rule) |
| `--kn-glass` | name tags + caption bar over video (shade 55 %, dark 70 %) |
| `--kn-call` | the call / panel body ground (one soft step under the raised surface; `--dark` on dark) |
| `.k-on-dark` | swaps all of the above; every primitive follows the ground it sits on |

Each graphic: `.k-stage.k-mini` with `data-grafik`, `data-k-play` on the root, `data-reveal` on each part (one entrance), ONE idle loop (`data-k-loop` + the primitive's own loop or `data-k-breathe`). Mono only for ids and times (call timer, region id, notice time). Flush children get radius 0 on the flush edge (browser body, doc marker). Spans, not buttons: these are pictures of controls (checker B1).

## When to use (content → native form)
| Content | Native form |
|---|---|
| meetings, calls, interviews, coaching | call window `k-call` (tiles + speaking ring + `k-caption-bar` + `k-callbar`), often beside the notes doc |
| notes, docs, writing, collaboration | `k-doc` with one highlighted decision, `k-cursor` for live editing |
| voice, podcast, audio messages | `k-wave-row` |
| a web app / SaaS screen | `k-pane` holding the real parts (never a browser or phone frame) |
| alerts, reminders, "it tells you" | `k-notice` |
| security, privacy, compliance, trust | `k-perm`, `k-region`, audit `k-feed`, `k-settings` (section below) |
| configuration, preferences | `k-settings` / `k-toggle-row` |
| records, invoices, a log | list card `k-mockcard` + `k-mrow` (docs/graphic.md) – here the list IS the native form |
| goals, trends, routes, media | format family (docs/format.md) |

## 1 App panel (the product UI without a device)
**No device frames (phone, tablet, browser chrome): show the product UI as panels.** No address bar, window dots, status bar (9:41), notch or home bar – the checker reports them (GR1, no escape). Why: device mock-ups read as cheap stock art; the panel keeps the eye on the product.
**Classes:** `.k-pane` > `.k-pane__body` (`--white` raised ground, `--split` two columns, `--pad` cards with their own edge and an 8 px gap).
**Variables:** `--kn-pane-w` (max width; default `--mock-w` + `--mock-w-sm` = 620). `__body--pad` keeps a card's own edge on the soft body; `--split` gets the raised ground so the soft call pane reads as its own surface. Neutral: no logo, no product name in a fake title bar.
**When:** the product is an app and the scene shows a screen someone works. For an app with a sidebar use `k-window` (docs/appshell.md) – without window dots on marketing pages.
**Phone:** container query on the panel: below 560 px a `--split` body stacks (second part under the first, divider moves to the top). A `.k-fcard` directly in the body turns flush (no shadow, no radius).
**Idle loop:** whatever the body holds (caret, cursor, speaking ring).
```html
<div class="k-pane" data-k-play>
 <div class="k-pane__body k-pane__body--white"></div>
</div>
```

## 2 Video call: tiles, speaking ring, tile grid, control bar
**Classes:** `.k-call` (ground; `--card` = standalone rounded object on a stage; + `__head` with `__title`, `__live`, `__time`) · `.k-vgrid` (2×2) / `.k-vgrid--1-3` (speaker large, three small) · `.k-vtile` (`figure`: `__av` with the person's photo, `figcaption.__tag` with `svg.__mic`; `.is-muted` on the tag, `.is-speaking` on the tile) · `.k-callbar` > `.k-callbtn` (`.is-off` = inverted, `--leave` = the only red).
**Variables:** `--c` per tile (categorical hue; default cycles `--g-1`, `--g-3`, `--g-6`, `--g-4`) → ONE soft linear gradient per tile, never blobs (craft rule); `--kn-av` avatar size (40, small tiles 28); `--kn-btn` button size (32).
**Rules:** the speaking ring is the call's one accent (inset ring + avatar ring + halo). Red only for "leave" – a red mic or camera reads as an error. Live dot = success (connected). Avatars show the person's photo (`<img>` in `__av`), never initials or icons: with the user's photos, or the kit's demo portraits in demos.
**When:** meetings, calls, interviews, classes, coaching, support calls.
**Counts:** 1–2 people → `--1-3` with only the large tile + one small; 3–4 → 2×2 or 1 + 3; more → 1 + 3 with the last small tile "+5" as initials.
**Phone:** the grid keeps two columns; name tags ellipsis; the call bar keeps all buttons (5 × 32 + gaps fits 280).
**Idle loop:** halo breathes out of the speaker's avatar (`data-k-loop` on `.k-vgrid`). `data-k-speak="3200"` on the grid passes the ring around – only when no caption bar names the speaker.
```html
<div class="k-call k-call--card" data-k-play>
 <div class="k-call__head" data-reveal><p class="k-call__title">Design review</p><span class="k-call__live">Live</span><span class="k-call__time">24:08</span></div>
 <div class="k-vgrid k-vgrid--1-3" data-k-loop>
 <figure class="k-vtile is-speaking" data-reveal><span class="k-vtile__av"><img src="images/avatar-128/approachable-product-manager-in-morning-light.webp" alt="" width="128" height="128" loading="lazy"></span><figcaption class="k-vtile__tag"><svg class="k-vtile__mic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg>Ava</figcaption></figure>
 <figure class="k-vtile" data-reveal><span class="k-vtile__av"><img src="images/avatar-128/calm-portrait-in-cool-window-light.webp" alt="" width="128" height="128" loading="lazy"></span><figcaption class="k-vtile__tag"><svg class="k-vtile__mic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg>Tom</figcaption></figure>
 <figure class="k-vtile" data-reveal><span class="k-vtile__av"><img src="images/avatar-128/creative-founder-by-the-atelier-window.webp" alt="" width="128" height="128" loading="lazy"></span><figcaption class="k-vtile__tag is-muted"><svg class="k-vtile__mic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19v3"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M16.95 16.95A7 7 0 0 1 5 12v-2"/><path d="M18.89 13.23A7 7 0 0 0 19 12v-2"/><path d="m2 2 20 20"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/></svg>Rin</figcaption></figure>
 <figure class="k-vtile" data-reveal><span class="k-vtile__av"><img src="images/avatar-128/small-business-owner-in-a-sunlit-passage.webp" alt="" width="128" height="128" loading="lazy"></span><figcaption class="k-vtile__tag is-muted"><svg class="k-vtile__mic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19v3"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M16.95 16.95A7 7 0 0 1 5 12v-2"/><path d="M18.89 13.23A7 7 0 0 0 19 12v-2"/><path d="m2 2 20 20"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/></svg>Eli</figcaption></figure>
 </div>
 <div class="k-callbar" data-reveal><span class="k-callbtn" aria-label="Microphone on"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg></span><span class="k-callbtn is-off" aria-label="Camera off"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m16 13 5.223 3.482a.5.5 0 0 0.777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg></span><span class="k-callbtn" aria-label="Share screen"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 10 3-3 3 3"/><path d="M12 13V7"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/></svg></span><span class="k-callbtn" aria-label="Captions on"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="14" x="3" y="5" rx="2" ry="2"/><path d="M7 15h4M15 15h2M7 11h2M13 11h4"/></svg></span><span class="k-callbtn k-callbtn--leave" aria-label="Leave call"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></svg></span></div>
</div>
```

## 3 Live caption bar
**Classes:** `.k-caption-bar` > `__who` (speaker) + `__text` (one line, `data-k-loop data-k-breathe="caret"` = typing caret).
**Rules:** one short line (≤ 19 characters, the mock chip band – checker FP1), it is the live end of a sentence, not a paragraph. In a call it sits UNDER the tiles as its own row – never over a name tag (no text over text). Glass on light, `--dark-chip` + hairline on dark.
**When:** captions, transcription, live translation, voice input.
**Phone:** the text clips at the right edge; keep it short instead of shrinking.
```html
<div class="k-caption-bar" data-reveal><span class="k-caption-bar__who">Mara</span><span class="k-caption-bar__text" data-k-loop data-k-breathe="caret">lock the beta, 12th</span></div>
```

## 4 Waveform
**Classes:** `svg.k-wave` (viewBox 112 × 32, `preserveAspectRatio="none"`) > one `<rect>` per bar, 4 apart, width 2.4, height = value × 0.32 (min 4), centred (`y = (32 − h) / 2`); `.is-played` = accent · `.k-wave-row` (`__play` round button · wave · `__time` mono).
**Why an svg:** the bars are data with deliberately unequal heights; as HTML items the checker reads them as a row that should be equal (G1).
**Variables:** `--kn-wave-h` (32). 20–32 bars; vary heights unevenly (speech is irregular), played part from the left.
**When:** voice notes, podcasts, call recordings, audio transcription.
**Phone:** the svg stretches with the row; below ~20 px per 10 bars use fewer bars, never drop the time.
**Idle loop:** bars breathe gently (`data-k-loop` on `.k-wave`, three phase groups).
```html
<div class="k-wave-row" data-reveal><span class="k-wave-row__play" aria-label="Play">…play svg…</span><svg class="k-wave" viewBox="0 0 112 32" preserveAspectRatio="none" data-k-loop aria-hidden="true" focusable="false"><rect class="is-played" x="0.8" y="11.2" width="2.4" height="9.6" rx="1.2"/><rect class="is-played" x="4.8" y="7.7" width="2.4" height="16.6" rx="1.2"/><rect class="is-played" x="8.8" y="4.2" width="2.4" height="23.7" rx="1.2"/><rect class="is-played" x="12.8" y="8.7" width="2.4" height="14.7" rx="1.2"/><rect class="is-played" x="16.8" y="1.9" width="2.4" height="28.2" rx="1.2"/><rect class="is-played" x="20.8" y="6.1" width="2.4" height="19.8" rx="1.2"/><rect class="is-played" x="24.8" y="9.6" width="2.4" height="12.8" rx="1.2"/><rect class="is-played" x="28.8" y="4.8" width="2.4" height="22.4" rx="1.2"/><rect class="is-played" x="32.8" y="0.7" width="2.4" height="30.7" rx="1.2"/><rect class="is-played" x="36.8" y="6.7" width="2.4" height="18.6" rx="1.2"/><rect class="is-played" x="40.8" y="10.6" width="2.4" height="10.9" rx="1.2"/><rect class="is-played" x="44.8" y="5.4" width="2.4" height="21.1" rx="1.2"/><rect class="is-played" x="48.8" y="3.2" width="2.4" height="25.6" rx="1.2"/><rect class="is-played" x="52.8" y="8.3" width="2.4" height="15.4" rx="1.2"/><rect x="56.8" y="11.5" width="2.4" height="9" rx="1.2"/><rect x="60.8" y="7.3" width="2.4" height="17.3" rx="1.2"/><rect x="64.8" y="4.5" width="2.4" height="23" rx="1.2"/><rect x="68.8" y="8.9" width="2.4" height="14.1" rx="1.2"/><rect x="72.8" y="2.2" width="2.4" height="27.5" rx="1.2"/><rect x="76.8" y="6.4" width="2.4" height="19.2" rx="1.2"/><rect x="80.8" y="9.9" width="2.4" height="12.2" rx="1.2"/><rect x="84.8" y="5.8" width="2.4" height="20.5" rx="1.2"/><rect x="88.8" y="8" width="2.4" height="16" rx="1.2"/><rect x="92.8" y="11.2" width="2.4" height="9.6" rx="1.2"/><rect x="96.8" y="8.7" width="2.4" height="14.7" rx="1.2"/><rect x="100.8" y="5.1" width="2.4" height="21.8" rx="1.2"/><rect x="104.8" y="10.2" width="2.4" height="11.5" rx="1.2"/><rect x="108.8" y="12.2" width="2.4" height="7.7" rx="1.2"/></svg><span class="k-wave-row__time">0:42</span></div>
```

## 5 Document with a highlighted line
**Classes:** on a format card: `.k-fcard.k-doc` > `__head` (`__title` + `.k-fcard__meta`), `__h` (small heading), `__text` (real line, `<b>` for a figure), `__line` (skeleton, `--w` 0–100), `__mark` (highlighted decision: `__tag` + `__text` + optional `__pin`), `__todo` (`__box`, `__who`; `.is-done`).
**Rules:** real text in the focus (2–4 lines from the brief), skeleton lines only as background around it (≤ 3, `--kf-track`) – never a doc made of grey bars. ONE `__mark` per doc: the line the section text talks about. The marker is flush on the left → radius 0 there. Action items only because notes really have them.
**When:** notes, docs, briefs, contracts, specs, AI summaries, writing tools.
**Phone:** the card keeps its width up to 100 %; lines wrap; the pin stays at the mark's right top.
**Idle loop:** a `k-cursor` drifting over the doc, or a caret on the line being typed.
```html
<div class="k-fcard k-doc" data-k-play>
 <div class="k-doc__head" data-reveal><p class="k-doc__title">Product sync</p><p class="k-fcard__meta">Thu 14 Aug · 4 people</p></div>
 <p class="k-doc__h" data-reveal>Discussed</p>
 <p class="k-doc__text" data-reveal>Beta feedback from <b>18 teams</b>, mostly on onboarding.</p>
 <span class="k-doc__line" style="--w:92" data-reveal></span>
 <span class="k-doc__line" style="--w:64" data-reveal></span>
 <div class="k-doc__mark" data-reveal><span class="k-doc__tag">Decision</span><p class="k-doc__text">Beta opens to 50 teams on 12 Sep.</p><span class="k-doc__pin" aria-label="Comment by Jun"><img src="images/avatar-128/calm-portrait-in-cool-window-light.webp" alt="" width="128" height="128" loading="lazy"></span></div>
 <p class="k-doc__h" data-reveal>Action items</p>
 <p class="k-doc__todo" data-reveal><span class="k-doc__box"></span>Draft the invite email<span class="k-doc__who">Lena</span></p>
 <p class="k-doc__todo is-done" data-reveal><span class="k-doc__box"></span>Share the recording<span class="k-doc__who">Sam</span></p>
 <span class="k-cursor" style="--x:58;--y:70" data-reveal data-k-loop><svg class="k-cursor__arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2.5 1.5v11.2l3.1-2.9 2.2 4.6 2-.9-2.2-4.5h4.3Z"/></svg><span class="k-cursor__flag">Lena</span></span>
</div>
```

## 6 Live cursor
**Classes:** `.k-cursor` (`style="--x;--y"` in % of the nearest positioned parent, `--c` person hue) > `svg.k-cursor__arrow` + `.k-cursor__flag` (name).
**Rules:** the hue is darkened 22 % toward `--shade` so white names stay readable; the flag's corner at the arrow tip is square. 1–2 cursors per object; never over the highlighted line's text.
**When:** collaboration, live editing, "your team works here", design/whiteboard tools.
**Phone:** keep one cursor; it moves with the object (percent placement).
**Idle loop:** drift (`data-k-loop` on the cursor; `translate`, so it never fights the entrance transform).
```html
<span class="k-cursor" style="--x:34;--y:44" data-reveal data-k-loop><svg class="k-cursor__arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2.5 1.5v11.2l3.1-2.9 2.2 4.6 2-.9-2.2-4.5h4.3Z"/></svg><span class="k-cursor__flag">Lena</span></span>
```

## 7 Notification card (light notice)
**Classes:** `.k-notice` > `__icon` (`.is-accent`) + `__body` (`__title`, `__text`) + `__time` (mono).
**Why not k-toast:** `k-toast` is the dark product toast for real pages. `k-notice` is the depicted notification in a graphic and follows the ground (raised + floating shadow on light, hairline on dark).
**When:** reminders, alerts, "you get told when …", AI results arriving. Show it as a satellite over the object it reports on (`k-nscene`, `data-pos="rt"`) – alone on a stage it fills too little (checker V2).
**Phone:** width `--mock-w-sm` up to 100 %; text wraps.
**Idle loop:** `data-k-loop data-k-breathe="float"` on the notice.
```html
<div class="k-notice" data-k-play data-k-loop data-k-breathe="float">
 <span class="k-notice__icon is-accent" data-reveal><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span>
 <div class="k-notice__body" data-reveal><p class="k-notice__title">Summary is ready</p><p class="k-notice__text">2 decisions · 4 action items</p></div>
 <time class="k-notice__time" data-reveal>09:58</time>
</div>
```

## 8 Toggle rows + switch
**Classes:** `.k-toggle-rows` > `.k-toggle-row` (`.is-hi` = the one highlighted) > `__text` (`__label`, `__desc`) + `.k-switch` (`.is-on`, `.is-accent`, `.is-locked`); put the state in `<span class="k-sr-only">On</span>`.
**Live switch (a real settings screen, not a graphic):** `<button class="k-switch" type="button" role="switch" aria-checked="true|false" aria-labelledby="<label id>">` inside the same `.k-toggle-row` (give the `__label` an id). Same look; `aria-checked` carries the state, flips it on click / Space / Enter and fires a bubbling `k-switch` event (`detail.on`) – the product saves it. OFF shows a hairline edge in `--k-text-3` so it stays visible on dark panels; `disabled` = locked by policy (opacity 0.4). Drawn `span.k-switch.is-on` stays for graphics only.
**Rules:** ON = ink (white on dark); only the look-here switch is `.is-accent` – otherwise every on-switch would be orange and the scene has five accents. The description says the consequence ("Required for all members"), not the feature name aga.
**When:** permissions, privacy, notifications, preferences, feature flags.
**Phone:** label + description wrap, switch stays right.
**Idle loop:** the accent switch pulses (`data-k-loop data-k-breathe="pulse"`).
```html
<div class="k-fcard" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Sign-in</p><p class="k-fcard__meta">Security</p></div>
 <div class="k-toggle-rows">
 <div class="k-toggle-row" data-reveal><div class="k-toggle-row__text"><p class="k-toggle-row__label">Single sign-on</p><p class="k-toggle-row__desc">Required for all members</p></div><span class="k-switch is-on"><span class="k-sr-only">On</span></span></div>
 <div class="k-toggle-row is-hi" data-reveal><div class="k-toggle-row__text"><p class="k-toggle-row__label">Two-step sign-in</p><p class="k-toggle-row__desc">Turned on just now</p></div><span class="k-switch is-on is-accent" data-k-loop data-k-breathe="pulse"><span class="k-sr-only">On</span></span></div>
 <div class="k-toggle-row" data-reveal><div class="k-toggle-row__text"><p class="k-toggle-row__label">Public share links</p><p class="k-toggle-row__desc">Off for guests</p></div><span class="k-switch"><span class="k-sr-only">Off</span></span></div>
 </div>
</div>
```

## 9 Role / permission panel
**Classes:** on a format card: `.k-fcard.k-perm` (`--cols` = number of roles) > `.k-perm__grid` (`role="table"`) > `.k-perm__row` (`--head`, `.is-hi`) > `__label` + `__role` / `__cell`. Cells hold `.k-tick` (allowed), `.k-tick--off` (dash), `.k-tick--accent`, or a mini `.k-switch`.
**Variables:** `--cols` (2–4), `--kn-perm-col` (52).
**Rules:** roles as columns, permissions as rows (how admin consoles really show it); ONE highlighted row = the permission the section talks about, with switches in it; the rest ticks. Foot names who changed it and when.
**When:** default proof visual for security / access / governance sections.
**Counts:** 2–4 roles; 3–6 permissions; more → show the 5 that matter, the rest under a fade.
**Phone:** 3 roles fit 280; 4 roles → shorten role names (one word) or drop the least important role, never shrink type.
**Idle loop:** the accent switch in the highlighted row pulses.
```html
<div class="k-fcard k-perm" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Roles and access</p><p class="k-fcard__meta">Workspace</p></div>
 <div class="k-perm__grid" role="table" aria-label="Permissions by role">
 <div class="k-perm__row k-perm__row--head" role="row" data-reveal><span class="k-perm__label" role="columnheader"><span class="k-sr-only">Permission</span></span><span class="k-perm__role" role="columnheader">Admin</span><span class="k-perm__role" role="columnheader">Member</span><span class="k-perm__role" role="columnheader">Guest</span></div>
 <div class="k-perm__row" role="row" data-reveal><span class="k-perm__label" role="rowheader">View notes</span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span></div>
 <div class="k-perm__row" role="row" data-reveal><span class="k-perm__label" role="rowheader">Edit notes</span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick k-tick--off" role="img" aria-label="Not allowed"></span></span></div>
 <div class="k-perm__row is-hi" role="row" data-reveal><span class="k-perm__label" role="rowheader">Export recordings</span><span class="k-perm__cell" role="cell"><span class="k-switch is-on is-accent" data-k-loop data-k-breathe="pulse"><span class="k-sr-only">On</span></span></span><span class="k-perm__cell" role="cell"><span class="k-switch"><span class="k-sr-only">Off</span></span></span><span class="k-perm__cell" role="cell"><span class="k-switch"><span class="k-sr-only">Off</span></span></span></div>
 <div class="k-perm__row" role="row" data-reveal><span class="k-perm__label" role="rowheader">Invite people</span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick k-tick--off" role="img" aria-label="Not allowed"></span></span></div>
 <div class="k-perm__row" role="row" data-reveal><span class="k-perm__label" role="rowheader">Manage billing</span><span class="k-perm__cell" role="cell"><span class="k-tick" role="img" aria-label="Allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick k-tick--off" role="img" aria-label="Not allowed"></span></span><span class="k-perm__cell" role="cell"><span class="k-tick k-tick--off" role="img" aria-label="Not allowed"></span></span></div>
 </div>
 <div class="k-fcard__foot" data-reveal><p class="k-fcard__note">Changed by <b>Mara O.</b></p><p class="k-fcard__meta">09:41</p></div>
</div>
```

## 10 Region picker
**Classes:** on a format card: `.k-fcard.k-region` > `.k-region__map` (`svg.k-region__dots` + `.k-region__pin` `style="--x;--y"`, `.is-on` + `__label`) and/or `.k-region__list` > `.k-region__opt` (`.is-on`: `__radio`, `__name`, `__code` mono id) + `.k-region__caption` (lock icon + where data stays).
**Map:** a coarse dot map (viewBox 352 × 124, one `<path>`; each run of dots is `M x y h len` drawn with `stroke-dasharray: 0 8` and round caps). Pin coordinates in %: EU (Frankfurt) 51 / 23, US East 26 / 23, Asia Pacific 83 / 55, Australia 85 / 80.
**Rules:** the caption states the fact plainly ("Data stays in the EU") – only if the brief says so. Map dots `--kf-quiet`, selected pin = the accent, other pins quiet.
**When:** data residency, hosting location, compliance by region, latency/edge.
**Phone:** use the `--sm` card; map + 2 options + caption; the third option drops.
**Idle loop:** the selected pin's ring pulses (`data-k-loop` on the p).
```html
<div class="k-fcard k-fcard--sm k-region" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Data region</p><p class="k-fcard__meta">All workspaces</p></div>
 <div class="k-region__map" data-reveal><svg class="k-region__dots" viewBox="0 0 352 124" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><path d="M28 12h72M172 12h8M204 12h112M20 20h96M156 20h32M204 20h128M28 28h80M156 28h168M36 36h64M156 36h160M44 44h48M164 44h24M204 44h104M52 52h24M156 52h48M220 52h72M68 60h8M156 60h56M236 60h32M292 60h0M76 68h16M164 68h48M244 68h8M292 68h8M84 76h24M172 76h32M292 76h0M84 84h32M180 84h24M92 92h24M180 92h16M284 92h24M92 100h16M188 100h0M276 100h40M92 108h8M284 108h32M92 116h0M300 116h0"/></svg><span class="k-region__pin" style="--x:26;--y:23"></span><span class="k-region__pin" style="--x:83;--y:55"></span><span class="k-region__pin is-on" style="--x:51;--y:23" data-k-loop><span class="k-region__label">Frankfurt</span></span></div>
 <div class="k-region__list"><div class="k-region__opt is-on" data-reveal><span class="k-region__radio"></span><span class="k-region__name">European Union</span><span class="k-region__code">eu-central-1</span></div><div class="k-region__opt" data-reveal><span class="k-region__radio"></span><span class="k-region__name">United States</span><span class="k-region__code">us-east-1</span></div></div>
 <p class="k-region__caption" data-reveal><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Data stays in the EU</p>
</div>
```

## 11 Settings card
**Classes:** on a format card: `.k-fcard.k-settings` > `.k-settings__group` (`__label`) holding `.k-toggle-row`s and `.k-settings__field` (`__flabel` + `__select` with a chevron).
**Rules:** 2 groups × 2 items is the sweet spot; one highlighted row. `__select` is a picture of a select – real forms use `.k-select`.
**When:** admin controls, retention, privacy defaults, notification settings.
**Phone:** fields keep label left / value right; long labels wrap.
**Idle loop:** the highlighted switch pulses.
```html
<div class="k-fcard k-settings" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Workspace settings</p><p class="k-fcard__meta">Admin</p></div>
 <div class="k-settings__group">
 <p class="k-settings__label" data-reveal>Recording</p>
 <div class="k-toggle-row" data-reveal><div class="k-toggle-row__text"><p class="k-toggle-row__label">Record calls</p><p class="k-toggle-row__desc">Everyone is told on join</p></div><span class="k-switch is-on"><span class="k-sr-only">On</span></span></div>
 <div class="k-settings__field" data-reveal><p class="k-settings__flabel">Keep recordings</p><span class="k-settings__select">90 days<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></span></div>
 </div>
 <div class="k-settings__group">
 <p class="k-settings__label" data-reveal>Access</p>
 <div class="k-toggle-row is-hi" data-reveal><div class="k-toggle-row__text"><p class="k-toggle-row__label">Guests can view notes</p><p class="k-toggle-row__desc">Read only, no export</p></div><span class="k-switch is-on is-accent" data-k-loop data-k-breathe="pulse"><span class="k-sr-only">On</span></span></div>
 </div>
</div>
```

## 12 Audit / activity log – use `k-feed`, no new component
Put a `.k-feed` in a `.k-fcard`: one item per event, title = what changed in plain words ("Export turned off for guests"), sub = who · where (mono only for an id such as `eu-central-1`), time right. Dot colours by meaning: `--accent` for the event the section talks about (with `data-k-loop data-k-breathe="pulse"`), `--success` for a protection switched on, default for neutral. 3–5 items; newest first. On dark `.k-on-dark` swaps the dot ring.
```html
<div class="k-fcard" data-k-play>
 <div class="k-fcard__head" data-reveal><p class="k-fcard__title">Audit log</p><p class="k-fcard__meta">Last 24 h</p></div>
 <ol class="k-feed">
 <li class="k-feed__item" data-reveal><span class="k-feed__dot k-feed__dot--accent" data-k-loop data-k-breathe="pulse"></span><div class="k-feed__body"><p class="k-feed__title">Export turned off for guests</p><p class="k-feed__sub">Mara O. · Roles and access</p></div><time class="k-feed__time" datetime="2026-08-14T09:41">09:41</time></li>
 <li class="k-feed__item" data-reveal><span class="k-feed__dot k-feed__dot--success"></span><div class="k-feed__body"><p class="k-feed__title">Two-step sign-in required</p><p class="k-feed__sub">Jun P. · Security</p></div><time class="k-feed__time" datetime="2026-08-14T08:15">08:15</time></li>
 <li class="k-feed__item" data-reveal><span class="k-feed__dot"></span><div class="k-feed__body"><p class="k-feed__title">Region set to EU</p><p class="k-feed__sub">eu-central-1</p></div><time class="k-feed__time" datetime="2026-08-13">Wed</time></li>
 </ol>
</div>
```

## Composition helper: main object + satellite
`.k-nscene` > `.k-nscene__inner` > `.k-nscene__main` + `.k-nscene__sat` (`data-pos="rt"` for top; default bottom). The satellite overlaps the main object's right edge by `--kn-overlap` (48) only – front windows are opaque, never text over text – and gets the floating shadow. Variables `--kn-main-w` (340), `--kn-sat-w` (280). Phone (scene < 640 px): the satellite drops below, same size.

## Composed scenes (demo)
- **Meeting-notes product:** `k-pane` with a `--split` body: `k-call` (2×2 tiles, speaking ring on the speaker, caption bar, call bar) | `k-doc` with the decision highlighted, a comment pin and a live cursor. Accent: the speaking ring and the decision marker belong to one story (what was said → what was decided); everything else quiet.
- **Security proof:** `k-nscene` with `k-perm` (the changed permission highlighted, its switch the accent) + `k-region` satellite (EU selected, "Data stays in the EU").

## Security / trust proof visuals
1. **Default proof visual = depicted admin UI:** permission panel `k-perm`, region picker `k-region`, audit feed `k-feed`, settings card `k-settings`. Why: a buyer trusts what they can see working – the control they will use – far more than a promise; it also shows the product instead of a generic badge wall.
2. **Checklists only as text, never as the card's visual.** A list of ticks ("Encrypted ✓ SSO ✓ …") is the section's copy, not its picture. Why: a tick list as a graphic is the text repeated in a box – it carries no new information and reads as the generic AI trust section.
3. **Certifications = the user's badge images** in the `.k-certs` slot (badge.md), never drawn seals; no files → no row (GRAPHICS §0.13).
4. **One fact per object, from the brief.** Region, retention period, roles – only what the brief states. Why: invented compliance facts are claims, not mock data (craft rule "mock data vs. invented facts").
5. **Quiet colours.** Green only for a protection that is really on (caption lock, success feed dot); red never as decoration. Why: status colours must mean states, or the eye stops trusting them.
6. **Dark trust band:** all four primitives work inside `.k-on-dark` (wide pages, "safe at scale" argument); the terminal in a dark trust card stays an option for technical audiences only.
