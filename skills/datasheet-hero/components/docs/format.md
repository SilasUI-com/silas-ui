# format – text art (the style's signature drawing voice)

The source's signature is TEXT ART: box-drawing (`┌─┐│└┘`), blocks (`▁▂▃▅▆▇█▊⎕`), dot/noise (`., - ~:; =`) and brackets, set in `<pre class="k-ascii">` in two tones of one ramp and stepping in discrete frames. The export ships **generators**, never the source's drawings: users draw THEIR subject (sea state, dough rise, a washer cycle, dock availability).

Files: base `.k-ascii` (+ `.v` value, `.hi` accent, `.mid`, `.n`, `.err`, `--lg`) lives; variants; generators; demo section `#format`.

## Tones
| Layer | Role | Use |
|---|---|---|
| texture | `--ascii-dim` (≈ 2: 1 on the panel) | the field itself – never readable text |
| mark | `.hi` → `--accent` | the one thing the drawing is about (peak, played part, lit cell) |
| value | `.v` → `--text` | readable numbers inside a drawing |
| labels | `.k-ascii__axis` (mono 10, `--text-3`) | axis or caption under the drawing, outside the `<pre>` |

## Variants 
| Class | What |
|---|---|
| `.k-ascii--fill` | fills its box, clips overflowing cells; columns refit to the box |
| `.k-ascii--block` | line-height = font-size so block characters stack into columns (bars, waveforms) |
| `.k-ascii--trace` | the trace line in `--accent`, `.n` grid in the dim layer |
| `.k-ascii--grid` | 0.2 em tracking so cell grids stay square-ish |
| `.k-ascii--box` | inner padding for a box-drawing frame around values |
| `.k-ascii--tile` | on a `--surface-3` tile: texture one step lighter (`--accent-3`) |
| `.k-ascii--mono` | neutral ramp (`--text-4` / `--text-2`) for a background field without accent |
| `.k-ascii--sm` | 10 px cells for satellites and media art |
| `[data-k-hover]` | hover = instant tone switch of the texture (never a tween) |

## Steps (tokens.css, measured – never tweened)
noise/wave fields `--art-step-noise` 160 ms (≈ 15 % of cells per frame) · cell grids, blinking markers `--art-step-cell` 240 ms (< 1 %) · typing `--art-step-type` 600 ms · traces/sequences `--art-step-trace` 1800 ms (30–60 %).

## JS API 
Generators return a frame function `fn(i) → string` for `K.art(el, fn, step)` (plain text) or `K.artHTML(el, fn, step)` (frames with tone spans when `{html: true}`).
| Call | Draws |
|---|---|
| `K.artNoise(cols, rows, seed, {html, ramp})` | wave field in `".,-~:;="`; top ramp step in `.hi` with `html` |
| `K.artBars(values, {rows, mode, hi, gap, html})` | block bars from values 0–1; `mode` `'scroll'` (moves left one bar per frame: waveform), `'breathe'` (±18 %: live level), `'static'`; `hi` = index or `[, to]` in accent |
| `K.artTrace(pattern, {cols, rows, shift})` | square-wave trace from `"1101…"`: `┌──┐` on top, `┘ └` at the bottom, `│` rows between; shifts `shift` cells per frame (default 40 % of the pattern) |
| `K.artGrid(cells, cols, {on, off, html})` | cell grid from `"0/1/2"` (2 = blinking marker); on `■` (accent with `html`), off `·` |

**Markup only (recommended):** `<pre class="k-ascii k-ascii--fill" data-k-art="noise|bars|trace|grid" data-k-loop="art" …>` with `data-k-rows`, `data-k-seed`, `data-k-values="…"`, `data-k-mode`, `data-k-hi="3"` / `"2-5"`, `data-k-hi-frac=".4"`, `data-k-gap="0|1"`, `data-k-fit="false"` (keep the value count), `data-k-pattern`, `data-k-cells`, `data-k-grid-cols`, `data-k-cols` (fixed), `data-k-html="false"`, `data-k-step` (token or ms). Columns come from the pre's own width (probe of the mono cell width); a ResizeObserver refits; a hidden pre (width 0) never draws. Put a static first frame inside the `<pre>` as no-JS fallback.

## Rules
- Text art is texture plus ONE mark; never a whole page of it, never the majority of a graphic's readable content.
- Draw the user's subject: a field for water/air/sound, bars for amounts over time, a trace for on/off cycles, a grid for occupancy. Never copy the source's art (racks, chips, logos).
- No tweened transitions between frames; hover is an instant tone switch.
- **Bars fit (`data-k-art="bars"`):** a scrolling texture (`data-k-mode="scroll"`) repeats its values to fill the width; a still or breathing series (a day curve, a week) is stretched by interpolation, so it is drawn once – never "two days" side by side. Categorical bars (one per roof, one per branch) set `data-k-fit="false"` and give exactly one value per bar. *Why:* a repeated series reads as a second period that never happened.
