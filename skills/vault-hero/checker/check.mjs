#!/usr/bin/env node
// check.mjs – runs the Vault checker on a page in light AND dark mode.
// Usage:  node checker/check.mjs [options] <path/to/page.html>
//   --mode light|dark      check only one mode (default: both)
//   --only "<selector|tN>" check only these sections, e.g. --only "#pricing" or --only "t7 t29" (old name: --nur)
//   --fast                 fast layout-only run, no motion rules (old name: --schnell)
//   --widths 1440,390      widths to check (default: 1440,390)
//   --stress               also check with a stress brand (larger type and spacing)
// Needs: Google Chrome or Chromium, zsh and perl (macOS has them; on Linux: apt install zsh perl).
// Set CHROME=/path/to/chrome if Chrome is not found. Exit 0 = no findings, 1 = findings, 2 = error.
// Placeholder rule (runs first, no browser): a video/player mock, call tile, person tile or photo slot without a real image,
// an <img> with an empty/missing src, an empty picture box or dummy text is a finding (docs: checker/CHECKER.md, rules/GRAPHICS.md).
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
if (!args.length || args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node checker/check.mjs [--mode light|dark] [--only "<selector|tN>"] [--fast] [--widths 1440,390] [--stress] <page.html>')
  process.exit(args.length ? 0 : 2)
}

let modes = ['hell', 'dunkel']
const pass = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--mode') { const m = args[++i]; modes = m === 'dark' ? ['dunkel'] : m === 'light' ? ['hell'] : modes }
  else if (args[i].startsWith('--mode=')) { const m = args[i].slice(7); modes = m === 'dark' ? ['dunkel'] : m === 'light' ? ['hell'] : modes }
  else pass.push(args[i])
}

function which (cmd) {
  const r = spawnSync(process.platform === 'win32' ? 'where' : 'command', process.platform === 'win32' ? [cmd] : ['-v', cmd], { shell: true, encoding: 'utf8' })
  return r.status === 0 ? r.stdout.trim().split('\n')[0] : ''
}
if (process.platform === 'win32') { console.error('The checker needs zsh and perl: run it on macOS, Linux or in WSL.'); process.exit(2) }
for (const c of ['zsh', 'perl']) if (!which(c)) { console.error(`Missing "${c}". Install it (macOS has it; Linux: apt install ${c}).`); process.exit(2) }

if (!process.env.CHROME) {
  const cands = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    which('google-chrome'), which('google-chrome-stable'), which('chromium'), which('chromium-browser')
  ].filter(Boolean)
  const found = cands.find(p => existsSync(p))
  if (!found) { console.error('Chrome not found. Install Google Chrome or set CHROME=/path/to/chrome'); process.exit(2) }
  process.env.CHROME = found
}

// ---- Placeholder rule (static, whole page): every video/player mock, call tile, person tile and photo slot needs a real
// image. A drawn stand-in (ASCII cover, initials, silhouette, gradient, grey box) where the slot means a photo is a placeholder.
// Exception: data-platzhalter-ok="<reason>" on the element or an ancestor (e.g. a deliberate skeleton loading state).
// Empty on purpose (a script fills it at runtime): .k-schritt__bild = the phone copy of the sticky step stage, cloned in by the step switcher
const OK_EMPTY = new Set(["k-schritt__bild"])
function placeholderFindings (file) {
  const html = readFileSync(file, 'utf8')
  const dir = dirname(file)
  const STRICT = /^(k-player__(screen|art|poster|bild|cover|video)|k-video|m-video|k-call__tile|k-person__tile|k-person__img|k-pcard__portrait|k-foto|k-photo|[km]-[\w-]+__(poster|video)|k-person__ava|k-media-link__thumb)$/
  // small initials avatars (≤ 32 px: rows, stacks, comments) are a real UI pattern; only a large one (--lg/--xl or ≥ 40 px) needs a photo
  const AVA = /^(k-av|k-ava|k-avatar)$/, AVA_BIG = /^(k-av|k-ava|k-avatar)--(lg|xl|xxl)$/
  const PH = /^[km]-(platzhalter|placeholder)(--[\w-]+)?$/
  const NAMED = /^[km]-[\w-]+__(bild|foto|photo|media|img|image|thumb|cover|portrait|poster|video)$/
  const FAKE = /^\s*(#|about:blank|data:image\/gif|data:image\/svg)|placehold|placeholder|dummyimage|picsum\.photos|lorempixel|fakeimg/i
  const BG = /(background(-image)?\s*:[^;]*url\(|--(poster|bild|foto|photo|img|image)\s*:\s*url\()/i
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'])
  const body = html.replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' ')).replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, m => m.replace(/[^\n]/g, ' '))
  const attrs = s => { const a = {}; for (const m of s.matchAll(/([\w:-]+)(?:\s*=\s*("([^"]*)"|'([^']*)'|[^\s>]+))?/g)) a[m[1].toLowerCase()] = m[3] ?? m[4] ?? (m[2] || ''); return a }
  const nodes = []; const stack = []
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>|([^<]+)/g)) {
    if (m[4] !== undefined) { if (m[4].trim()) for (const e of stack) e.text = true; continue }
    const tag = m[2].toLowerCase()
    if (m[1]) { const i = stack.map(e => e.tag).lastIndexOf(tag); if (i >= 0) stack.length = i; continue }
    const n = { tag, a: attrs(m[3]), line: body.slice(0, m.index).split('\n').length, up: [...stack], down: [], text: false }
    n.cls = (n.a.class || '').split(/\s+/).filter(Boolean)
    for (const e of stack) e.down.push(n)
    nodes.push(n)
    if (!VOID.has(tag) && !m[3].trim().endsWith('/')) stack.push(n)
  }
  const realSrc = n => {
    const src = ((n.a.src || n.a.srcset || n.a.poster || '').trim().split(/\s+/)[0]) || ''
    if (!src || FAKE.test(src)) return [false, src]
    if (/^(https?:|\/\/|data:)/.test(src) || src.includes('{{')) return [true, src]
    return [existsSync(join(dir, decodeURI(src.split(/[?#]/)[0]))), src]
  }
  const hasImage = n => BG.test(n.a.style || '') || [n, ...n.down].some(k =>
    ((k.tag === 'img' || k.tag === 'source' || (k.tag === 'video' && k.a.poster)) && realSrc(k)[0]) || (k !== n && BG.test(k.a.style || '')))
  const ok = n => (n.cls.some(c => OK_EMPTY.has(c)) && !n.down.length) || 'data-platzhalter-ok' in n.a || n.up.some(e => 'data-platzhalter-ok' in e.a)
  const out = []; const seen = new Set()
  for (const n of nodes) {
    if (ok(n)) continue
    if (n.tag === 'img' || (n.tag === 'source' && (n.a.src || n.a.srcset)) || (n.tag === 'video' && 'poster' in n.a)) {
      const [good, src] = realSrc(n)
      if (!good) out.push(`line ${n.line}: <${n.tag}> has no real image (src "${src.slice(0, 60)}" is empty, a placeholder service or a missing file)`)
    }
    if (n.tag === 'video' && !n.a.poster && !('autoplay' in n.a)) { out.push(`line ${n.line}: <video> without a poster photo – add poster="…" with a real photo`); continue }
    const ph = n.cls.filter(c => PH.test(c))
    if (ph.length || 'data-platzhalter' in n.a) { out.push(`line ${n.line}: placeholder building block (${ph.length ? '.' + ph[0] : 'data-platzhalter'}) – replace it with the user's photo or remove it`); continue }
    if ('data-foto-ersatz' in n.a && n.up.length && hasImage(n.up[n.up.length - 1])) continue   // loading fallback next to a real image
    let strict = n.cls.filter(c => STRICT.test(c))
    if ('data-foto' in n.a && !('data-foto-ersatz' in n.a)) strict.push('[data-foto]')
    if (strict.length === 1 && strict[0] === 'k-foto' && 'data-grafik' in n.a && !('data-foto' in n.a)) strict = []   // a drawn scene, not a photo slot
    const ava = n.cls.find(c => AVA.test(c))
    if (ava && (n.cls.some(c => AVA_BIG.test(c)) || [...(n.a.style || '').matchAll(/(?:width|height|--ava|--size|--av-size)\s*:\s*(\d+(?:\.\d+)?)px/g)].some(m => +m[1] >= 40))) strict.push(ava + ' (large)')
    if (strict.length && !n.up.some(e => seen.has(e))) {
      if (!hasImage(n)) { seen.add(n); out.push(`line ${n.line}: ${strict[0].startsWith('[') ? '' : '.'}${strict[0]} has no real photo – a video/player, call, person or photo slot needs the user's image (<img> with width/height, poster or background-image); if there is none, remove the slot and use a drawn graphic`) }
      continue
    }
    const named = n.cls.filter(c => NAMED.test(c))
    if (named.length && !n.down.length && !n.text && !BG.test(n.a.style || '') && !VOID.has(n.tag))
      out.push(`line ${n.line}: .${named[0]} is an empty picture box (grey box) – put the user's photo in it or remove it`)
  }
  const visible = body.replace(/<(pre|code)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
  for (const m of visible.matchAll(/lorem ipsum|dolor sit amet|placeholder (image|text|photo|video)|image placeholder|your (headline|text|title|image|logo) here|text goes here|jane doe|john doe/gi))
    out.push(`dummy text "${m[0]}"`)
  return out
}
const pages = pass.filter(a => /\.html?$/i.test(a) && existsSync(a))
let placeholderCount = 0
for (const p of pages) {
  const f = placeholderFindings(p)
  placeholderCount += f.length
  console.log(`\n=== placeholders (${p}) ===`)
  console.log(f.length ? f.map(x => '  ✗ placeholder: ' + x).join('\n') : '  ✓ no placeholders (every video, player, call, person and photo slot holds a real image)')
}

const script = join(here, 'check.sh')
let worst = placeholderCount ? 1 : 0
for (const m of modes) {
  console.log(`\n=== ${m === 'dunkel' ? 'dark' : 'light'} mode ===`)
  const r = spawnSync('zsh', [script, ...pass], { stdio: 'inherit', env: { ...process.env, MODUS: m } })
  const code = r.status ?? 2
  worst = code === 2 || worst === 2 ? 2 : Math.max(worst, code)
}
console.log(worst === 0 ? '\nAll modes: No findings' : worst === 1 ? '\nFindings above – fix them and run again.' : '\nThe check did not finish – see the error above.')
process.exit(worst)
