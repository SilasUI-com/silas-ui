# form – field, select, textarea, search, checkbox, radio, switch, slider, step, inline form, form surface

Measured: field 40 h, padding 4/12, surface `--background`, radius 8, `--shadow-field`, text 14, placeholder muted, label 14/500, required star red. Textarea 60 h. Field → field 24, two fields side by side with 24 gap. Submit = primary M.
Field border as measured: `--line-input` (ink 11.4 %) + `--shadow-field`. In return **always a visible label** (`.k-field__label`, also for the newsletter; `k-sr-only` only for search with a magnifier) and focus ≥ 3:1 (check rule K2). Checkboxes/switches: `--line-control` (≥ 3:1). ⚑ Stricter than measured: error text `--danger-text` (≥ 4.5:1).

**Motion in one line:** focus immediate without animation (border `--line-input-focus` + ring 2 px `--focus-ring-field`); checkmark/radio dot pop with `--ease-pop` in 200 ms, switch knob glides 200 ms `--ease-standard`.

## When to use which part
| Need | Component |
|---|---|
| Text, email, number | `.k-input` in `.k-field` |
| Longer text | `.k-textarea` |
| One of many options (> 5) | `.k-select` (native select + chevron) |
| 2–5 options, visible | Radio `.k-check--radio` in `.k-fieldset` – or segment toggle (disclosure) |
| On/off, takes effect immediately | Switch `.k-switch` |
| Consent, multiple choice | Checkbox `.k-check` |
| Amount in a range | Slider `.k-range` (value in mono next to it) |
| Small whole number (seats) | Stepper `.k-stepper` |
| Search in a list/directory | `.k-input-group` + `.k-input--sm` (34 h) |
| Newsletter, one address | Inline form `.k-inline-form` |
| Contact/demo form | `.k-form-surface` (gray, padding 40, gap 24) |

```html
<form class="k-form-surface" action="…">
 <div class="k-form-row">
 <div class="k-field">
 <label class="k-field__label" for="vn">First name<span class="k-field__req" aria-hidden="true">*</span></label>
 <input class="k-input" id="vn" name="vorname" autocomplete="given-name" required>
 </div>
 <div class="k-field">
 <label class="k-field__label" for="nn">Last name</label>
 <input class="k-input" id="nn" name="nachname" autocomplete="family-name">
 </div>
 </div>
 <div class="k-field">
 <label class="k-field__label" for="mail">Email</label>
 <input class="k-input" id="mail" type="email" autocomplete="email" aria-describedby="mail-e">
 <p class="k-field__error" id="mail-e"><svg class="k-icon k-icon--s" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg> Please enter a complete address.</p>
 </div>
 <div class="k-field">
 <label class="k-field__label" for="team">Team size</label>
 <div class="k-select">
 <select class="k-select__control" id="team"><option>1–10</option><option>11–50</option></select>
 <svg class="k-icon k-select__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>
 </div>
 </div>
 <div class="k-field">
 <label class="k-field__label" for="msg">Message</label>
 <textarea class="k-textarea" id="msg"></textarea>
 <p class="k-field__hint">We reply within one business day.</p>
 </div>
 <div class="k-form-actions"><button class="k-btn" type="submit">Send request</button></div>
</form>

<form class="k-inline-form" action="…">
 <label class="k-field__label" for="nl">Your email</label> 
 <div class="k-inline-form__row">
 <input class="k-input" id="nl" type="email" autocomplete="email" placeholder="name@company.com">
 <button class="k-btn" type="submit">Subscribe</button>
 </div>
 <p class="k-inline-form__note">Once a month. Unsubscribe any time.</p>
</form>

<label class="k-check"><input class="k-check__input" type="checkbox"><span class="k-check__box"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg></span><span class="k-check__text">Report by email<span class="k-check__desc">Once a week</span></span></label>
<fieldset class="k-fieldset">
 <legend class="k-field__label">Billing</legend>
 <label class="k-check k-check--radio"><input class="k-check__input" type="radio" name="abr" checked><span class="k-check__box"></span><span class="k-check__text">Monthly</span></label>
 <label class="k-check k-check--radio"><input class="k-check__input" type="radio" name="abr"><span class="k-check__box"></span><span class="k-check__text">Yearly</span></label>
</fieldset>
<label class="k-switch"><input class="k-switch__input" type="checkbox" role="switch"> Notifications</label>

<div class="k-range-row">
 <label class="k-sr-only" for="rg">Runs per month</label>
 <input class="k-range" id="rg" type="range" min="0" max="100" value="40" data-k-format="{v} k">
 <output class="k-range-row__value" data-k-range-out="rg">40 k</output>
</div>
<div class="k-stepper" data-k-stepper>
 <button class="k-stepper__btn" type="button" data-k-step="-1" aria-label="Decrease amount"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg></button>
 <input class="k-stepper__input" type="number" min="1" max="50" value="3" aria-label="Seats">
 <button class="k-stepper__btn" type="button" data-k-step="1" aria-label="Increase amount"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="M12 5v14"/></svg></button>
</div>

<label class="k-input-group"><span class="k-sr-only">Search</span><svg class="k-icon k-input-group__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg><input class="k-input k-input--sm" type="search" placeholder="Search …"></label>
```

## States
Focus: `:focus-visible` (catalog `.is-focus`). Error: `aria-invalid="true"` on the field **or** `.is-error` on the `.k-field` – then `.k-field__error` appears. Disabled: `disabled` (50 %). On dark (`.k-on-dark`): fields `--dark-card`, border `--dline-input` (≥ 3:1), switch/checkbox inverted. Mobile: fields with 16 px text (no iOS zoom), field pairs stacked, newsletter button full width.

## Do / Don't
- Do: every field with a visible `<label>` (also the newsletter; `.k-sr-only` only for search with a magnifier). Don't: placeholder as the only label.
- Do: error text below the field with `aria-describedby`. Don't: only red color without text.
- Do: keep the border contrast from `--line-input`. Don't: a custom, lighter border.
- Do: submit = primary M (in the surface) or L (alone). Don't: secondary as submit.

## Calculator with live result `[data-k-calc]`
Container with fields (`name` without hyphen) and outputs `[data-k-calc-out="punkte * 39"]` (numbers, field names, `+ - * / `, `min`/`max`/`round`). Format `data-k-calc-format="int|eur|pct|dec1"`, suffix `data-k-calc-suffix`. Result role `.k-calc-result` (`__label`, `__value` = metric role); wrapper with `aria-live="polite"`. `.k-range-row__value` is updated along. Only a sample calculation with numbers from the brief, no invented results.

```html
<form data-k-calc>
 <div class="k-range-row"><input type="range" name="punkte" min="24" max="200" value="64"><span class="k-range-row__value">64</span></div>
 <div class="k-calc-result" aria-live="polite"><p class="k-calc-result__label">Package per month</p><p class="k-calc-result__value" data-k-calc-out="punkte * 39" data-k-calc-format="eur"></p></div>
</form>
```
