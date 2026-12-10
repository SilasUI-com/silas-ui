# badge – Eyebrow, step, chips, status, announcement, counter, slot

Eyebrow Geist Mono 11 uppercase; system chip 26 h white pill; status chip 20 h, 11/16 on a 10 % tint; announcement 28 h pill on dark; counter head font 15 tabular; seal 56 round (text only).

CSS. `@replaces` ad-hoc pills and labels.

## When to use
| Class | When |
|---|---|
| `.k-eyebrow` | one mono line over a section head; `.k-eyebrow__em` marks the current topic |
| `.k-stepno` | step numbers "01 02 03" over step titles |
| `.k-chip` | named systems or tools (lanes, integrations) |
| `.k-status` | states in mocks and tables: `--success` resolved, `--danger` exception, plain = waiting |
| `.k-mark` | pass/fail glyph in check lists |
| `.k-announce` | at most one "new" pill above the hero head |
| `.k-counter` | next to a pager |
| `.k-certs >.k-cert > img.k-cert__img` | certification BADGE SLOT: the user's real badge images, monochrome, `--cert-h` high; empty → hidden; no files → leave the row out. Drawn seals were removed (GRAPHICS §0.13). |

## Copy-paste HTML
**Eyebrow · emphasis · step number · system chips**
```html
<div class="k-stack k-stack--sm">
 <p class="k-eyebrow">How it works</p>
 <p class="k-eyebrow">Use case <span class="k-eyebrow__sep">/</span> <span class="k-eyebrow__em">Payables</span></p>
 <p class="k-stepno">01</p>
 <div class="k-cluster" data-katalog="varianten"><span class="k-chip">General ledger</span><span class="k-chip">Bank feed</span><span class="k-chip">Card processor</span><span class="k-chip">Shared inbox</span></div>
</div>
```

**Status chips · marks**
```html
<div class="k-cluster" data-katalog="varianten"><span class="k-status k-status--success">Matched</span><span class="k-status k-status--danger">Amount differs</span><span class="k-status">Arrives Mon</span><span class="k-status k-status--accent">Needs sign-off</span><span class="k-mark">✓</span><span class="k-mark k-mark--fail">!</span><span class="k-mark k-mark--wait">·</span></div>
```

**Announcement · counter · badge slot (on dark)**
```html
<div class="k-demo__dark k-on-dark k-stack">
 <a class="k-announce" href="#"><span class="k-announce__new">New</span><span class="k-announce__sep" aria-hidden="true"></span><span>Approvals now route by amount</span><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
 <p class="k-counter">01 / 03</p>
 <ul class="k-certs"><li class="k-cert"><img class="k-cert__img" src="badge-soc2.svg" alt="SOC 2 Type II" width="96" height="40"></li></ul>
</div>
```

## Do / Don't
- Do: status colour only for meaning (resolved / exception), never decoration.
- Do: mono uppercase only for labels, ids and tags.
- Don't: draw badges (text circles, invented marks) – a badge is the user's file or nothing.
- Don't: orange chips outside mocks; orange is for action and attention.
