# basis – page defaults, layout, type roles, two-tone text, mono voice, surfaces, icons, mode switch

The foundation every other family reads: `html` sets `--page`, body copy 16/22 in `--text-3` and the global focus ring; classes give the layout primitives and the type roles. Every role is 400 (`--head-weight`); hierarchy comes from size and tone.

`@replaces: CSS reset, typography utilities (h1–h6, p, small), container/grid helpers, dark-mode toggle`

## When to use / not for
| Need | Use |
|---|---|
| page width | `.k-container` (content, `--container` 1200) · `.k-container--wide` (header, full figures, `--container-wide` 1360) |
| heading / text role | `.k-display` `.k-h1` `.k-h2-xl` `.k-h2` `.k-title` `.k-lead` `.k-h3` `.k-body` `.k-ui` `.k-small` `.k-micro` |
| statement + qualifier | one heading with `.k-tone-dim` inside |
| technical label | `.k-mono` (+ `--sm` / `--xs`), code line `.k-code` |
| not for | buttons, badges, kickers – those have their own families (button, label) |

## Anatomy
- `.k-container` / `.k-container--wide` – centred width minus `--gutter` / `--gutter-nav`.
- `.k-grid` – 12 columns (`--grid-cols`), gap `--grid-gap` 16.
- `.k-section` – adjacent sections are `--section-gap` apart (128; 80 below 768).
- `.k-stack` (column, gap `--sp-4`) · `.k-cluster` (wrapping row, gap `--sp-2`).
- Type roles: display 65/65 · h1 52/58 · h2-xl 50/55 · h2 36/42 · title 25/32 (`--text-2`) · lead 20/26 · h3 18/24 · body 16/22 (`--text-3`) · ui 14/18 (`--text-2`) · small 12/16 · micro 11/15. `.k-h3--strong` = `--text-strong-weight`.
- `.k-measure` – max line length `--measure-text` (75 characters of the active face).
- `.k-tone-raise` (`--ink`) · `.k-tone-dim` (`--text-3`) · `.k-on-tile` (switches dim/body to `--text-2` on light tiles).
- `.k-mono` – 12/16 `--font-mono`, uppercase, `--ls-label`, `--mono-features`. `[data-label="text"]` (on `<html>` or a section) switches it – and every other label, button, tab, badge, kicker and mock control of the library – to the text voice: text face, normal case, ≥ 12 px. Components read `--label-font` / `--label-case` / `--fs-label*`; never hard-code `--font-mono` + uppercase in page CSS.
- `.k-surface-2` · `.k-tile` (`--surface-3`) · `.k-hairline` · `.k-rule` · `.k-dots` (1 px dot matrix, `--dot`, 16 px pitch).
- `.k-icon` (16, stroke `--icon-stroke`) · `.k-icon--sm` (12) · `.k-tri` (the ▸ marker after links and titles).
- `.k-modus` – Dark/Light switch; buttons carry `data-k-modus` (remembered per viewer).

## Copy-paste HTML
```html
<h2 class="k-h2">Twelve sensors per site. <span class="k-tone-dim">Each reports every second.</span></h2>
<p class="k-body k-measure">Each probe checks itself against a reference cell before the first reading, so a survey never starts on a drifting sensor.</p>
<div class="k-cluster"><span class="k-mono">Survey kit</span><span class="k-mono k-mono--sm">Sensor array</span><span class="k-mono k-mono--xs">Live</span></div>
<p class="k-code">probe calibrate --site north-07</p>
<span class="k-modus" role="group" aria-label="Mode"><button type="button" data-k-modus="dunkel" aria-pressed="true">Dark</button><button type="button" data-k-modus="hell" aria-pressed="false">Light</button></span>
```

## States
- Focus: every focusable element gets `:focus-visible` = `--focus-w` (2 px) solid `--accent`, offset 2 px.
- Selection: `--accent-surface-2` with `--ink` text.
- Mode switch: pressed button = `--surface-hover` fill + `--ink`.
- Both modes: colours are roles. Dark is the default; light mode = `<html data-modus="hell">`, nothing to change in the markup.

## Motion
None here. All motion lives in / (see `motion.md`).

## Container behaviour
Layout primitives are fluid (`min(100% - 2 × gutter, width)`). Below 768 px the token sheet swaps `--gutter` to `--gutter-phone` and shrinks display/h1 to 36/42 and h2-xl/h2 to 25/32 – no class changes needed.

## Do / Don't
- Do keep every heading at one weight (400); scale and tone make the hierarchy.
- Do write statements two-tone inside ONE element (`--ink` + `.k-tone-dim`), never two stacked elements.
- Do set body copy in `--text-3`; on `--surface-hover` / `--surface-3` wrap it in `.k-on-tile` (`--text-2`).
- Do use `.k-mono` for every technical label; `<html data-label="text">` for every non-technical subject (default for those pages).
- Don't bold for emphasis, add shadows in dark mode or draw dashed rules – lines are 1 px solid (`.k-rule`, `.k-hairline`).
- Do let every drawn graphic follow the mode; to keep ONE graphic dark in both modes (your choice per graphic), wrap it in the opt-in art island `.k-art` – e.g. `<div class="k-art" data-grafik><pre class="k-ascii k-ascii--fill" data-k-art="bars" …></pre></div>`.
