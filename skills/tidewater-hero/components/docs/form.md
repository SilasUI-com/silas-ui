# form – hairline fields, select, checkbox, inline row

Field 40 px on the card tone, 1 px line, radius 4; label mono caps 12; hover darkens the line; focus ring 1 px like buttons; errors in `--accent-ink` mono.

`@replaces: contact form, demo request, newsletter signup, select, checkbox`

## Copy-paste HTML
```html
<form class="k-form"><label class="k-field"><span>Work email</span><input class="k-input" type="email" placeholder="ada@company.com"></label>
 <label class="k-field"><span>Team size</span><span class="k-select-wrap"><select class="k-select"><option>1–10</option></select></span></label>
 <label class="k-checkline"><input type="checkbox"><span>Send me the changelog</span></label>
 <button class="k-btn k-btn--primary" type="submit"><span>Request a demo</span></button></form>
```

## App settings controls (T36 rows, app screens)
- Field states: filled, placeholder, error (`aria-invalid="true"` + `.k-field__error`), success (`.k-field.is-ok` + hint), read only (`readonly`, sunken tone), disabled (`disabled`, sunken tone, quiet text).
- Switch: `<label class="k-switchline"><span>Evening reminder</span><input class="k-toggle" type="checkbox" role="switch" checked></label>` – on = ink track, off = hairline track, disabled = half opacity.
- Radio: `<label class="k-checkline"><input type="radio" name="r" checked><span>4-7-8</span></label>` – ring + ink dot.
- Choice tiles: `<fieldset class="k-choices" aria-label="Voice"><label class="k-choice"><input type="radio" name="v" checked><b>Lea</b><span>Calm, low</span></label>…</fieldset>` – chosen = ink border + the accent dot.

## Do / Don't
- Do wrap every select in `.k-select-wrap` (the chevron sits there, not under the text).
- Do keep field → field at 21 px (`--sp-5`).
- Don't place forms on the stage or the band. Exception: the newsletter row in the footer (below).

## Footer variant (newsletter)
`<form class="k-footer__news"><label class="k-field"><span>Monthly notes</span><div class="k-inline"><input class="k-input" type="email" aria-label="Email"><button class="k-btn k-btn--light" type="submit"><span>Subscribe</span></button></div></label><p class="k-small">One mail a month.</p></form>` as a direct child of `.k-footer`, after `.k-footer__cols`. It sits in the right column under the link columns, its foot aligned with the contact block on the left. The controls follow the SURFACE, not the page: the field is a faint on-band tint of the footer with a 50 % on-band border (≥ 3: 1), text, placeholder and focus in the on-band roles, the button is `.k-btn--light`; label and note read `--on-band-2`. Reason: the footer is dark in light mode and light in dark mode – a field in the page's card tone sat black on the light footer and white on the dark one.
