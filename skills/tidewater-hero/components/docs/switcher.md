# wechsler – showcase tabs, segment tabs, FAQ accordion, quote switcher, carousel dots

`@replaces: tabs, product tour, filter tabs, FAQ, testimonial slider`

## When to use / not for
| Class | When |
|---|---|
| `.k-tabs` + `.k-tab` (in `.k-tabs-scroll`) | 3–5 views of one product; each tab: numbered label, title, mono line; one stage below switches |
| `.k-seg` | filter row above a list (news, jobs); counts in `<sup>` |
| `.k-faq` + `details.k-acc` | FAQ: head left (5 columns), rows right; height animates 300 ms; plus turns into a cross; the row's top line turns ink on hover |
| `.k-switch` + `.k-switch__nav` + `.k-dots` | 2–6 quotes in one slot; dots stretch 8 → 32 px |
| `.k-seg` in `.k-footer__meta` | language switch in the footer (DE / EN as links, `aria-current="page"`): no baseline, band roles, works in both modes |
| `p.k-faq__group.k-label` in `.k-faq__list` | group label for more than 8 questions (air to the hairline is built, T20 doc) |
| not for | navigation between pages |

## Copy-paste HTML
```html
<div class="k-tabs-scroll"><div class="k-tabs" role="tablist" aria-label="Views">
 <button class="k-tab" role="tab" id="t1" aria-controls="p1" aria-selected="true"><span class="k-label k-label--num"><span class="k-label__num">01</span> Spend</span><span class="k-title">Where the hours go</span><span class="k-mono">Per repo and team.</span></button>
</div></div>
<div class="k-tabpanel" role="tabpanel" id="p1" aria-labelledby="t1"></div>
<details class="k-acc"><summary>Does it push to main?</summary><div class="k-acc__body"><p>No. It opens a branch.</p></div></details>
```

## Do / Don't
- Do switch panels with the fade-up (`.k-tabpanel`), never a hard swap.
- Don't autoplay tabs (the source does not); `data-k-auto` exists only on request.
