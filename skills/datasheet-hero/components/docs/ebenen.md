# ebenen – layered scenes, edge cards, body loops

CSS (+ `.k-randkarte`, `.k-icontile`, `.k-iconrow` ), JS loops in (`zeiger`, `lesen`, `fuell`) and (`cycle`, `count`, `tick`, `route`). Demo `#ebenen` in the catalog; pattern T21.

**Job:** show the product **in the moment something happens** (character C1): a working view plus the result of this moment, in ≥ 3 layers, one accent data area (C2), a body loop that moves the graphic and never its labels (C4).

## Layers (back → front)
| Layer | Class | Take it when | Why |
|---|---|---|---|
| ghost / ground | `.k-geist` (opaque, 3 skeleton bars of jumping width) | a window or list has "more of the same" behind it | depth without a shadow; never translucent |
| main = the working view | `.k-ebenen__main > …` (console, ticket, list, calendar, heatmap, chart) | always, exactly one | the subject at work |
| event | `.k-ereignis` (`--akzent` · neutral · `data-ton="2"`) | something was just confirmed, sent, reached, signed off | the moment that proves the benefit |
| reading | `.k-chart__lesen` (cross + point + tip) on `.k-kurve` | the value at a point in time is the statement | the eye reads the curve through the tip |
| quota | `.k-quote` rows with `.k-fuell` | value against a limit | the bar that tips into the warning tone is the statement |
| actors | `.k-ebene` + `.k-zeiger` (accent = you, `data-ton="2"` = the other) | two people or things act on one plane | the second actor is the second tone |

## Relations (token · forbidden middle · reason)
- **Event overlap:** `.k-ereignis` overlaps ONE corner of the main object by `--sp-6` (`data-ecke`), 15–30 % of its own size. Never 0–8 px (looks like a near miss), never over a content row's text (it may cover padding, chart area or ghost rows). *Why:* overlap reads as "on top of the product"; a covered row hides information.
- **Edge band:** the set keeps ≥ `--card-pad` free on every open side, or is cut by the card edge (`data-sitz`). *Why:* inside OR cropped, never in between.
- **Main width:** `--ebenen-main-w` = the main object's content width (set per scene); the event card is `max-content` up to `--ebenen-sat-w`. *Why:* front windows are as wide as their content, not a share.
- **Phone:** below 300 px of container width the event card stacks under the main object, the ghost hides. *Why:* overlap on a phone covers content.
- **One accent area per scene:** the event card, the area under the curve, or the bar at its limit – never two. *Why:* one focus.

## Loops – vary by content (C4)
| Content | `data-k-loop` | What moves | Never |
|---|---|---|---|
| a result arrives | `ereignis` | the event card wipes out and back (opaque clip, it overlaps) | opacity fade over the main object |
| a value over time | `lesen` | cross, point and tip step along the curve; the tip value swaps | moving the axis labels |
| value against a limit | `fuell` | bars grow in steps; one tips to `--error` at its limit | rotating the rows |
| two actors | `zeiger` | named pointers walk their points | more than one pointer per actor |
| a status moves through steps | `cycle` | `.is-on` walks the items | rotating a fixed-order list |
| a figure counts up | `count` | the number and its ring | — |
| hand-off along a route | `.k-fluss` | a dot runs the connector | a line ending in the void |
A spinner or halo (`ping`) only where something is really live, at most once per page. Reduced motion shows the end state.

## Markup
```html
<div class="k-ebenen" data-grafik data-k-play data-k-loop="ereignis" style="--ebenen-main-w: 360px">
 <div class="k-geist" aria-hidden="true"><i></i><i></i><i></i></div>
 <div class="k-ebenen__main" data-k-part> …ticket / list / console… </div>
 <div class="k-ereignis k-ereignis--akzent" data-ecke="oben-rechts" data-k-part>
 <span class="k-ereignis__icon"><svg class="k-icon" viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6"/></svg></span>
 <span class="k-ereignis__body"><span class="k-ereignis__title">Booked · 15:30</span><span class="k-ereignis__sub">Chair 2</span></span>
 </div>
</div>
```
Edge card: `article.k-randkarte >.k-randkarte__head +.k-randkarte__art[data-sitz="unten|unten rechts|voll|mitte"]`.

## Good / bad
- Good: ticket with "Packed" lit, an accent card "Van 3 left · 06:12" over its top-right corner, a ghost sheet behind.
- Bad: the ticket alone, centred on a grey box, with a halo pulsing on it – one layer, no moment, a spinner that says nothing.

## Checker hooks
A12 skips `.k-ereignis` over its own main object (wanted stack); A11 honours `data-sitz`/`data-k-crop`; A8+D2 edge band and centring stay hard for every set that is not seated. Visual review: event over a content row? same loop twice in a row? anything 0–8 px from an edge?
