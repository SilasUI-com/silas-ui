# graphic – Mock primitives (mini scale)

Terminal (dark 90 %, r8, mono 12/18, meaning colours), white mock card (r6, 14/16/16, head 13/500 + meta over a divider, rows 34), dark panel with day strip and typing dots, person chip, scene fragment, flow with drawn connectors.

CSS. `@replaces` hand-drawn mock markup.

## When to use
| Class | When |
|---|---|
| `.k-terminal` | an agent's steps or a rule set as log lines; `--light` on beige |
| `.k-mockcard` + `.k-mrow` | a list of records with id, value and state |
| `.k-feed` in `.k-mini` | a case history (timeline); see |
| `.k-darkpanel` / `.k-days` / `.k-namechip` | work in progress on a dark hero |
| `.k-frag` | loose work items for the scatter → board scene (T9) |
| `.k-flow` | sources → product → destinations, any number of lanes |
| `.k-stage` | the frame of a standalone graphic |

## Copy-paste HTML
**Terminal**
```html
<div class="k-stage k-mini" data-grafik style="min-height:0"><ol class="k-terminal" data-k-play>
 <li class="k-terminal__line k-terminal__line--cmd" data-reveal>/intake</li>
 <li class="k-terminal__line k-terminal__line--mute" data-reveal>└ 63 supplier invoices since Monday</li>
 <li class="k-terminal__line" data-reveal>› 58 matched to a purchase order</li>
 <li class="k-terminal__line" data-reveal>› 5 missing a goods receipt</li>
 <li class="k-terminal__line k-terminal__line--warn" data-reveal>✦ 5 queries sent · replies due Thu</li>
</ol></div>
```

**Mock card with rows**
```html
<div class="k-stage k-mini" data-grafik data-k-play style="min-height:0"><div class="k-mockcard">
 <div class="k-mockcard__head"><p class="k-mockcard__title">Supplier invoices · week 49</p><p class="k-mockcard__meta">412 lines</p></div>
 <ul class="k-mockcard__rows">
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3307</span><span class="k-mrow__amt">€1,860.00</span><span class="k-status k-status--success">Paid</span></li>
 <li class="k-mrow is-flag" data-reveal="rise"><span class="k-mrow__ref">INV-3311</span><span class="k-mrow__amt">€74.90</span><span class="k-status k-status--danger">VAT missing</span></li>
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3318</span><span class="k-mrow__amt">€2,415.30</span><span class="k-status k-status--success">Paid</span></li>
 <li class="k-mrow" data-reveal="rise"><span class="k-mrow__ref">INV-3320</span><span class="k-mrow__amt">€508.00</span><span class="k-status">Due Fri</span></li>
 <li class="k-mrow is-flag" data-reveal="rise"><span class="k-mrow__ref">INV-3324</span><span class="k-mrow__amt">€96.40</span><span class="k-status k-status--danger">Billed twice</span></li>
 </ul>
</div></div>
```

**Dark panel · day strip · person chip**
```html
<div class="k-stage k-on-dark k-mini" data-grafik data-k-play style="background:var(--dark);min-height:0;display:flex;flex-direction:column;gap:var(--sp-3);align-items:flex-start"><span class="k-namechip" data-reveal>Ines Duarte<small>AP lead · online</small></span><div class="k-darkpanel" data-reveal><div class="k-darkpanel__body"><div class="k-days" style="--n:5"><span class="k-days__day is-done">Mon<span class="k-days__track"></span></span><span class="k-days__day is-done">Tue<span class="k-days__track"></span></span><span class="k-days__day is-now">Wed<span class="k-days__track"></span></span><span class="k-days__day">Thu<span class="k-days__track"></span></span><span class="k-days__day">Fri<span class="k-days__track"></span></span></div></div><div class="k-darkpanel__foot" data-k-loop><span class="k-dots"><i></i><i></i><i></i></span>Reading reply<span class="is-accent">Due 2d</span></div></div></div>
```

**Scene fragments**
```html
<div class="k-stage k-on-dark" data-grafik data-k-play style="background:var(--dark-deep);min-height:0;display:flex;flex-wrap:wrap;gap:var(--sp-3)"><div class="k-frag" data-reveal><p class="k-frag__tag">Ticket 5512 · open</p><p class="k-frag__text">“Our refund from last week still has not arrived.”</p></div><div class="k-frag k-frag--light"><p class="k-frag__tag">Ledger · batch 49</p><p class="k-frag__mono">INV-3307 €1,860 ✓</p><p class="k-frag__mono is-accent">INV-3311 €74.90 ?</p></div><div class="k-frag"><p class="k-frag__tag">Due</p><p class="k-frag__mono">1d 6h left</p><span class="k-frag__track"><span></span></span></div></div>
```

**Flow (lanes → hub → lanes)**
```html
<div><div class="k-flow__labels"><p class="k-label">Your sources</p><p class="k-label">Does the work</p><p class="k-label">Your tools</p></div><div class="k-flow" data-grafik data-k-play><div class="k-flow__in"><ul class="k-lanes" data-reveal><li class="k-lane"><p class="k-lane__label">Ledger</p><div class="k-lane__items"><span class="k-chip">ERP suite</span></div></li><li class="k-lane"><p class="k-lane__label">Banks</p><div class="k-lane__items"><span class="k-chip">Bank feed</span></div></li><li class="k-lane"><p class="k-lane__label">Data</p><div class="k-lane__items"><span class="k-chip">Warehouse</span></div></li></ul></div><div class="k-flow__hub" data-reveal><span class="k-flow__tile"><svg class="k-glyph" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M3 1h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.5 4.5v9h2.6v-3.2h1.2l2.1 3.2h3l-2.5-3.6a2.9 2.9 0 0 0-1.4-5.4H6.5Zm2.6 2.2h1.8a.95.95 0 0 1 0 1.9H9.1V7.7Z"/></svg><span class="k-flow__pulse"></span></span><p class="k-label">Agents</p></div><div class="k-flow__out"><ul class="k-lanes" data-reveal><li class="k-lane"><p class="k-lane__label">Customers</p><div class="k-lane__items"><span class="k-chip">Help desk</span></div></li><li class="k-lane"><p class="k-lane__label">Teams</p><div class="k-lane__items"><span class="k-chip">Team chat</span></div></li></ul></div></div></div>
```

## Do / Don't
- Do: `data-reveal` on every part of a graphic (object, satellites, rows, chips, tiles, terminal lines) inside a `data-k-play` parent – they all get the ONE entrance (rise 10 px out of a 4 px blur, 600 ms, reading order, 100 ms apart; GRAPHICS §G.5). Values `objekt` / `satellit` / `rise` are aliases.
- Do: flow dots are centred on their line by the offset-path anchor; never add a margin or translate to `.k-flow__dot`.
- Do: real content in every mock (ids, amounts, states), ≥ 2 grey steps, meaning colours only for state.
- Do: mono for ids and terminal lines; Inter for labels in cards.
- Don't: skeleton bars in the focus (only in background fragments).
- Don't: labels like "Illustration" on mocks.
