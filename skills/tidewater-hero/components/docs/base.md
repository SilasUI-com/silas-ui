# basis – frame, type roles, dot label, reveal, page enter, mode switch

Light page, sans heads at 400 (hero 500, sentence case – headings are never in capitals), the **mono voice** for leads and feature copy, and the dot label that opens every section.

`@replaces: container, generic h1–h6, paragraph styles, eyebrow/overline, fade-in-on-scroll, theme toggle`

## When to use / not for
| Class | When |
|---|---|
| `.k-hero` | home page only: one short line (≤ 5 words) in sentence case – never capitals |
| `.k-display` / `.k-h1` | page head of inner pages (`.k-h1`), a statement section (`.k-display`) |
| `.k-h2` (+ `.k-quiet` second part) | section heads; ≤ 8 words in total |
| `.k-sub1` | quotes, FAQ head, closing tile; `.k-sub2/.k-sub3` plan names, tile titles |
| `.k-lead` | the lead under an H1/H2 (≤ 2 sentences; sans, mono with `data-stimme="mono"`) |
| `.k-mono` | feature copy beside icons (follows the voice: sans by default, mono on builder sections); `.k-body` for card text |
| `.k-label` | the 6 px accent dot + UPPERCASE mono 12 above every head; `--num` with `.k-label__num` for numbered items; `--plain` without dot (captions) |
| `[data-k-reveal]` | section heads and card rows; give the parent `data-k-stagger` for 80 ms steps |
| `[data-k-scramble]` | one label or the hero line per view (decode entrance) |
| `.k-main` | the page's `<main>`: 6 px fade-up on load |
| `<html data-label="text">` | non-technical subjects (shops, schools, clinics, studios): labels, buttons, leads, feature copy and app parts switch to the text face in normal case; `time`, `code`, `.k-ui`, `.k-cmd` stay mono |
| not for | text inside stages (app family, mono 12) |

## Copy-paste HTML
```html
<main class="k-main">
 <section class="k-section"><div class="k-container">
 <div class="k-head" data-k-reveal><span class="k-label">Operations</span>
 <h2 class="k-h2">Built for long work. <span class="k-quiet">Checked at every step.</span></h2>
 <p class="k-lead">Hand over a goal, get back a plan, a branch and a short report.</p></div>
 </div></section>
</main>
<div class="k-modus" role="group" aria-label="Colour mode"><button type="button" data-k-modus="hell">Light</button><button type="button" data-k-modus="dunkel">Dark</button></div>
```

## Loading state
`<div class="k-card" aria-busy="true"><p class="k-small" role="status">Loading…</p><div class="k-skel-rows" aria-hidden="true"><div class="k-skel-row"><span class="k-skel" style="--k-w:80%"></span><span class="k-skel" style="--k-w:60%"></span><span class="k-skel" style="--k-w:40%"></span></div></div></div>` – skeleton bars on the sunken tone with a slow sweep (none with reduced motion), in the final layout so nothing jumps.

## Do / Don't
- Do keep every heading at 400 (500 only for the hero). Never 300, never 600/700 on the page.
- Don't set a heading in capitals: no `text-transform: uppercase`, no typed capitals, no small caps, on any h1–h6 or heading role (`.k-hero`, `.k-h1` …). Capitals belong only to the small mono roles (`.k-label` 12 px, buttons 14 px) – they are labels, not headings. Checker T7 reports it.
- Do put the label 25 px (`--label-to-head`) above the head; the head stack is 17 px (`--head-stack`).
- Don't colour text with `--accent`; the accent is a dot or a bar. Orange text uses `--accent-ink`.
- Don't animate sideways; reveals rise 50 px in 600 ms out-quint, once.
- Mode: `?modus=dunkel|hell`, then the viewer's choice (localStorage), then a mode fixed in the markup (`<html data-modus="hell">`), then the OS preference.

## Voice (`--font-voice`)
- `k-lead`, `k-mono`, `k-row__text`, `k-row__title`, `k-acc__body` and `k-compare` cells use `--font-voice` = the text face (sans) by default.
- `data-stimme="mono"` on `<html>` or on one section (builder page, product slab, band features) switches them to mono and the measure to `ch`.
- Labels (`k-label`), buttons, `k-link`, meta, `time`, `code`, `k-cmd` and window UI stay mono in every voice. Checker MO1 (≤ 20 % mono running text outside `data-stimme="mono"`).
