# Lists (list)

Checkmark, icon and key-value lists, steps and timelines for 3–8 stations, and the changelog. Marks always sit on the center of the first text line.

Load: tokens.css, brand file,,, (media frame in the feed),. Everything is also in the bundle `components.css` + `components.js`. Icons: `<svg class="k-icon" viewBox="0 0 24 24">` + paths from `icons/<name>.svg` (never draw your own).

## Checkmark list

When: scope of service, benefits in pricing and form cards.

```html
<ul class="k-list">
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Unlimited workflows and drafts</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Approvals and roles for the whole team</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Log of every action, kept for 90 days</li>
</ul>
```

## Icon list 2 × 4 (next to text)

When: feature list next to a preview. Icon 16 ink, label 14/500, optionally one muted line.

```html
<ul class="k-list k-list--icons k-list--grid">
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1.86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1.78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg></span><span class="k-list__text"><span class="k-list__label">Triggers</span><span class="k-list__desc">Email, form, schedule</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/></svg></span><span class="k-list__text"><span class="k-list__label">Models</span><span class="k-list__desc">freely selectable per step</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg></span><span class="k-list__text"><span class="k-list__label">Branches</span><span class="k-list__desc">rules instead of code</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg></span><span class="k-list__text"><span class="k-list__label">Credentials</span><span class="k-list__desc">managed centrally</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/></svg></span><span class="k-list__text"><span class="k-list__label">Approvals</span><span class="k-list__desc">before sensitive steps</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg></span><span class="k-list__text"><span class="k-list__label">Schedules</span><span class="k-list__desc">to the minute</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/></svg></span><span class="k-list__text"><span class="k-list__label">Webhooks</span><span class="k-list__desc">in and out</span></span></li>
 <li class="k-list__item"><span class="k-list__mark"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><span class="k-list__text"><span class="k-list__label">Permissions</span><span class="k-list__desc">per workflow</span></span></li>
</ul>
```

## Key-value rows

When: facts about an object (integration, plan, run). Key muted on the left, value 14/500 on the right, hairline in between.

```html
<dl class="k-kv">
 <div class="k-kv__row"><dt><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/></svg>Last run</dt><dd>4 minutes ago</dd></div>
 <div class="k-kv__row"><dt><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>Runs today</dt><dd>1,284</dd></div>
 <div class="k-kv__row"><dt><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>Success rate</dt><dd>99.2 %</dd></div>
 <div class="k-kv__row"><dt><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>Owner</dt><dd>Sales team</dd></div>
</dl>
```

## Steps horizontal (3–8)

When: a process in phases. Mono number in a ring, line through the circle center. Tablet 2 columns, mobile vertical.

```html
<ol class="k-steps" style="--k-n:4">
 <li class="k-steps__item"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">Choose a trigger</h3><p class="k-steps__text">Email, form or schedule.</p></div></li>
 <li class="k-steps__item"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">Connect steps</h3><p class="k-steps__text">Drag blocks and link them.</p></div></li>
 <li class="k-steps__item"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">Test</h3><p class="k-steps__text">Do a trial run with real data.</p></div></li>
 <li class="k-steps__item"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">Switch on</h3><p class="k-steps__text">Runs on its own from now on.</p></div></li>
</ol>
```

## Steps vertical with state

When: progress of a run or a setup. is-done colors the number ink.

```html
<ol class="k-steps k-steps--vertical">
 <li class="k-steps__item is-done"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">Account connected</h3><p class="k-steps__text">Inbox and table are authorized.</p></div></li>
 <li class="k-steps__item is-done"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">Template chosen</h3><p class="k-steps__text">Quote from request.</p></div></li>
 <li class="k-steps__item"><span class="k-steps__num"></span><div class="k-steps__body"><h3 class="k-steps__title">First test run</h3><p class="k-steps__text">Waiting for a sample email.</p></div></li>
</ol>
```

## Timeline horizontal (5)

When: milestones, roadmap, company history. Colored dot on the line (tone = graphic), mono date, title 14/500.

```html
<ol class="k-timeline" style="--k-n:5">
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="1"></span><p class="k-timeline__date">03/2024</p><h3 class="k-timeline__title">First version</h3><p class="k-timeline__text">Workflows with five blocks.</p></li>
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="2"></span><p class="k-timeline__date">11/2024</p><h3 class="k-timeline__title">Agents</h3><p class="k-timeline__text">Steps that decide on their own.</p></li>
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="3"></span><p class="k-timeline__date">04/2025</p><h3 class="k-timeline__title">Teams</h3><p class="k-timeline__text">Roles, approvals, audit log.</p></li>
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="4"></span><p class="k-timeline__date">01/2026</p><h3 class="k-timeline__title">Own models</h3><p class="k-timeline__text">Freely selectable per step.</p></li>
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="6"></span><p class="k-timeline__date">09/2026</p><h3 class="k-timeline__title">EU data region</h3><p class="k-timeline__text">Everything stays in Europe.</p></li>
</ol>
```

## Timeline vertical

When: longer texts per station or narrow columns. Dot center = date center.

```html
<ol class="k-timeline k-timeline--vertical">
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="2"></span><p class="k-timeline__date">Day 1</p><h3 class="k-timeline__title">Setup</h3><p class="k-timeline__text">Connect credentials and choose the first template.</p></li>
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="1"></span><p class="k-timeline__date">Week 1</p><h3 class="k-timeline__title">Trial operation</h3><p class="k-timeline__text">Workflows run in parallel to manual work.</p></li>
 <li class="k-timeline__item"><span class="k-timeline__dot" data-tone="6"></span><p class="k-timeline__date">Month 1</p><h3 class="k-timeline__title">Full load</h3><p class="k-timeline__text">The team only checks the exceptions.</p></li>
</ol>
```

## Changelog list (date · badge · title · text)

When: compact news on overview pages. Date mono 12 on the axis of the badge row.

```html
<ol class="k-changelog">
 <li class="k-changelog__item">
 <p class="k-changelog__date">2026-11-27</p>
 <div class="k-changelog__head"><span class="k-badge k-badge--count"><span class="k-changelog__dot" data-tone="6"></span>New</span><h3 class="k-changelog__title">Approvals in chat</h3></div>
 <p class="k-changelog__text">Sensitive steps now wait for an okay right in the team chat.</p>
 </li>
 <li class="k-changelog__item">
 <p class="k-changelog__date">2026-11-19</p>
 <div class="k-changelog__head"><span class="k-badge k-badge--count"><span class="k-changelog__dot" data-tone="1"></span>Improved</span><h3 class="k-changelog__title">Faster tables</h3></div>
 <p class="k-changelog__text">Large tables load up to three times faster.</p>
 </li>
 <li class="k-changelog__item">
 <p class="k-changelog__date">2026-11-12</p>
 <div class="k-changelog__head"><span class="k-badge k-badge--count"><span class="k-changelog__dot" data-tone="4"></span>Fixed</span><h3 class="k-changelog__title">Schedules across midnight</h3></div>
 <p class="k-changelog__text">Workflows starting at 0:00 start on time aga.</p>
 </li>
</ol>
```

## Feed entry large (changelog page)

When: a dedicated changelog page: date column (sticky) + column 660 with media frame, title 24/500, text 16, subheads, list 14/28.

```html
<div class="k-feed">
 <article class="k-feed__entry">
 <p class="k-feed__date"><span class="k-feed__day">November 27, 2026</span><span class="k-feed__ver">Version 4.2</span></p>
 <div class="k-feed__body">
 <div class="k-card__media k-art-host" data-k-play><div class="k-blobs"><span></span><span></span><span></span></div><span class="k-glabel"><span class="k-glabel__dot" data-tone="2"></span>Approvals in chat</span></div>
 <h3 class="k-feed__title">Approvals in chat</h3>
 <p class="k-feed__text">Sensitive steps now wait for an okay right in the team chat. Whoever approves sees exactly what will happen beforehand.</p>
 <h4 class="k-feed__sub">More improvements</h4>
 <ul class="k-list k-list--bullets">
 <li class="k-list__item"><span class="k-list__mark"></span>Search now also finds workflows by their steps.</li>
 <li class="k-list__item"><span class="k-list__mark"></span>Admins set run budgets per team.</li>
 </ul>
 </div>
 </article>
</div>
```

## Motion

Lists stand still (no reveal). The only reaction: the timeline dot scales to 1.25 on hover (200 ms ease-out).

## Derived / measured

Measured: checkmark circle 16 green + check 10 white, no-× gray; feature list 2 × 4 with icon 14–16 + 14/500; timeline 5 columns gap 48, dot on the line, mono date 12, title 14/500; feed: date 14/500 + version 12, column 660, title 24/500, text 16, lists 14/28, gap 48; definition list 16/500 + 16/400. Derived: steps (mono number in ring 28), key-value rows (hairline like the FAQ), compact changelog list (date · badge · title · text).

## Do / Don't

- Do: 3–8 stations; with more stations, split or show as a table.
- Do: set --k-n to the number of stations (style="--k-n:4").
- Do: checkmarks only for "included"; use text for values.
- Don't: color checkmark lists with pastel – green is status, not decoration.
- Don't: draw your own lines or dots; the axes are calculated.
- Don't: body-text paragraphs in list items (max. 2 lines).
