# form – Form fields (underline), checkbox, inline form

Underline fields: ink 15 % line (follows the source, owner K2), visible label 13/18, focus = ink underline 2 px (≥ 3:1), field to field 24. Newsletter / closing-band form = `.k-form--inline`.

CSS. `@replaces` raw `<input>`, `<select>`, `<textarea>`.

## When to use
| Class | When |
|---|---|
| `.k-form` | the one main form of a page (contact, demo request) |
| `.k-field` + `.k-input` / `.k-select` / `.k-textarea` | every field, always with a visible `.k-field__label` |
| `.k-check` | consent and options |
| `.k-form--inline` | one field + one action (newsletter, closing band) – a variant, no own tokens |

## Copy-paste HTML
**Contact form**
```html
<form class="k-form" action="#">
 <div class="k-form__row">
 <label class="k-field"><span class="k-field__label">Full name</span><input class="k-input" name="name" autocomplete="name" required></label>
 <label class="k-field"><span class="k-field__label">Work email</span><input class="k-input" type="email" name="email" autocomplete="email" required><span class="k-field__msg">We reply within one working day.</span></label>
 </div>
 <label class="k-field"><span class="k-field__label">Team size</span><span class="k-selectbox"><select class="k-select" name="size"><option>1–20</option><option>21–200</option><option>200+</option></select></span></label>
 <label class="k-field"><span class="k-field__label">What should agents take over?</span><textarea class="k-textarea" name="msg" rows="3"></textarea></label>
 <label class="k-check"><input type="checkbox" name="ok" required> I agree to be contacted about this request.</label>
 <div><button class="k-btn k-btn--primary" type="submit">Send request</button></div>
 <p class="k-form__done" hidden><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg> Thanks – we will be in touch.</p>
</form>
```

**Invalid field**
```html
<div class="k-form"><label class="k-field is-invalid"><span class="k-field__label">Work email</span><input class="k-input" type="email" value="name@" aria-invalid="true"><span class="k-field__msg">Enter a full email address.</span></label></div>
```

**Inline (newsletter, closing band)**
```html
<div class="k-demo__gray k-stack"><p class="k-ui">Monthly notes on running finance with agents.</p><form class="k-form k-form--inline" action="#"><label class="k-field"><span class="k-field__label">Work email</span><input class="k-input" type="email" name="email" required></label><button class="k-btn k-btn--primary" type="submit">Subscribe</button><p class="k-form__done" hidden><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg> Subscribed.</p></form></div>
```

## Do / Don't
- Do: visible labels, focus ring/underline ≥ 3:1, messages under the field.
- Do: one main form per page; a closing band may carry one inline field.
- Don't: boxed fields or placeholder-only labels.
- Don't: two forms in one section.
