# Stage – the dark product stage, the app window, tile stages, closing tile

THE signature: a dark art panel (radius 21) on the light page. Layers: art base → own brushed-metal light field (`art/buehne-1…3`) → veil → 56 px registration grid with plus marks → grain → exactly one dark app window. The stage is brand art: identical in both modes (`data-kunst-insel`).

`@replaces: hero screenshot, product image, device mockup, feature illustration`

## When to use / not for
| Class | When |
|---|---|
| `.k-stage` | under a page head (full width) or a showcase tab; one window per stage |
| `.k-stage--flush` | window cut at the bottom edge (long scenes) |
| `.k-stage--tile` | square product tile (4 per row); the window fills the tile |
| `.k-stage--wide` | 16:9 stage for a dashboard |
| `data-tex="2|3"` | other light field; alternate on one page, never the same twice in a row |
| `data-k-zoom` | home hero only: the window grows with scroll |
| `.k-window` (+ `--quiet`) | the app window: bar (3 dots, mono title, live dot) + body; `--k-window-w` sets its width |
| `.k-tile-dark` | left tile of the closing pair |
| not for | photos, logos, decorative empty panels – a stage always carries a real scene |

## Motion
- Entrance: `data-k-play` on the stage, `data-reveal` on the window → rises 80 px in 850 ms out-quint, once.
- Idle loop: the live dot in the bar pulses (`.k-window__live`), terminals blink a caret, graphs drift 3 px – only while on screen, never under reduced motion. Never put the loop on the element that has the entrance.

## Copy-paste HTML
```html
<div class="k-stage" data-kunst-insel data-k-play>
 <div class="k-window" data-reveal style="--k-window-w:880px">
 <div class="k-window__bar"><span class="k-window__dots"><i></i><i></i><i></i></span><span class="k-window__title">relay — ~/projects/ledger</span><i class="k-window__live" aria-hidden="true"></i></div>
 <div class="k-window__body"><div class="k-app"></div></div>
 </div>
</div>
```

## Do / Don't
- Do fill ≥ 40 % of the stage with the scene (checker V2 ≥ 35 %).
- Do write real content for the user's subject (file names, rows, numbers) – never placeholder words.
- Don't put text outside the window on the stage; don't stack two windows unless one is `--float`.
- Don't recolour the stage in dark mode.
