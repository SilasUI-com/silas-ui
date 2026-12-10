# feed – chat/activity row and list row with avatar + status

**measured:** the measured reference – `chat-message-row` (avatar 24/32, gap 8, head name + time with gap 8), `chat-bubble` (surface muted, radius 10, pad 7/12, at most 80 % wide), agent steps (13/500, meta 11–12 muted tabular-nums), `app-list-item` (34 high, pad 4, gap 8, radius 8, title 14/500, right `ml-auto` gap 4), list row `h-9` 36, `landing-mock-avatar` (round). **Derived:** presence dot (8 = `--dot`, ring 2 in the page color), dashed guide line of the activity (`--guide-line`).

## Anatomy
- Chat/activity: `ol.k-chat` (`.k-chat--activity` with guide line; not `.k-feed`, that is the changelog in docs/list.md) → `li.k-chat__item` → avatar/glyph tile/`.k-presence` (column 1) · `__head` (`__name`, `__time`) · `__text` (with `<b>` for objects) · `__bubble` · `__steps` → `__step` (checkmark, or `.is-run` with `.k-spin`; value on the right as `__time`) · `__actions`. Everything except the avatar sits in column 2.
- List row: `ul.k-lrows` (`--lines` with hairlines) → `.k-lrow` (as `<a>` clickable with hover/focus, otherwise `li`; `--hover` for hover without a link) → avatar 32 / `.k-gtile` / `.k-presence` · `__body` (`__title`, `__sub`) · `__trail` (`.k-tag`, `__meta`, `__num`, icon button). Only the text shrinks; values on the right stay whole.
- Presence: `.k-presence[data-state="on|away|busy"]` around a `.k-avatar` (no state = offline).

States: row hover surface muted (150 ms) · focus ring · step running (spinner, text muted) · done (checkmark `--success-text`). New entries appear via ow` (app) or `data-reveal` (graphic).

## HTML
```html
<ol class="k-chat">
 <li class="k-chat__item"><span class="k-avatar k-avatar--1" aria-hidden="true">LH</span><div class="k-chat__head"><span class="k-chat__name">Lena Hoffmann</span><span class="k-chat__time">09:40</span></div><p class="k-chat__bubble">Which November receipts are still missing?</p></li>
 <li class="k-chat__item"><span class="k-gtile k-gtile--round" data-tone="2"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span><div class="k-chat__head"><span class="k-chat__name">Receipt agent</span><span class="k-chat__time">09:40</span></div>
 <ul class="k-chat__steps"><li class="k-chat__step"><svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>Bank transactions read<span class="k-chat__time">212</span></li><li class="k-chat__step is-run"><span class="k-spin"></span>Contacting suppliers …</li></ul>
 <p class="k-chat__bubble"><b>4 receipts</b> are missing, totaling €312.40.</p>
 <div class="k-chat__actions"><a class="k-btn k-btn--sm" href="#">Request all</a></div></li>
</ol>

<ul class="k-lrows">
 <li><a class="k-lrow" href="#"><span class="k-presence" data-state="on"><span class="k-avatar k-avatar--1" aria-hidden="true">LH</span></span><span class="k-lrow__body"><span class="k-lrow__title">Lena Hoffmann</span><span class="k-lrow__sub">Accounting · approves</span></span><span class="k-lrow__trail"><span class="k-tag" data-state="warn">3 open</span></span></a></li>
 <li><a class="k-lrow" href="#"><span class="k-presence" data-state="away"><span class="k-avatar k-avatar--4" aria-hidden="true">MB</span></span><span class="k-lrow__body"><span class="k-lrow__title">Marco Brandt</span><span class="k-lrow__sub">Sales</span></span><span class="k-lrow__trail"><span class="k-lrow__num">€412</span></span></a></li>
</ul>
```

## Do / Don't
- Do: agent replies show the steps (what was, what was checked) before the result.
- Do: filled glyph only for agent/product (`.k-gtile` with a line icon or `.k-glyph`), people as initials avatars.
- Don't: speech-bubble tails, colored bubbles per person, more than 80 % bubble width.
