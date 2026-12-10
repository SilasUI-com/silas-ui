# form – request form panel, fields, choice controls, check list

A form panel on `--surface-2` with a 1 px `--line` frame and radius 4 (`--r`): labels 14 in `--text-2` above 40-high fields (`--field-h`) on `--page`, two columns that fold to one by the form's own width, a rule before the notes, and a footer strip with the submit button right-aligned. The base field (`.k-field`, `.k-field-label`) lives in and is shared.

`@replaces: generic contact form, form builder styles, custom checkbox/radio, feature checklist`

## When to use / not for
| Need | Use |
|---|---|
| contact / request form | `.k-form` panel |
| single email row (newsletter) | `.k-subscribe` (navfoot) |
| option choice | `.k-check` with checkbox or radio |
| "what you get" list beside a form | `.k-checklist` |
| not for | filters in tables (filterchip) or settings toggles (native family) |

## Anatomy
- `.k-form` – panel, container (`container-type: inline-size`).
- `.k-form__body` – 2-column grid, gap 20 / 12 (`--sp-5` / `--sp-3`), pad `--sp-5`.
- `.k-fieldset` – label + field + help/error column, gap `--sp-2`.
- `.k-form__full` – spans both columns. `.k-form__rule` – 1 px `--line` divider across both columns.
- `.k-form__foot` – footer strip, rule above, actions right; `.k-form__note` pushes a note/checkbox to the left.
- `.k-field` (on `--page` inside a form) · `.k-field-label` · `.k-textarea` (min 120) · `.k-select` (drawn chevron in `--text-3`).
- `.k-help` – 12/16 `--text-3`. `.k-error` – 12/16 `--error`.
- `.k-check` – label wrapping a 16 px square (`--sp-4`) checkbox or round radio, edge `--line-raise`.
- `.k-checklist` – rows 14 in `--text`, each with a 12 px accent check circle.

## Copy-paste HTML
```html
<form class="k-form">
 <div class="k-form__body">
 <div class="k-fieldset"><label class="k-field-label" for="f1">Your name</label><input class="k-field" id="f1" autocomplete="name"></div>
 <div class="k-fieldset"><label class="k-field-label" for="f2">Work email</label><input class="k-field" id="f2" type="email" autocomplete="email"></div>
 <div class="k-fieldset"><label class="k-field-label" for="f3">Sites to survey</label><select class="k-field k-select" id="f3"><option>1–3</option><option>4–10</option><option>More than 10</option></select></div>
 <div class="k-fieldset"><label class="k-field-label" for="f4">Start date</label><input class="k-field" id="f4"><span class="k-help">A rough month is enough.</span></div>
 <div class="k-form__rule"></div>
 <div class="k-fieldset k-form__full"><label class="k-field-label" for="f5">Notes</label><textarea class="k-field k-textarea" id="f5"></textarea></div>
 </div>
 <div class="k-form__foot"><label class="k-check k-form__note"><input type="checkbox" checked> Send me the field manual</label><button class="k-btn k-btn--primary" type="submit">Submit</button></div>
</form>
<ul class="k-checklist"><li>Survey plan within two days</li><li>Kit delivered and set up</li><li>Report with every reading</li></ul>
```
Error: `<input class="k-field" aria-invalid="true" aria-describedby="e1"><span class="k-error" id="e1">Enter a full postcode.</span>`

## States
- Field hover: edge `--line-strong` → `--line-raise` (instant).
- Field focus: edge `--accent-3` + 1 px `--accent-3` ring, no outline.
- Invalid: `aria-invalid="true"` → edge `--error`; message in `.k-error`.
- Placeholder: `--text-4` (decor only – never the only label).
- Check/radio checked: `--accent-surface` fill, `--accent` edge, 6 px `--accent` mark; focus = `--focus-w` `--accent` ring, offset 2 px.
- Disabled submit: see `button.md`.
- Both modes: colours are roles; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
None. Hover and focus change tone instantly; no animated labels.

## Container behaviour
`.k-form` is its own container: at ≤ 520 px wide the body folds to one column, whatever the viewport. Fields are `width: 100%` of their cell.

## Do / Don't
- Do give every field a visible `.k-field-label` above it; placeholders are hints, not labels.
- Do keep one primary submit in the footer strip, right-aligned (`.k-btn--primary`).
- Do keep 1 px edges and radius 1 (`--r-xs`) on fields; panel radius 4 (`--r`).
- Don't use shadows or filled grey fields in dark mode – fields sit on `--page` inside the `--surface-2` panel.
- Don't set labels in the mono voice; labels are 14 text voice, buttons are mono.
