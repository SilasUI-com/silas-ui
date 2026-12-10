# button – mono caps buttons, split button, install pill, text link

UPPERCASE mono 14, 31 px high, radius 3, pad 14. Hover swaps fill and text in 150 ms and fades in a 45° hatch that slides (2 s linear). Header buttons are small (25 px, 12 px label).

`@replaces: CTA button, header buttons, download split button, "copy install command" field, arrow link`

## When to use / not for
| Class | When |
|---|---|
| `.k-btn--primary` | the one main action (ink fill) |
| `.k-btn--ghost` | second action (hairline outline) |
| `.k-btn--light` | on the dark band, the closing tile or a stage |
| `.k-btn--sm` | header only |
| `.k-split` | main action + platform chevron |
| `.k-cmd` | install command under a hero CTA (`<code>` + copy button) |
| `.k-link` | mono arrow link at the end of a card or row |
| not for | tabs (wechsler), filter rows (`.k-seg`) |

## Copy-paste HTML
```html
<div class="k-btn-row"><a class="k-btn k-btn--primary" href="#"><span>Start a run</span></a><a class="k-btn k-btn--ghost" href="#"><span>Book a demo</span></a></div>
<span class="k-cmd"><code>curl -fsSL get.example.dev | sh</code><button type="button" aria-label="Copy command"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/></svg></button></span>
<a class="k-link" href="#">Read the guide <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
```

## App states
- Busy: `aria-busy="true"` and a verb in the label (`Saving`, `Downloading 3`); a small ring turns before the label.
- Disabled: `disabled` (or `aria-disabled="true"` on links), half opacity.
- Danger: `.k-btn--danger` for destructive actions (delete account, remove data) – outline in the error ink, one per view, never the screen's primary.

## Do / Don't
- Do wrap the label in `<span>` (it stays above the hatch layer).
- Do keep labels to 1–3 words; buttons never wrap.
- Don't lift or scale on hover; the hatch is the only extra motion.
- Icons inside buttons are 12 px with stroke 1.5 (24 viewBox).
