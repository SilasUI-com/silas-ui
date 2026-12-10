# sectionhead – Section heads

Eyebrow → H2 → lead, gaps 16. Stacked left by default (H2 ≤ 560). Split head: it sits on the content grid below. Same columns and gap (`--head-cols`, default 3; set it to the grid's count): H2 over columns 1…n-1, intro in the last column, so its left edge is the last card's left edge. The intro's last line sits on the H2's last baseline. Use it only over a column grid of equal cards. Over an asymmetric split (tabs | stage) use the stacked head. Centred only over a symmetric object (flow, scene).

CSS. `@replaces` ad-hoc section titles.

## When to use
| Class | When |
|---|---|
| `.k-head` | default head over an object |
| `.k-head--split` | a big statement left plus an intro that frames the card grid below (equal columns only) |
| `.k-head--center` | only when the object below is symmetric (flow diagram, scene) |
| `.k-head__actions` | one action in a head (dark bands) |

## Copy-paste HTML
**Stacked (default)**
```html
<header class="k-head"><p class="k-eyebrow">How it works</p><h2 class="k-h2 k-head__title">Give agents an outcome, not a checklist</h2><p class="k-body k-head__lead">They keep each case moving until it is closed, and ask when a step needs a person.</p></header>
```

**Split**
```html
<header class="k-head k-head--split"><div class="k-head__main"><p class="k-eyebrow">Focus areas</p><h2 class="k-h2-lg k-head__title">Four kinds of work, owned end to end</h2></div><p class="k-intro k-head__lead">Payables, refunds, close and onboarding – each with its own rules and approvers.</p></header>
```

**Centred (over a symmetric object)**
```html
<header class="k-head k-head--center"><h2 class="k-h2-lg k-head__title">Works with the systems you run today</h2><p class="k-ui k-head__lead">Your systems hold the evidence; agents read across them and write back nothing without approval.</p></header>
```

**On dark with action**
```html
<div class="k-demo__dark k-on-dark"><header class="k-head"><h2 class="k-h2-lg k-head__title">Limits, approvals and a trail for every action</h2><p class="k-body k-head__lead">Agents act only inside the permissions you set and pause for sign-off on risky steps.</p><div class="k-head__actions"><a class="k-btn k-btn--secondary" href="#">Read more</a></div></header></div>
```

## Do / Don't
- Do: keep the head tighter (16) than its distance to the object (24/48).
- Do: H2 at 32 for most sections, 40 for the big statements.
- Don't: centre heads over lists or grids.
- Don't: head-left over a visual in every section – pick other forms from REPERTOIRE.
