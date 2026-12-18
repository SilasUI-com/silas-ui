# Cards (card)

One base.k-card on the stage role (surface --surface-subtle, 1 px ring, radius 8). Layer --white with a faint shadow. Variants share title, text, meta and action. Rows.k-card-grid are equal height; the action sits at the bottom.

Load: tokens.css, brand file,,,,,,,; (mini graphics). Everything is also in the bundle `components.css` + `components.js`. Icons: `<svg class="k-icon" viewBox="0 0 24 24">` + paths from `icons/<name>.svg` (never draw your own).

## Feature card ×3 (white)

When: equal-ranking benefits, also as a carousel card. Icon tile at the top, title 20/500 + text 14 below.

```html
<div class="k-card-grid k-card-grid--3">
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Workflows without code</h3>
 <p class="k-card__text">Drag blocks, connect them, done. Every step stays readable.</p>
 </div>
 </article>
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Approval before sensitive steps</h3>
 <p class="k-card__text">Payments and emails to customers wait for an okay from the team.</p>
 </div>
 </article>
 <article class="k-card k-card--white k-card--feature">
 <span class="k-card__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title">Runs around the clock</h3>
 <p class="k-card__text">New entries start the workflow immediately, even at night and on weekends.</p>
 </div>
 </article>
</div>
```

## Feature cell with mini graphic

When: dense grids (4–5 columns, also in the dark band): a small mock graphic at the top, title 14/500 + text below.

```html
<div class="k-card-grid k-card-grid--3">
 <article class="k-card k-card--cell">
 <div class="k-card__visual k-stage" data-k-play>
 <ul class="k-mrows k-mrows--gap">
 <li class="k-mrow k-mrow--card"><span class="k-gtile" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span><span class="k-mrow__label">New request</span><span class="k-mrow__val">09:12</span><span></span></li>
 <li class="k-mrow k-mrow--card"><span class="k-gtile" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><span class="k-mrow__label">Sales</span><span class="k-mrow__val">Label</span><span></span></li>
 </ul>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Sort the inbox</h3>
 <p class="k-card__text">Requests reach the right team with a label.</p>
 </div>
 </article>
 <article class="k-card k-card--cell">
 <div class="k-card__visual k-stage" data-k-play>
 <ul class="k-mrows k-mrows--gap">
 <li class="k-mrow k-mrow--card"><span class="k-gtile" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg></span><span class="k-mrow__label">Row 128</span><span class="k-mrow__val">added</span><span></span></li>
 <li class="k-mrow k-mrow--card"><span class="k-gtile" data-tone="4"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg></span><span class="k-mrow__label">Invoice</span><span class="k-mrow__val">checked</span><span></span></li>
 </ul>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Fill tables</h3>
 <p class="k-card__text">Values from documents move into the right column.</p>
 </div>
 </article>
 <article class="k-card k-card--cell">
 <div class="k-card__visual k-stage" data-k-play>
 <ul class="k-mrows k-mrows--gap">
 <li class="k-mrow k-mrow--card"><span class="k-gtile" data-tone="3"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></span><span class="k-mrow__label">Tue 14:00</span><span class="k-mrow__val">free</span><span></span></li>
 <li class="k-mrow k-mrow--card"><span class="k-gtile" data-tone="5"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.536 21.686a.5.5 0 0 0.937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg></span><span class="k-mrow__label">Invitation</span><span class="k-mrow__val">sent</span><span></span></li>
 </ul>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Schedule meetings</h3>
 <p class="k-card__text">Proposals go out, confirmed meetings land in the calendar.</p>
 </div>
 </article>
</div>
```

**Text variant "bold lead-in"** (dark band, measured on the company page): instead of title + text, ONE paragraph – bold lead-in ending with a period, then a muted sentence, 16/24.
```html
<div class="k-card__body"><p class="k-card__text k-card__text--lead"><strong class="k-card__lead">Roles and permissions.</strong> Reusable roles with a clear scope.</p></div>
```
Mini graphics for this: `docs/vignette.md` › 13–18 (a different one per cell).

## Product/agent card ×3 (grid 8)

When: agents, templates, products. Title 20/500 (measured 600 ⚑ → 500), text 1.625, tool chips and meta at the bottom (`margin-top: auto`, row aligns).

```html
<div class="k-card-grid k-card-grid--3 k-card-grid--tight">
 <article class="k-card k-card--agent">
 <div class="k-card__top">
 <span class="k-card__icon" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
 <span class="k-status k-status--success">Active</span>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title">Quote assistant</h3>
 <p class="k-card__text k-card__text--loose">Reads requests, calculates prices and drafts the quote.</p>
 </div>
 <div class="k-card__chips"><span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>Inbox</span><span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg>Table</span></div>
 <p class="k-card__meta">1,240 runs per week</p>
 </article>
 <article class="k-card k-card--agent">
 <div class="k-card__top">
 <span class="k-card__icon" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg></span>
 <span class="k-status k-status--success">Active</span>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title">Support sorter</h3>
 <p class="k-card__text k-card__text--loose">Sorts tickets by topic and urgency and suggests replies.</p>
 </div>
 <div class="k-card__chips"><span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>Tickets</span><span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/></svg>Chat</span></div>
 <p class="k-card__meta">3,870 runs per week</p>
 </article>
 <article class="k-card k-card--agent">
 <div class="k-card__top">
 <span class="k-card__icon" data-tone="4"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg></span>
 <span class="k-status k-status--success">Active</span>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title">Receipt checker</h3>
 <p class="k-card__text k-card__text--loose">Matches invoices against orders and reports differences.</p>
 </div>
 <div class="k-card__chips"><span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>Receipts</span><span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>Accounting</span></div>
 <p class="k-card__meta">620 runs per week</p>
 </article>
</div>
```

## Integration card ×4 (directory)

When: directories with many entries. The whole card is a link: the surface gets a touch darker, "Connect" underlined.

```html
<div class="k-card-grid k-card-grid--4">
 <a class="k-card k-card--integration k-card--link" href="#">
 <span class="k-card__icon" data-tone="1"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Inbox</h3>
 <p class="k-card__text">, sort and answer emails.</p>
 </div>
 <ul class="k-card__facts"><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1.86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1.78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>12 triggers</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>18 actions</li></ul>
 <span class="k-card__cta">Connect</span>
 </a>
 <a class="k-card k-card--integration k-card--link" href="#">
 <span class="k-card__icon" data-tone="6"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="15" y2="15"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Tables</h3>
 <p class="k-card__text">Create, find and update rows.</p>
 </div>
 <ul class="k-card__facts"><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1.86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1.78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>4 triggers</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>22 actions</li></ul>
 <span class="k-card__cta">Connect</span>
 </a>
 <a class="k-card k-card--integration k-card--link" href="#">
 <span class="k-card__icon" data-tone="3"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Calendar</h3>
 <p class="k-card__text">Find, create and move meetings.</p>
 </div>
 <ul class="k-card__facts"><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1.86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1.78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>6 triggers</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>9 actions</li></ul>
 <span class="k-card__cta">Connect</span>
 </a>
 <a class="k-card k-card--integration k-card--link" href="#">
 <span class="k-card__icon" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg></span>
 <div class="k-card__body">
 <h3 class="k-card__title k-card__title--ui">Database</h3>
 <p class="k-card__text">Run queries and write entries.</p>
 </div>
 <ul class="k-card__facts"><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1.86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1.78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>2 triggers</li><li><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0.58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>14 actions</li></ul>
 <span class="k-card__cta">Connect</span>
 </a>
</div>
```

## Customer/case card ×2

When: customer stories without a photo: wordmark on a gray tile (660 × 307), title 20/500, text link. Hover: tile content zooms 3 %, arrow +2 px.

```html
<div class="k-card-grid k-card-grid--2">
 <a class="k-card k-card--case k-card--bare k-card--link" href="#">
 <div class="k-card__media"><span class="k-card__wordmark"><svg class="k-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M2 22.5v-21l9.2 10.2v10.8H2Z"/><path opacity=".55" d="M12.8 1.5H22v21l-9.2-10.2V1.5Z"/></svg>Nordwerk</span></div>
 <div class="k-card__body">
 <h3 class="k-card__title">How a wholesaler saves 40 hours of quote work per week</h3>
 <span class="k-card__more">Read the story <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
 </div>
 </a>
 <a class="k-card k-card--case k-card--bare k-card--link" href="#">
 <div class="k-card__media"><span class="k-card__wordmark"><svg class="k-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="5.2"/><g opacity=".55"><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(0 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(45 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(90 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(135 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(180 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(225 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(270 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(315 12 12)"/></g></svg>Lumio</span></div>
 <div class="k-card__body">
 <h3 class="k-card__title">From form to finished contract in eleven minutes</h3>
 <span class="k-card__more">Read the story <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
 </div>
 </a>
</div>
```

## Quote/testimonial cells 2 × 2 (hairline grid)

When: proof with names. Head row: wordmark + "Read more"; quote 20/400; below a person or a metric (mono 36/300). A faint glow in the tone only behind the logo.

```html
<div class="k-card-grid k-card-grid--2 k-card-grid--lines">
 <article class="k-card k-card--quote k-card--glow" data-tone="4">
 <div class="k-card__top">
 <span class="k-card__logo"><svg class="k-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M2 22.5v-21l9.2 10.2v10.8H2Z"/><path opacity=".55" d="M12.8 1.5H22v21l-9.2-10.2V1.5Z"/></svg>Nordwerk</span>
 <a class="k-card__more" href="#">Read more <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 </div>
 <p class="k-card__quote">Our quotes now go out the same day instead of after a week.</p>
 <div class="k-stat k-stat--sm k-stat--below"><p class="k-stat__value">−82 %</p><p class="k-stat__label">Processing time per quote</p></div>
 </article>
 <article class="k-card k-card--quote k-card--glow" data-tone="6">
 <div class="k-card__top">
 <span class="k-card__logo"><svg class="k-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="5.2"/><g opacity=".55"><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(0 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(45 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(90 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(135 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(180 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(225 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(270 12 12)"/><rect x="11" y="0.8" width="2" height="4.2" rx="1" transform="rotate(315 12 12)"/></g></svg>Lumio</span>
 <a class="k-card__more" href="#">Read more <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 </div>
 <p class="k-card__quote">"The whole team builds its own workflows – even those who have never programmed."</p>
 <div class="k-card__person"><p class="k-card__name">Mara Lenz</p><p class="k-card__role">Head of Operations, Lumio</p></div>
 </article>
 <article class="k-card k-card--quote k-card--glow" data-tone="1">
 <div class="k-card__top">
 <span class="k-card__logo"><svg class="k-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M3 4.5h18a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 18V6A1.5 1.5 0 0 1 3 4.5Zm1.2 2.4L12 12.6l7.8-5.7H4.2Z"/></svg>Weltpost</span>
 <a class="k-card__more" href="#">Read more <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 </div>
 <p class="k-card__quote">"Tickets reach the right team in seconds. Nobody sorts by hand anymore."</p>
 <div class="k-card__person"><p class="k-card__name">Jonas Erdmann</p><p class="k-card__role">Head of Customer Service, Weltpost</p></div>
 </article>
 <article class="k-card k-card--quote k-card--glow" data-tone="3">
 <div class="k-card__top">
 <span class="k-card__logo"><svg class="k-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 1.5 22.5 7v2.2h-21V7L12 1.5Z"/><rect opacity=".55" x="3.5" y="10.6" width="3.6" height="8" rx=".8"/><rect opacity=".55" x="10.2" y="10.6" width="3.6" height="8" rx=".8"/><rect opacity=".55" x="16.9" y="10.6" width="3.6" height="8" rx=".8"/><rect x="1.5" y="20" width="21" height="2.6" rx="1"/></svg>Kanzlei Roth</span>
 <a class="k-card__more" href="#">Read more <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 </div>
 <p class="k-card__quote">"Deadlines and documents are always complete before the meeting starts."</p>
 <div class="k-card__person"><p class="k-card__name">Dr. Lea Roth</p><p class="k-card__role">Partner, Kanzlei Roth</p></div>
 </article>
</div>
```

**With a portrait (rule V2: a real person from 40 px = photo):** instead of `.k-card__person` use the person row `.k-person` with `.k-avatar--lg` and an `<img>`; it sits at the bottom of the card like the name row. Initials only up to 32 px.

```html
<div class="k-person">
 <span class="k-avatar k-avatar--lg" aria-hidden="true"><img src="components/images/avatar-128/silver-haired-manager-in-a-quiet-office.webp" width="128" height="128" alt="" loading="lazy" decoding="async"></span>
 <span class="k-person__text"><span class="k-person__name">Dr. Lea Roth</span><span class="k-person__role">Partner, Kanzlei Roth</span></span>
</div>
```

## Pricing card ×3 (plan group `.k-plans`)

When: plans as cards (mobile, short pages, 2–3 plans). For many features across plans use the comparison table.

**Anatomy (fixed order):** head `.k-card__plan` (name 18/500 in `.k-card__plan-top`, optionally the mark `.k-card__pick`; price `.k-price` = amount + unit + note on one baseline; one sentence) → features `.k-card__features` (checkmark list) → action `.k-card__action` (full-width button).

**Equal height – one decision (check rule G1):** the grid stretches (`align-items: stretch`), the card distributes the extra height: **the feature list grows** (`flex: 1 0 auto`), **the action stands at the bottom**. Result: buttons in a row align, even with 2 against 4 features. Never fixed heights, never filler rows, never the button above the list.

**Recommendation:** only the plan the brief recommends is highlighted; if it recommends none, none is (DESIGN 8.6). `is-featured` = gray surface + ring (like the table column), primary button `.k-btn`, mark `.k-card__pick` ("Recommended", text chip 20 high, white on gray). Other plans: white + faint shadow, `.k-btn--secondary`. The mark is hidden on non-recommended cards.

**Month/year:** the segment toggle from disclosure.md (`.k-tabs--segment`, tabs with `data-value="monat|jahr"` (month|year), discount in `.k-tab__badge`) in the head `.k-plans__switch`. Every row that changes carries `data-period="monat"` or `"jahr"` (usually two `.k-price`); CSS shows the row of the selected tab via `:has` – no custom script. Set the initial state in the HTML (`aria-selected`). Only one billing period in the brief → leave out the toggle and `data-period`.

**Font sizes per card ≤ 5:** name 18 · price 36 (text price "Custom" 24) · unit, sentence, list, button 14 · note, mark 12.

**Container:** `.k-plans` decides by its own width: from 760 px side by side (`.k-plans__grid`, 3 columns; `--2` for two plans), below that one column – never 2 + 1. Holds at 340 px.

```html
<div class="k-plans">
 <div class="k-plans__switch">
 <div class="k-tabs k-tabs--segment" role="tablist" aria-label="Billing">
 <span class="k-tabs__indicator" aria-hidden="true"></span>
 <button class="k-tab" role="tab" type="button" aria-selected="false" data-value="monat">Monthly</button>
 <button class="k-tab" role="tab" type="button" aria-selected="true" data-value="jahr">Yearly <span class="k-tab__badge">−20 %</span></button>
 </div>
 </div>
 <div class="k-plans__grid">
 <article class="k-card k-card--price">
 <div class="k-card__plan">
 <div class="k-card__plan-top"><h3 class="k-card__plan-name">Start</h3></div>
 <p class="k-price"><span class="k-price__amount">€0</span><span class="k-price__unit">/ month</span></p>
 <p class="k-card__text">For your first workflow.</p>
 </div>
 <div class="k-card__features">
 <ul class="k-list">
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>2 active workflows</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>1,000 runs per month</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Email support</li>
 </ul>
 </div>
 <div class="k-card__action"><a class="k-btn k-btn--secondary" href="#">Start free</a></div>
 </article>
 <article class="k-card k-card--price is-featured">
 <div class="k-card__plan">
 <div class="k-card__plan-top"><h3 class="k-card__plan-name">Team</h3><span class="k-card__pick">Recommended</span></div>
 <p class="k-price" data-period="jahr"><span class="k-price__amount">€39</span><span class="k-price__unit">/ month</span><span class="k-price__note">billed yearly</span></p>
 <p class="k-price" data-period="monat"><span class="k-price__amount">€49</span><span class="k-price__unit">/ month</span><span class="k-price__note">cancel monthly</span></p>
 <p class="k-card__text">For teams that automate a lot.</p>
 </div>
 <div class="k-card__features">
 <ul class="k-list">
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Unlimited workflows</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>20,000 runs per month</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Approvals and roles</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>90-day history</li>
 </ul>
 </div>
 <div class="k-card__action"><a class="k-btn" href="#">Try Team</a></div>
 </article>
 <article class="k-card k-card--price">
 <div class="k-card__plan">
 <div class="k-card__plan-top"><h3 class="k-card__plan-name">Company</h3></div>
 <p class="k-price k-price--text"><span class="k-price__amount">Custom</span><span class="k-price__unit"></span></p>
 <p class="k-card__text">For data and security requirements.</p>
 </div>
 <div class="k-card__features">
 <ul class="k-list">
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Own data region</li>
 <li class="k-list__item"><span class="k-list__mark"><span class="k-tick" role="img" aria-label="included"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span></span>Audit log and single sign-on</li>
 </ul>
 </div>
 <div class="k-card__action"><a class="k-btn k-btn--secondary" href="#">Book a consultation</a></div>
 </article>
 </div>
</div>
```

Without the group, `.k-card-grid.k-card-grid--3` with the same cards still works (screen grid of the card family).

## Media card ×2 (frame 16: 9)

When: news, posts, video preview. Frame radius 10 with an inner line; without a photo a graphic sits in it. Hover: content zooms 3 %.

```html
<div class="k-card-grid k-card-grid--2">
 <a class="k-card k-card--media k-card--bare k-card--link" href="#">
 <div class="k-card__media k-art-host" data-k-play>
 <div class="k-blobs"><span></span><span></span><span></span></div>
 <span class="k-glabel"><span class="k-glabel__dot" data-tone="2"></span>New templates</span>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title">Twelve new templates for sales</h3>
 <p class="k-card__text">From the request to the signed quote – ready to start right away.</p>
 </div>
 </a>
 <a class="k-card k-card--media k-card--bare k-card--link" href="#">
 <div class="k-card__media k-art-host" data-k-play>
 <div class="k-blobs k-blobs--fresh"><span></span><span></span><span></span></div>
 <span class="k-glabel"><span class="k-glabel__dot" data-tone="6"></span>Approvals</span>
 </div>
 <div class="k-card__body">
 <h3 class="k-card__title">Approvals right in the chat</h3>
 <p class="k-card__text">One click is enough, the workflow keeps running.</p>
 </div>
 </a>
</div>
```

## Media card dark (customer story)

When: large proof in the carousel. Surface ink, graphic instead of photo, gradient at the bottom, metric mono white, glass button.

```html
<a class="k-card k-card--media-dark k-card--link" href="#" data-k-play>
 <div class="k-card__bg k-art-host"><div class="k-blobs"><span></span><span></span><span></span></div></div>
 <p class="k-mono-figure k-mono-figure--m">€3.2M</p>
 <p class="k-card__text">additional revenue in the first year – with the same team.</p>
 <span class="k-btn k-btn--glass k-btn--sm">View the story <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
</a>
```

## Photo slot (the user's photo or a graphic)

Every image slot – `.k-card__media`, `.k-card__visual`, `.k-card__bg` (media card dark), `.k-vtile`, `.k-stage` – takes a **photo from the user** (`data-foto`, photo) OR a **drawn graphic** (`data-grafik`, graphic), never both. Photos: WebP, cropped to the slot, `width`/`height`, never stock, never invented. Sizes and evidence: `../../rules/GRAPHICS.md` §26, tokens `tokens.css` §15 (`--photo-*`).

```html

<div class="k-card__media" data-foto>
 <picture><source type="image/webp" srcset="team-800.webp"><img src="team-800.webp" width="800" height="450" alt="Installation team in front of the service van" loading="lazy" decoding="async"></picture>
</div>

<figure class="k-foto k-foto--text" data-foto>
 <picture>…</picture>
 <figcaption class="k-foto__caption"><p class="k-mono-figure">…</p><p class="k-card__title">…</p><p class="k-foto__meta">Name · Role</p></figcaption>
</figure>
```
Stage/card image with a photo (`.k-stage[data-foto]`, `.k-card__visual[data-foto]`): the inner padding is dropped, the photo fills the surface edge to edge (cover, centered). Without a photo the slot stays a drawn scene.

**Empty photo slot – never a placeholder** (`../../rules/GRAPHICS.md` §26a). A slot that *can* carry a photo gets its drawn substitute scene right away: a direct child with `data-foto-ersatz` (photo substitute) + `data-grafik` (+ `data-k-play` and an idle loop like every scene), wrapper `.k-foto__ersatz` (centered, inner padding `--card-pad`) or the pattern's scene class (T33: `.m-t33__szene`). decides on load:
- **Photo present** (`<img>`/`<video>` with a source, image loads): the substitute scene is removed – never photo and graphic in one slot.
- **No or broken photo:** image/video is removed, `data-foto` → `data-foto-leer` (photo empty), `.k-foto--text` is dropped (no gradient, text in ink), `.k-btn--glass` → `.k-btn--secondary`; the substitute scene stays visible, without a scene only the stage surface `--surface-subtle`. CSS (`:has`) shows the same state before the script runs.
- Never insert a placeholder image (blur, "test image", image icon), not even in demos; the checker reports it as V2.
- **An empty slot keeps its shape and frame:** `[data-foto-leer]` keeps radius and crop; a free slot (a pattern column, not a card/stage with its own height) gets the photo format `--photo-ratio` (16: 9, specificity 0), so it never collapses to height 0.
- **Default substitute:** if an empty slot brings no scene of its own and no other content, inserts `.k-foto__ersatz--standard` – a workspace with a dot grid, three nodes (tone tiles image → process → done) with a flowing wire. Built from roles, follows the mode, no gradient, no claiming text. Safety net only: a scene of its own about the section's content is always better.
- **Wash as art ground:** if the fallback scene should sit on the pastel wash (article pictures, a picture in a reading column: GRAPHICS §27), put `<span class="k-wash">` as the **first** child of the fallback wrap. The wrapper isolates itself and every other child lifts above it (z 1); satellites (`.k-stage__frei`, floating pill, cursor) stay absolute. Without this lift the wash covers the windows.

```html
<div class="k-card__media" data-foto>

 <div class="k-foto__ersatz" data-foto-ersatz data-grafik data-k-play>
 <div class="k-window k-mini"><div class="k-window__section">
 <p class="k-window__h">Approval requested <span class="k-mrow__sub">2 min ago</span></p>
 <ul class="k-mrows"><li class="k-mrow"><span class="k-mrow__label">Quote 2418</span><span class="k-mrow__val">€4,280</span></li>
 <li class="k-mrow"><span class="k-vdot k-vdot--live"></span><span class="k-mrow__label">Waiting for Lea Brandt</span></li></ul>
 </div></div>
 </div>
</div>
```

## Seat per card type

Where an image (drawn graphic or the user's photo) sits in a card – set in ("seat per card type"), not in page CSS. Three seats, one rule:
- **inside** – the image stands in the card padding, inset all around = padding, **fully rounded** (`--radius-md`).
- **edge (flush)** – the image runs to a card edge: there **gap 0 and radius 0**, the card clips with its own radius (`overflow: hidden`). No own line on the flush edge (card ring + image ring = double line); only the inner edge toward the text carries a hairline.
- **standalone** – the card has no surface (cell, bare): the image itself is the surface, fully rounded.

| Card type | Slot | Seat | Radius / gap |
|---|---|---|---|
| Feature cell `.k-card--cell` | `.k-card__visual` (mini graphic, 16: 10) | standalone | 8 all corners, ring; text below with 16 gap |
| Feature card white `.k-card--white.k-card--feature` with image | `.k-card__visual` | inside | 8 all corners, inset 28 (mobile 20) all around |
| Media card without surface `.k-card--media.k-card--bare` | `.k-card__media` (16: 9) | standalone | 10 (media frame, measured), inner line |
| Media card with surface `.k-card--media` | `.k-card__media` | top edge (top, left, right flush) | 0 on the image, card clips with 8; hairline at the bottom |
| Case/customer card `.k-card--case` | `.k-card__media` (660: 307) | inside | 8 all corners, inset 28 |
| Media card dark `.k-card--media-dark` | `.k-card__bg` | surface (all edges flush) | 0, card clips with 8; gradient on top |
| Product/agent card `.k-card--agent` with image | `.k-card__visual` (16: 9, optional) | top edge | 0 on the image, card clips with 8; hairline at the bottom |
| Pricing, person, quote card | – | **no image seat** | Person card: the portrait is part of the anatomy (inside, 8) |

**Flush helper `data-buendig="oben|unten|links|rechts"`** (flush: top|bottom|left|right; also as a list, e.g. `"oben links rechts"`) for any object on a card, stage or tile edge: gap to the edge 0 (cancels the parent's padding: card `--k-sitz-pad`, stage `--stage-pad`, tile `--g-pad`) and radius 0 on that edge; the parent clips (`overflow: hidden`). Example: a window running out of the bottom of the stage.
```html
<div class="k-stage" data-grafik data-k-play>
 <div class="k-window k-mini" data-buendig="unten">…</div>
</div>
```
Line and shadow stay with the component (a window keeps its shadow, the stage clips it at the edge).

## Motion

Cards never lift. Hover = tone: surface a touch darker (150 ms standard), image/logo tile zooms 3 % (500 ms ease-out), arrow +2 px (200 ms).

## Derived / measured

Measured: feature 435 × 530 inner 28 white + ring shadow; product card inner 24 title 20/600 (500 in the system); directory 255 × 282 inner 20 without border, hover #f6f6f9 → #f3f3f6; story tile 660 × 307 + zoom 1.03; quote cell inner 32, quote 20/400, hairline grid; media frame 16: 9 radius 10 with inner line. Derived: pricing card (from the plan head: name 18/500, button 32, highlighted = gray column), agent status, media card dark without photo (blobs instead of image).

## Do / Don't

- Do: cards of a row.k-card-grid – equal height, gap 20 (product cards 8, tiles 12).
- Do: quotes/testimonials in the hairline grid (.k-card-grid--lines), not as floating cards.
- Do: at most one highlighted pricing card and only the one the brief recommends (is-featured = gray + ring + "Recommended", like the table column); none without a recommendation.
- Do: place the image by the seat of its card type (table "Seat per card type"). Don't: an image with rounding on a flush edge, an image with its own border in a card with a border.
- Do: card surface by what the card carries (DESIGN chapter 5, measured): directly drawn image/mock → `k-card--white` with ring; white window inside → gray tile without border; pure directory entry (icon + name + sentence) → flat gray, hover one tone darker; mini graphic box with text below → no card surface.
- Don't: transform/translateY on hover, glow or colored borders.
- Don't: third-party logos or photos – a wordmark from icon + name, or a graphic.
- Don't: pastel as a card surface; pastel only in icon tiles and graphics.
