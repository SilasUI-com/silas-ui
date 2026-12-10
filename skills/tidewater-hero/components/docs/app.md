# app – parts of the dark product UI inside a window

Mono 12 on the art palette (`--on-art`, `--on-art-2/3/4`, `--art-*`). Build scenes from parts; rows are content-driven.

`@replaces: screenshot of a terminal, dashboard, agent chat, log view, integration diagram`

## Parts
| Class | Shows |
|---|---|
| `.k-app__head` (+ `__brand`) | app name in the hot accent, path dim, meta right |
| `.k-progress` | ● STATE ▓▓░░ n/m (`--k-p` = fill) |
| `.k-panes` + `.k-pane__title` | split view with hairlines (stacks on phone) |
| `.k-tasks` / `.k-task.is-done/.is-active` | checklist with one light active row |
| `.k-log` | time · line; `.is-ok/.is-warn/.is-hot` colour state words |
| `.k-term` (+ `.k-term__out`, `.k-caret`) | verb column + command, → results, blinking caret |
| `.k-keys` | key footer |
| `.k-app-split` + `.k-side` | sidebar (sessions/files) + ma; the sidebar drops < 768 |
| `.k-stats` / `.k-stat` | stat cells: mono caps label over a sans figure |
| `.k-bars` | name · bar (`--k-p`, `--k-c` from art clay/rust/tan/dim) · value |
| `.k-chipgraph` + `.k-node(--core)` | node graph: light chips joined by thin SVG lines (`data-grafik`) |
| `.k-step` + `.k-tool` | agent message with tool rows |
| `.k-cal` + `.k-cal__day` > `.k-cal__head` + `.k-cal__slot` (`.is-active`, `.is-open`) | week calendar for bookings, lessons, shifts (5 days; 3 in windows under 480 px, where a slot name wraps to 2 lines – keep it to 2 short words per line) |
| `.k-prompt` | prompt field with the accent send square |

## Copy-paste HTML
```html
<div class="k-app">
 <div class="k-progress"><span class="k-progress__state">Running</span><span class="k-progress__track"><span class="k-progress__fill" style="--k-p:38%"></span></span><span class="k-progress__count"><b>5</b>/13 tasks</span></div>
 <ul class="k-tasks"><li class="k-task is-done">Map the tables</li><li class="k-task is-active">Backfill March</li><li class="k-task">Open the review</li></ul>
</div>
```

```html
<div class="k-cal"><div class="k-cal__day"><p class="k-cal__head">Mon 12</p><p class="k-cal__slot"><span>Maya · piano</span><small><time>15:00</time></small></p><p class="k-cal__slot is-open"><span>Open</span><small><time>16:00</time></small></p></div></div>
```

## Do / Don't
- Do use ≥ 2 grey steps and one state colour per scene.
- Do drop parts on small widths (sidebar, second pane) instead of shrinking spacing.
- Don't use page tokens (`--ink`, `--line`) inside a window; don't go below 12 px.
