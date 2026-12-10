# motion – entrance, content swap, tabs, idle loops, text art, marquee

The measured motion system as CSS states driven by one global `K`. Transform and opacity only: parts fade, they do not rise or blur; tab panels shift 8 px on x. Everything stops under reduced motion (`--motion-on: 0` zeroes the `--dur-*` transition values; js skips loops, autoplay and staggers). No demo file – the API below is the contract.

`@replaces: animation library (AOS, GSAP scroll reveals), tab script, typewriter plug, marquee plugin`

## When to use / not for
| Need | Use |
|---|---|
| a graphic or mock appears | `data-k-play` on its box |
| mock content changes | `K.swap(el, html)` |
| tabs anywhere | `[role=tablist]` + `[role=tab][aria-controls]` (handled automatically) |
| keep a graphic alive | `data-k-loop="caret|ping|art|type"` |
| logo strip | `.k-marquee` > `.k-marquee__track` |
| not for | hover effects (hover is instant, `--dur-hover` = 0) or scroll-jacking |

## Anatomy / API
- `data-k-play` – plays once when 30 % visible. Parts = every `[data-k-part]`, else the children of `[data-k-parts]`, else the box's children. Each gets `.k-part` → `.is-in`: opacity 0 → 1 over `--dur-enter-g` (350 ms) `--ease-out`, in reading order (top, then left), `--enter-stagger` (150 ms) apart. `--enter-y` and `--enter-blur` are 0.
- `K.play(el)` – replay the entrance manually.
- `K.swap(el, html)` – old content fades out (`.k-swap-out`, `--dur-swap` 300 ms), new fades in (`.k-swap-in`, then `--dur-enter-g`). Never a hard swap.
- ow(el)` / `K.hide(el)` – fade via `.k-hide` over `--dur-base` (150 ms), then toggles `hidden`.
- `K.selectTab(tab, user)` – old panel gets `.k-tab-out` (opacity 0, x −`--tab-shift`, `--dur-base`), new panel `.k-tab-in` (from +`--tab-shift`); a `[data-k-play]` inside the new panel replays. Arrow Left/Right move between tabs. `.k-tabs-scroll` keeps the active tab centred.
- `data-k-autoplay` – tab tour every `--dur-autoplay` (4000 ms); stops after a user click, pauses on hover/focus, offscreen and under reduced motion.
- `data-k-loop` – one IntersectionObserver adds `.is-live` while visible and not hovered. `.k-caret` blinks (`--dur-caret` 800 ms, step-end); `.k-ping` halo (`--dur-ping` 2000 ms, `--ease-menu`, scale 1.08 / 1.4, fades).
- `data-k-loop="type"` – types each `[data-k-line]` (one character per `--art-step-type` / 6), holds, replays. No-JS and reduced motion keep the full text.
- `K.art(el, frames|fn, step)` – steps a `<pre>` through discrete frames; default step `--art-step-cell` (240 ms). Other measured steps: `--art-step-noise` 160 ms, `--art-step-trace` 1800 ms. Never tweened.
- `K.marquee(strip)` – clones the set until one copy covers the strip (at least 1440), moves exactly one copy width at `--marquee-speed` (20 px/s). Clones are `inert` + `aria-hidden`.

## Copy-paste HTML
```html
<div class="k-console" data-k-play data-k-loop="caret">
 <div class="k-console__body" data-k-parts>
 <span><span class="p">~&gt;</span> survey start --site north-07</span>
 <span class="dim">probes found 6</span>
 <span class="ok">logging to /data/north-07</span>
 <span><span class="p">~&gt;</span> <span class="k-caret"></span></span>
 </div>
</div>
```
```js
K.swap(document.querySelector('[data-k-swap]'), '<span class="k-badge">Logging</span>');
```

## States
- Reduced motion: `.k-part` shown at once, caret/ping/marquee animations off, autoplay off, swaps are instant.
- Offscreen or hovered: loops pause (`.is-live` removed); art timers stop.
- Both modes: motion is mode-independent; the ping uses the role `--accent-surface-2`. Light mode = `<html data-modus="hell">`, nothing to change.

## Measured tokens
`--dur-hover` 0 · `--dur-fast` 100 · `--dur-base` 150 · `--dur-menu` 200 · `--dur-menu-size` 250 · `--dur-accordion` 300 · `--dur-swap` 300 · `--dur-enter-g` 350 · `--dur-crossfade` 1000 · `--dur-caret` 800 · `--dur-ping` 2000 · `--dur-autoplay` 4000 (ms). Curves: `--ease-base`, `--ease-out`, `--ease-menu`, `--ease-accordion`, `--ease-linear`.

## Container behaviour
Width-independent. The marquee rebuilds on resize (200 ms debounce); entrance order is computed from on-screen position, so it follows any reflow.

## Do / Don't
- Do use ONE entrance (`data-k-play`) for every graphic part; no per-part custom timings.
- Do change mock content through `K.swap` / ow` / `K.hide`, never by setting `textContent` or `hidden` inside timers.
- Do give every idle graphic a loop so it keeps moving while in view.
- Don't animate layout properties (the accordion height is the one documented exception, ).
- Don't add rise, blur, scale-on-hover or transitions on hover tone changes.
