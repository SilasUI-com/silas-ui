# sectionhead – statement head, section head, page head, datasheet page head

Three head types: a statement head (ONE two-tone h2, left, no kicker), a section head (h2-xl 50/55 in `--ink` with an optional 25/32 intro in `--text-2`, 11 px below) and a page head (h1 52/58 + intro). The datasheet page head centres an accent icon tile (64) over the h1, then a full-width rule. Head → content = `--head-gap` (40).

`@replaces: generic section header, hero title block, page title, eyebrow + heading combo`

## When to use / not for
| Need | Use |
|---|---|
| a claim with its qualifier | `.k-head` with one `.k-h2` + `.k-tone-dim` |
| a named section with intro | `.k-head` with `.k-h2-xl` + `.k-head__intro` |
| heading left, intro/actions right | `.k-head--split` |
| centred head | `.k-head--center` |
| statement heading before a large diagram | `.k-head--lg` (`--head-gap-lg` 80) |
| spec / reference page title | `.k-pagehead` |
| not for | card titles (card family) or a kicker above the heading |

## Anatomy
- `.k-head` – column, gap 11 px, max 11 of 12 columns, `--head-gap` below.
- `.k-head--center` · `.k-head--split` (12-column grid, `--grid-gap`; first child spans 7, last child columns 9–12, bottom-aligned) · `.k-head--lg`.
- `.k-head__intro` – 25/32 (`--fs-title`) `--text-2`, max 30 em.
- `.k-head__actions` – button row, `--sp-4` above.
- `.k-pagehead` – centred column, gap `--sp-6`, pad `--sp-10` / `--sp-12`, 1 px rule below.
- `.k-pagehead__icon` – 64 tile (`--sp-16`), `--accent-surface`, `--accent` icon 32 (`--sp-8`), radius `--r-sm`.

## Copy-paste HTML
```html
<div class="k-head"><h2 class="k-h2">Twelve sensors per site. <span class="k-tone-dim">Each reports every second.</span></h2></div>

<div class="k-head"><h2 class="k-h2-xl">Built for a day on site</h2><p class="k-head__intro">Everything a two-person team needs to survey a building, in one case.</p></div>

<div class="k-pagehead"><span class="k-pagehead__icon"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg></span><h1 class="k-h1">Specifications</h1></div>
```
With actions: add `<div class="k-head__actions"><a class="k-btn k-btn--primary" href="#">Book a site visit</a></div>` inside `.k-head`.

## States
Static. Buttons inside `.k-head__actions` follow `button.md`. Both modes: colours are roles; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
None. Heads appear with the page; do not stagger heading words.

## Container behaviour
Viewport-based: below 768 px `.k-head` and `.k-head--split` drop the 11/12 cap and the split becomes a single column. The type tokens shrink at the same point (h2-xl and h2 → 25/32, h1 → 36/42), so no class changes are needed.

## Do / Don't
- Do write statement heads two-tone in ONE `<h2>` (`--ink` statement, `.k-tone-dim` qualifier).
- Do keep every heading at 400 (`--head-weight`); size and tone make the hierarchy.
- Do use `--head-gap` between head and content; `--head-gap-lg` only before a large diagram.
- Don't place a `.k-kicker` above a section heading – kickers belong to cards and figures.
- Don't centre long statement heads; centring is for the page head and short heads only.
