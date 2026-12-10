# Premium landing pages your AI builds in your brand

Silas UI gives Claude Code, Codex and Cursor a finished design style for your landing page: a hero or a complete one-pager (hero, features, social proof, CTA band, footer) with tokens, components, section patterns, your brand in light and dark, and a checker that measures the rendered page until it reports "No findings". Free, no account, no API key.

## Same model, same brief

| Without a style | With silas-ui |
|---|---|
| ![Hero built without a style](assets/before.webp) | ![Hero built with the Workflow hero kit](assets/after.webp) |

## Install

**Claude Code**
```
claude plugin marketplace add SilasUI-com/silas-ui && claude plugin install silas-ui@silas-ui
```
(or inside Claude Code: `/plugin marketplace add SilasUI-com/silas-ui`, then `/plugin install silas-ui@silas-ui`)

**Any agent with Agent Skills** (Claude Code, Codex, Cursor and more)
```
npx skills add SilasUI-com/silas-ui
```

**Codex / Cursor without the skills CLI**
```
git clone https://github.com/SilasUI-com/silas-ui .silas-ui
```
then tell the agent: "Read .silas-ui/AGENTS.md and build my hero."

## Build your hero or one-pager

```
/silas-ui:hero workflow      # the first screen
/silas-ui:page workflow      # hero, features, social proof, CTA band, footer
```
It asks at most three things – what the product is, who it is for, your brand colour or logo – then sets up a checked starter hero with your colour in one step, rewrites it for your product and runs the checker (light and dark). Swap the style word to try the same brand in another style: `atelier`, `datasheet`, `tidewater`, `vault`.

## Five styles

| | |
|---|---|
| ![Workflow hero](assets/hero-workflow.webp) **Workflow** – product stage with app windows | ![Atelier hero](assets/hero-atelier.webp) **Atelier** – dark split band with a tactile art slot |
| ![Datasheet hero](assets/hero-datasheet.webp) **Datasheet** – technical stage, console, mono labels | ![Vault hero](assets/hero-vault.webp) **Vault** – editorial serif statement, quiet and calm |
| ![Tidewater hero](assets/hero-tidewater.webp) **Tidewater** – large type over a product window | |

One brand colour (`--brand #4F46E5`) in all five styles: each picture is the style's starter hero after `setup.mjs`, rendered from this repository.

## What you get (per style)

- **A one-page landing page:** hero, feature section, social proof, CTA band and footer as a checked starter your AI rewrites for your product.
- **Section patterns** for these parts with their variants, and the hero graphic recipes: real product graphics, never grey placeholder bars.
- **Tokens and the brand layer:** one `brand.css`; one colour → the whole action system, light and dark.
- **The component CSS** of the style.
- **A checker** (`node checker/check.mjs page.html`): headless Chrome at 1440 and 390 px, light and dark – contrast pairs, type scale, spacing, overflow, dark-mode rules. Deterministic, no LLM, no API key. Needs Node 18+ and Chrome.

## Free vs full

| Free (this repo) | Full style (paid) |
|---|---|
| Hero + one-pager: features, social proof, CTA band, footer | All 31+ section patterns plus the grammar for new section types |
| Brand layer, light and dark | Full design, graphic and composition rules |
| Section patterns and graphics of the one-pager | Graphic recipes for every section type |
| Checker for these sections | Whole-page `--stress` checker, all widths |
| One starter page per style | Pricing, blog, article, dashboard, settings – six example pages |
| Use in your own and client projects | Client licence, 12 months of updates, support |

Need pricing, a blog or app screens? The full styles are at [silasui.com](https://silasui.com/?utm_source=github&utm_medium=readme&utm_campaign=free-plugin).

## Licence

Free to use in your own and your clients' projects; not to be redistributed as a kit. See [LICENSE](LICENSE). Fonts load from Google Fonts under their own licences; icons are a Lucide subset (ISC).
