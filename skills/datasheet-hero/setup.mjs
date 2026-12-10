#!/usr/bin/env node
// setup.mjs – one step from nothing to a working, checked starting hero in your project.
// Usage: node <kit>/setup.mjs [target folder] [--brand #RRGGBB] [--page]
//   default: hero starter into silas-hero/;  --page: one-page starter (hero, features, proof, CTA band, footer) into silas-page/
// Copies rules/, components/, sections/ to <target>/kit/, the starter hero to <target>/index.html and the brand
// file to <target>/brand.css; with --brand it appends your colour to the exact variables this style uses for its
// main action (light and dark). Then edit only the text and the graphic in index.html and run the checker.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const kit = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const bi = args.indexOf('--brand')
const brand = bi >= 0 ? args[bi + 1] : ''
const seite = args.includes('--page')
const target = resolve(args.find((a, i) => !a.startsWith('--') && i !== bi + 1) || (seite ? 'silas-page' : 'silas-hero'))
if (brand && !/^#[0-9a-fA-F]{6}$/.test(brand)) { console.error('--brand needs a colour like #0E7C86'); process.exit(2) }

const MAP = [{"--accent": "T", "--accent-surface": "SL", "--accent-surface-hover": "SLH", "--on-accent": "T", "--accent-ring": "color-mix(in srgb, B 22%, transparent)"}, {"--accent": "D", "--accent-surface": "color-mix(in srgb, B 28%, #000000)", "--accent-surface-hover": "color-mix(in srgb, B 36%, #000000)", "--on-accent": "D", "--accent-ring": "color-mix(in srgb, D 15%, transparent)"}]
const MARK = null   // [selector, light, dark] for a coloured brand mark in the nav, or null
// Readable action: white text if it reaches 4.5:1 on the brand colour, else near-black; if neither does, darken the
// colour until white text reaches 4.5:1 (the checker's K1 contrast rule).
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const kon = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const hex = (h, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('').toUpperCase()
let on = '#FFFFFF', b0 = brand
if (brand) {
  if (kon(brand, '#FFFFFF') >= 4.5) on = '#FFFFFF'
  else if (kon(brand, '#111111') >= 4.5) on = '#111111'
  else { let f = 1; while (kon(hex(brand, f), '#FFFFFF') < 4.6 && f > 0.3) f -= 0.02; b0 = hex(brand, f) }
}
// mixWhite(h, p) = h with p % white. D = brand as text/fill in DARK mode: lifted until ≥ 4.6:1 on a raised dark surface
// (#303235); a fixed 35 % lift was too dark for deep blues. SL = light tint for brand-tinted surfaces: as pale as the
// style's own tint (luminance ≥ 0.78), so status text on it stays readable.
const mixWhite = (h, p) => '#' + [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16); return Math.round(c + (255 - c) * p / 100).toString(16).padStart(2, '0') }).join('').toUpperCase()
let dk = brand || '#FFFFFF', sl = brand || '#FFFFFF'
if (brand) { let p = 35; dk = mixWhite(brand, p); while (kon(dk, '#303235') < 4.6 && p < 90) { p += 3; dk = mixWhite(brand, p) }
             p = 78; sl = mixWhite(brand, p); while (lum(sl) < 0.78 && p < 96) { p += 2; sl = mixWhite(brand, p) } }
// T = the brand colour as TEXT on light surfaces: darkened until ≥ 4.6:1 on a near-white surface (#F4F4F6) and on the brand tint SL.
let tx = brand || '#000000'; { let f = 1; while (brand && Math.min(kon(hex(brand, f), '#F4F4F6'), kon(hex(brand, f), sl)) < 4.6 && f > 0.3) { f -= 0.02; tx = hex(brand, f) } }
const tab = b => ({ ON: on, T: tx, B: b0, BH: `color-mix(in srgb, ${b} 88%, #000000)`, D: dk, DH: `color-mix(in srgb, ${dk} 85%, #FFFFFF)`, SL: sl, SLH: `color-mix(in srgb, ${sl} 90%, ${b})` })
const val = (v, b) => v.startsWith('#') ? v : v.replace(/\b(ON|T|BH|DH|SLH|SL|B|D)\b/g, m => tab(b)[m])

mkdirSync(join(target, 'kit'), { recursive: true })
for (const d of ['rules', 'components', 'sections']) cpSync(join(kit, d), join(target, 'kit', d), { recursive: true })
if (existsSync(join(target, 'index.html'))) console.log(`kept existing ${join(target, 'index.html')}`)
else writeFileSync(join(target, 'index.html'), readFileSync(join(kit, 'starter', seite ? 'page.html' : 'index.html')))
let css = readFileSync(join(kit, 'rules', 'brand.css'), 'utf8')
if (brand) {
  const [light, dark] = MAP
  // light values go to the same selectors the style's brand.css uses for its light block, art islands included
  // (art keeps its light colours in dark mode, so the brand colour on art must be set there too)
  const sels = [...new Set([...css.matchAll(/^([^{}@\/\s][^{\n]*)\{/gm)].map(m => m[1].trim())
    .filter(x => !/dunkel/.test(x) && /:root\b|k-on-art|kunst-insel|k-art\b/.test(x))
    .flatMap(x => x.split(',').map(y => y.trim())))]
  const lightSel = (false && sels.length) ? sels.join(', ') : ':root'   // per style: does the brand colour go onto art islands too?
  css += `\n/* Your brand colour ${brand} on this style's action roles (setup.mjs). Change it here, never in kit/. */\n` +
    `${lightSel} { ${Object.entries(light).map(([k, v]) => `${k}: ${val(v, brand)};`).join(' ')} }\n` +
    `:root[data-modus="dunkel"] { ${Object.entries(dark).map(([k, v]) => `${k}: ${val(v, brand)};`).join(' ')} }\n` +
    (MARK ? `${MARK[0]} { ${Object.entries(MARK[1]).map(([k, v]) => `${k}: ${val(v, brand)};`).join(' ')} }\n` +
      `:root[data-modus="dunkel"] ${MARK[0]} { ${Object.entries(MARK[2]).map(([k, v]) => `${k}: ${val(v, brand)};`).join(' ')} }\n` : '')
}
writeFileSync(join(target, 'brand.css'), css)
console.log(`Ready: ${target}/index.html (${seite ? 'one-page starter' : 'starter hero'}), brand.css${brand ? ' with ' + brand : ' (style colours)'}, kit/.
Next: replace the text and the graphic content in index.html, then run:
  node ${join(kit, 'checker', 'check.mjs')} ${seite ? '' : '--only hero '}${join(target, 'index.html')}`)
