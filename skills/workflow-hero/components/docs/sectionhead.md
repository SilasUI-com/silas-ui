# Head text block (sectionhead)

Eyebrow → title → lead, optionally an action row. Left is the default; centered only for the product hero and the closing band. After it come 48 px of air and exactly one large object.

Load: tokens.css, brand file,,,. Everything is also in the bundle `components.css` + `components.js`. Icons: `<svg class="k-icon" viewBox="0 0 24 24">` + paths from `icons/<name>.svg` (never draw your own).

## Left (default section)

When: every H2 section: eyebrow, H2 left, optional lead. Then the one object (grid, stage, table).

```html
<div class="k-head">
 <a class="k-head__eyebrow k-eyebrow" href="#">Workflows <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 <h2 class="k-head__title k-h2">Every step continues on its own</h2>
 <p class="k-head__lead k-lead">Forms, inbox and tables become one workflow that works around the clock.</p>
</div>
```

## Page head left with actions (H1)

When: the hero of a subpage. H1 48, lead, two buttons (primary + secondary) with a gap of 8.

```html
<div class="k-head k-head--page">
 <p class="k-head__eyebrow k-eyebrow">Pricing</p>
 <h1 class="k-head__title k-h1">A plan for every team</h1>
 <p class="k-head__lead k-lead">All plans include unlimited workflows. You only pay for what actually runs.</p>
 <div class="k-head__actions">
 <a class="k-btn" href="#">Start free</a>
 <a class="k-btn k-btn--secondary" href="#">Book a consultation</a>
 </div>
</div>
```

## Centered (closing band)

When: only for the closing band and centered product subheads. Lead max. 384.

```html
<div class="k-head k-head--center">
 <h2 class="k-head__title k-h2 k-h2--cta">Ready for your first workflow?</h2>
 <p class="k-head__lead k-lead">Set up in ten minutes, without a line of code.</p>
 <div class="k-head__actions"><a class="k-btn" href="#">Start free</a></div>
</div>
```

## Display (product hero, centered)

When: once per page, only at the very top. Display 72 (mobile 48), tight stack (10), buttons 32 below as with every head.

```html
<div class="k-head k-head--center k-head--display">
 <span class="k-badge"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>New: agents on the team</span>
 <h1 class="k-head__title k-display">Agents that work with you</h1>
 <p class="k-head__lead k-lead">They read requests, fill systems and check in when a person has to decide.</p>
 <div class="k-head__actions">
 <a class="k-btn" href="#">Watch the demo</a>
 <a class="k-btn k-btn--secondary" href="#">Pricing</a>
 </div>
</div>
```

## Head row with side action (carousel)

When: head on the left, arrows or text link on the right on the baseline. On mobile the action slides below the head.

```html
<div class="k-head-row">
 <div class="k-head">
 <p class="k-head__eyebrow k-eyebrow">Templates</p>
 <h2 class="k-head__title k-h2">Ready-made workflows to start</h2>
 </div>
 <div class="k-head-row__aside">
 <button class="k-icon-btn" type="button" aria-label="Previous card"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button>
 <button class="k-icon-btn" type="button" aria-label="Next card"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
 </div>
</div>
```

## On dark (high-point band)

When: in the dark band (optional, at most one per page)..k-on-dark swaps the roles; eyebrow and lead white 68 %.

```html
<div class="k-on-dark k-demo__dark">
 <div class="k-head">
 <a class="k-head__eyebrow k-eyebrow" href="#">Security <svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 <h2 class="k-head__title k-h2">Control stays with the team</h2>
 <p class="k-head__lead k-lead">Permissions per workflow, a log of every action and approvals before sensitive steps.</p>
 </div>
</div>
```

## Motion

No entrance: heads are there at first paint. Only the linked eyebrow reacts (opacity 0.7 in 150 ms, arrow 1 px in 200 ms ease-out).

## Derived / measured

Measured: eyebrow 14/400 muted, gaps 16 (eyebrow → title → lead), H1 → buttons 32, display stack 10/36 (buttons 32 in the system), head → content 48. Derived: head row with side action (from the carousel head), lead widths from the text width tokens.

## Do / Don't

- Do: title ≤ 2 lines (max. 660 wide), lead ≤ 2–3 lines.
- Do: eyebrow as a phrase with an arrow (sentence case), never UPPERCASE.
- Do: wrap head + object.k-head-block, then the 48 px gap is right.
- Don't: centered heads in normal sections – centered only for hero and closing.
- Don't: fade in or slide up heads.
- Don't: a second bold weight in the title; all heads 500.
