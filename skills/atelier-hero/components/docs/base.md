# basis – Type roles, role variables, icon, link

Heads Momo Trust Sans 400 (46/50 · 40/44 · 32/41.6), lead Hanken Grotesk 20/28, text Inter 16/24 · 15/22 · 14/20 · 13/18 · 12/16, labels Geist Mono 11 uppercase +0.12 em. `.k-on-dark` swaps the role variables.

CSS. `@replaces` raw `h1`–`h6` styling, ad-hoc font sizes.

## When to use
| Class | When |
|---|---|
| `.k-display` | one H1 per page (hero) |
| `.k-h2-lg` / `.k-h2` | section heads: 40 for the big statements, 32 for the rest |
| `.k-lead` | the one line under a hero or section head |
| `.k-body` / `.k-body-sm` | running text / card descriptions |
| `.k-label` | mono eyebrow, lane labels, column heads |
| `.k-mono` | ids, figures in mocks, terminal lines |
| `.k-on-dark` | wrap any dark band; components follow |

## Copy-paste HTML
**Heads and lead (light)**
```html
<div class="k-stack">
 <h1 class="k-display">Close the month without the spreadsheet chase</h1>
 <h2 class="k-h2-lg">Every open item, owned to the end</h2>
 <h2 class="k-h2">From a stuck payment to a settled case</h2>
 <p class="k-lead">Agents follow your rules, ask when a step needs a person and log what they did.</p>
</div>
```

**Text roles**
```html
<div class="k-stack k-stack--sm">
 <p class="k-label">How it works</p>
 <h3 class="k-h3">Matched across three systems</h3>
 <p class="k-body">Each morning the run lines up bank lines, ledger entries and processor files, then opens a case for anything that does not agree.</p>
 <p class="k-body-sm">Card description at 15/22 in ink 70 %.</p>
 <p class="k-ui">Navigation and UI text at 14/20.</p>
 <p class="k-small">Lists inside cards at 13/18.</p>
 <p class="k-caption">Meta and captions at 12/16 in ink 60 %.</p>
 <p class="k-mono">INV-3311 · €74.90 · held</p>
 <div class="k-cluster k-cluster--md"><span class="k-ui"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span><a class="k-link" href="#">Inline text link</a><span class="k-ui k-accent-text">Accent text ⚑ 4.7:1</span></div>
</div>
```

**On dark (role swap)**
```html
<div class="k-demo__dark k-on-dark k-stack">
 <p class="k-label">Governance</p>
 <h2 class="k-h2">Every action inside the limits you set</h2>
 <p class="k-body">Body on dark at white 55 %, meta at 50 %, hairlines at white 8 %.</p>
 <a class="k-link" href="#">Read the policy</a>
</div>
```

## Do / Don't
- Do: one head family (`--font-head`, 400) at every level; contrast from size and family.
- Do: alpha steps of ink (70/60 %) for secondary text, so the warm hue stays.
- Don't: bold heads, extra weights, grey hex values.
- Don't: fade headings or text in on scroll (the source never does).
