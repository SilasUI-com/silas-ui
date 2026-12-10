# label – kickers, "Fig. n" captions, status badges, numbered spec rows, two-tone rows

The datasheet voice. Kickers name a block, "Fig. n" numbers a figure, badges carry a real state, spec rows and two-tone rows list facts between 1 px rules. Fig. box: 1 px `--line-strong`, radius 1, pad 2/4 (`--fig-pad`), mono 12 `--text-3`. Badge: 16 high (`--badge-h`), pad 1/2 (`--badge-pad`), mono 10, inset ring at 15 % of its tone.

`@replaces: eyebrow text, image caption, status pill/tag, feature list, numbered list`

## When to use / not for
| Need | Use |
|---|---|
| name a card, figure or block | `.k-kicker` (`--accent` variant for one live item) |
| number a figure | `.k-fig` with `.k-fig__no` |
| real status | `.k-badge` + tone modifier |
| numbered datasheet list | `.k-specrows` |
| term + qualifier list | `.k-tonerows` |
| not for | eyebrows above section headings – the style never puts a kicker above an h2 |

## Anatomy
- `.k-kicker` – mono 12 `--text-2`, may end in `.k-tri`. `.k-kicker--accent` – `--accent`.
- `.k-fig` – mono 12 `--text-3`. `.k-fig__no` – the boxed number; it never wraps (nowrap, flex: none) – the caption beside it wraps instead. `.k-fig--inset` – pinned top-left inside a figure (`--sp-2` from the corner), `--page` chip, radius `--r-sm`.
- `.k-badge` – accent tone by default (`--accent` on `--accent-surface`). Tones: `--neutral` (`--text` on `--surface-2`), `--notice`, `--error`, `--info`, `--alt`.
- `.k-dot` – 6 px round marker in the current colour.
- `.k-specrows` / `.k-specrow` – grid: number column `--sp-6`, rows pad `--sp-5`, 1 px rules. `.k-specrow__no` (mono 11 `--text-4`), `.k-specrow__title` (mono 11 `--text-3`), `.k-specrow__text` (second column, `--sp-2` below).
- `.k-tonerows` – 12/16 rows in `--text-3` with `<b>` term in `--ink` (weight stays 400), 1 px top rule. `.k-tonerows--lg` – 14/18, no rules.

## Copy-paste HTML
```html
<span class="k-kicker">Sensor array<span class="k-tri" aria-hidden="true"></span></span>
<span class="k-fig"><span class="k-fig__no">Fig. 2</span>Field kit, open case</span>

<div class="k-cluster">
 <span class="k-badge">Logging</span><span class="k-badge k-badge--neutral">Idle</span><span class="k-badge k-badge--notice">Low battery</span>
 <span class="k-badge k-badge--error">Drift</span><span class="k-badge k-badge--info">Syncing</span><span class="k-badge"><span class="k-dot"></span>Live</span>
</div>

<ol class="k-specrows">
 <li class="k-specrow" aria-current="true"><span class="k-specrow__no">1</span><span class="k-specrow__title">Six-channel probe head</span><p class="k-specrow__text k-small">Temperature, humidity, CO₂, particulates, light and noise from one head.</p></li>
 <li class="k-specrow"><span class="k-specrow__no">2</span><span class="k-specrow__title">40-hour battery</span></li>
</ol>

<ul class="k-tonerows"><li><b>Sealed housing</b> rated for rain and dust</li><li><b>Local export</b> to CSV or JSON</li></ul>
```

## States
- Selected spec row: `aria-current="true"` → title in `--ink`.
- Hover: labels are static; a kicker inside a linked `.k-feature` turns `--ink` on hover (card family).
- Focus / disabled: not interactive by themselves.
- Live badge: add `.k-ping` to the badge; the halo runs while an ancestor is live (`data-k-loop`), see `motion.md`. In datatable live rows `data-k-ping` adds it.
- Both modes: tones are roles (`--notice-surface`, `--error-surface` …); light mode = `<html data-modus="hell">`, nothing to change.

## Motion
None of its own. Badge halo: `--dur-ping` (2000 ms).

## Container behaviour
All inline or single-column; badges never wrap (`white-space: nowrap`). Spec rows keep a fixed number column at any width.

## Do / Don't
- Do use the mono voice for kickers, Fig. captions and badges (uppercase, tracked).
- Do keep two-tone rows in one element: term in `<b>` (`--ink`), qualifier in the dim body tone.
- Do reserve the accent badge for the active/live state; idle = `--neutral`.
- Don't bold terms – `<b>` stays 400; tone carries the emphasis.
- Don't round badges into pills – radius 1 (`--r-xs`); `--r-pill` is only for dot markers.
- Do let every badge, chip and filter chip hug its content in any parent (`width: fit-content; flex: none; max-width: 100%` – default ). *Why:* a stretched pill in a grid or column reads as a bar, not a label.
- Don't let a `.k-fig__no` box wrap ("FIG." / "4") – it is `nowrap; flex: none`; the caption beside it wraps.
- Initials (`.k-av`): ≈ 3/8 of the circle (`font-size: max(label-xs, var(--av) ×.375)`), line-height 1.4, tracking 0 – the mono label tracking never reaches initials. *Why:* tracked initials sit off-centre and look like a code.
