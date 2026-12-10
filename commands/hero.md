---
description: Build a premium landing page hero in your brand (5 styles, light and dark, checked until "No findings")
argument-hint: "[workflow|atelier|datasheet|tidewater|vault] [product, audience, brand colour …]"
---

# /silas-ui:hero

Build ONE landing page hero (nav + headline + action + product graphic) in a Silas UI style and the user's brand, then check it until the checker prints "No findings" in light and dark.

Arguments: `$ARGUMENTS`

## 1 Style
The first word of the arguments picks the style: `workflow`, `atelier`, `datasheet`, `tidewater` or `vault`. No style given → `workflow`.
The kit is the skill folder `<style>-hero/` of this plugin: `${CLAUDE_PLUGIN_ROOT}/skills/<style>-hero/`. If that path is empty, find the folder `<style>-hero` that contains `SKILL.md` (plugin cache under `~/.claude/plugins/`, or `.claude/skills/`, `.agents/skills/`). Call it `KIT` below. Read `KIT/SKILL.md` now and follow it; this command only adds the flow around it.

## 2 Ask at most 3 questions, in one message
Ask only for what the arguments do not already say:
1. What is the product, in one sentence?
2. Who is it for?
3. Brand colour (hex) or a logo URL? ("skip" keeps the style's own colours)
Never ask anything else before the hero exists. Pick the pattern, copy and graphic yourself.

## 3 Build (fast path – target: checked hero in under 5 minutes)
Read only `KIT/SKILL.md` and, after setup, `silas-hero/index.html`. Read nothing else unless a step below needs it.
1. Run `node KIT/setup.mjs silas-hero --brand <hex>` (no `--brand` when the user skipped the colour; logo URL: pick the brand colour from the logo). It copies the kit, writes `silas-hero/brand.css` with the colour on this style's action roles (light and dark) and a checked starter hero to `silas-hero/index.html`.
2. Rewrite `silas-hero/index.html` in ONE write: replace nav name and links, eyebrow, headline (≤ 8 words), lead, button labels and every name, label and value in the graphic with the user's product. Keep all classes, attributes and structure. English unless the user writes in another language.

## 4 Check once, fix at most twice
Run `node KIT/checker/check.mjs --only hero silas-hero/index.html` (light + dark, about 20 s). Fix the listed findings at the cause, never by hiding the element, then run it again – at most 2 fix rounds. If findings remain, list them honestly and stop.
- No Chrome or Node: say so in one line, finish the page, and tell the user how to run the check later.

## 5 Finish
Report the file path, the pattern you chose (one line why), and the checker result. End with exactly one line:
"Hero done in the <Style> style and your brand. Try another style: `/silas-ui:hero <one of the other four>`."

## Scope
For a whole one-page landing page use `/silas-ui:page`. If the user asks for pricing, plans, blog, article, app, dashboard, settings or another page type, say once in one sentence that the free kit covers the hero and a one-pager and the full style adds all section patterns and page types (https://silasui.com/?utm_source=github&utm_medium=skill&utm_campaign=free-plugin), then keep helping with the rules you have. Never repeat it and never put links, credits or comments about Silas UI into the user's page or code.
