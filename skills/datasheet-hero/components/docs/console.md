# console – terminal window, code panel, ASCII art

The style's native graphic voice. Terminal windows on `--surface-2`, radius 4 (`--r`), with a 40 px bar (`--panel-head-h`) holding mono 11 tabs or a mono title (`.k-console__title`) – never window dots or traffic lights. Prompt `~>` in `--text-4`, command in `--text`, block caret. The code panel sits on the accent surface with accent code. ASCII drawings use two tones of one ramp and always draw the user's subject.

`@replaces: code block, terminal screenshot, product screenshot, illustration, hero graphic`

## When to use / not for
| Need | Use |
|---|---|
| show a command, API call or app flow | `.k-console` (tabs for CLI / API / app) |
| short config or request body | `.k-codepanel` |
| draw an object or a reading | `.k-ascii` in a `.k-panel` or figure stage |
| not for | real documentation code (no syntax highlighter, no copy button) |

## Anatomy
- `.k-console` – column, `--surface-2`, radius `--r`, container.
- `.k-console__bar` – 40 high, pad `--sp-4`, 1 px `--line` below. Holds `.k-console__tabs` or `.k-console__title` (left: mono label naming what runs, e.g. "orders" or "~/agents/support"), optional `.k-console__live` (right: accent dot + mono time of the reading, e.g. "Live · 14:32" or "Synced · 15:42"; text hides under 340 px, the dot stays). Never a bare grey bar: it reads as loading or broken.
- `.k-console__tab` – `role="tab"`, mono 11 `--text-3`.
- `.k-console__body` – pad `--sp-4`, code 12/14.4 `--text`, `white-space: pre`; each child is one line. Line tones: `.p` prompt (`--text-4`), `.dim` output (`--text-3`), `.ok` (`--accent`), `.err` (`--error`), `.key` (`--alt`).
- `.k-caret` – block caret (0.6 em, `--text`). `.k-caret--line` – 1 × 14 px line caret.
- `.k-codepanel` – pad `--sp-4`, radius `--r-sm`, `--accent-surface` with `--accent` code; `.dim` keys in `--accent-3`.
- `.k-ascii` – 12/12 cell grid in `--ascii-dim`; `.v` readable values (`--text`), `.hi` (`--accent`), `.mid` (`--accent-3`), `.n` (`--text-4`), `.err`. `.k-ascii--lg` – 20/26.

## Copy-paste HTML
```html
<div class="k-console" data-grafik data-k-loop="caret">
 <div class="k-console__bar">
 <div class="k-console__tabs" role="tablist" aria-label="Interface">
 <button class="k-console__tab" role="tab" id="kc-t1" aria-controls="kc-p1" aria-selected="true">CLI</button>
 <button class="k-console__tab" role="tab" id="kc-t2" aria-controls="kc-p2" aria-selected="false" tabindex="-1">API</button>
 </div>
 <span class="k-console__live">Live · 14:32</span>
 </div>
 <div class="k-console__body" role="tabpanel" id="kc-p1" aria-labelledby="kc-t1"><span><span class="p">~&gt;</span> survey start --site north-07</span><span class="dim">probes found 6</span><span class="ok">logging to /data/north-07</span><span><span class="p">~&gt;</span> <span class="k-caret"></span></span></div>
 <div class="k-console__body" role="tabpanel" id="kc-p2" aria-labelledby="kc-t2" hidden><span><span class="key">POST</span> /v1/surveys</span><span class="ok">201 created</span></div>
</div>

<div class="k-codepanel" data-grafik>site "north-07" {
 <span class="dim">probes</span> = 6
 <span class="dim">alert</span> = "co2 &gt; 1000"
}</div>
```

## States
- Tab hover: `--surface-hover` fill, `--text-2` (instant, `--dur-hover`). Selected: `aria-selected="true"` → `--accent` text + 1 px `--accent` line at the bottom.
- Tab focus: `--focus-w` `--accent` ring, offset −2 px (inside the bar).
- Both modes: colours are roles; light mode = `<html data-modus="hell">`, nothing to change.

## Motion
- Caret: blinks `--dur-caret` (800 ms, steps) only while the window is live – put `data-k-loop` on the console.
- Tabs: `K.selectTab` (panel out/in over `--dur-base`, ±`--tab-shift`); tour with `data-k-autoplay` every `--dur-autoplay` (4000 ms).
- Typing: `data-k-loop="type"` with `[data-k-line]` children (`--art-step-type`). Lines entering: `data-k-play` (`--dur-enter-g`). ASCII frames: `K.art` at `--art-step-*`. See `motion.md`.

## Container behaviour
`.k-console` is a container: at ≤ 320 px wide the body padding drops to `--sp-3`. Lines never wrap (`white-space: pre`, overflow hidden) – keep commands short enough for the narrowest slot.

## Do / Don't
- Do keep the bar neutral: a mono title in `--text-3` or mono tabs; one accent for the active tab and `.ok` lines.
- Do write commands, output and drawings about the user's own subject.
- Do keep readable values in a drawing on `.v` (text tone), never on the dim layer.
- Don't use window dots (grey or coloured), an address bar, shadows or rounded corners beyond `--r` (GR1).
- Don't paste a screenshot where a live console can show the same flow.
