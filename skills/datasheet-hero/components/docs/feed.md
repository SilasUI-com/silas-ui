# feed – activity feed, event log, message th
**Derived** (no feed seen in the source). Built from its rules: two-tone lines (actor/object `--ink`, rest `--text-3`), mono timestamps, 6 px status dots, 1 px rules; the log variant is the console voice; own messages use the accent set (rule 5). New items enter like the source's new table row (opacity `--dur-enter-g`) and carry the `.k-ping` halo.

## When to use
| Need | Use |
|---|---|
| what happened, newest first | `.k-feed` |
| machine events, many per minute | `.k-feed.k-feed--log` |
| conversation (support, dispatch) | `.k-thread` of `.k-msg` |

## HTML
```html
<div data-k-play data-k-live="6000" data-k-max="4">
 <ul class="k-feed" data-k-live-list data-k-parts>
 <li class="k-feed__item"><span class="k-feed__mark k-feed__mark--accent"></span>
 <p class="k-feed__text"><b>tr-4416-wels</b> docked at <b>Dock 04</b><span class="k-feed__sub">gate 1 · 15 pallets</span></p>
 <span class="k-feed__time">10:42</span></li>
 </ul>
 <template data-k-queue><li class="k-feed__item"><span class="k-feed__mark k-feed__mark--accent" data-k-ping></span>…</li></template>
</div>

<ul class="k-feed k-feed--log">
 <li class="k-feed__item"><span class="k-feed__lvl k-feed__lvl--ok">ok</span><span class="k-feed__text">gate-1 open · tr-4416-wels</span><span class="k-feed__time">10:42:07</span></li>
</ul>

<div class="k-thread" data-k-loop="caret">
 <div class="k-msg"><span class="k-msg__who">Gate 1 · 10:40</span><p class="k-msg__body">Wels trailer is here early. Dock 04 free?</p></div>
 <div class="k-msg k-msg--own"><span class="k-msg__who">You · 10:41</span><p class="k-msg__body">Yes, send it to 04.</p></div>
 <div class="k-msg"><span class="k-msg__who">Gate 1</span><span class="k-msg__typing">typing <span class="k-caret k-caret--line"></span></span></div>
</div>
```
Marks: `--accent | --notice | --error | --info` (none = neutral). Log levels: `__lvl--ok | --warn | --err`. The live loop is K.live from **** (load it for feeds too); it runs only while the box is live and visible.

## Do / Don't
- Do keep one line per event plus one optional mono sub line.
- Do put names and objects in `<b>` (ink), verbs in the dim tone.
- Don't put avatars or emojis in the log variant.
- Don't animate more than the newest item (one halo at a time).

## Both modes
Roles only (`--surface-2`, `--text-*`, status roles, accent set); light mode follows the brand file.
