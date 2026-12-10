#!/usr/bin/env node
// check.mjs – runs the Workflow checker on a page in light AND dark mode.
// Usage:  node checker/check.mjs [options] <path/to/page.html>
//   --mode light|dark      check only one mode (default: both)
//   --only "<selector|tN>" check only these sections, e.g. --only "#pricing" or --only "t7 t29"
//   --fast                 fast layout-only run, no motion rules; with --widths 1440,390 and --modes light,dark
//   --stress               also check with a stress brand (larger type and spacing)
// Needs: Google Chrome or Chromium, zsh and perl (macOS has them; on Linux: apt install zsh perl).
// Set CHROME=/path/to/chrome if Chrome is not found. Exit 0 = no findings, 1 = findings, 2 = error.
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
if (!args.length || args.includes('-h') || args.includes('--help')) {
  console.log('Usage: node checker/check.mjs [--mode light|dark] [--only "<selector|tN>"] [--fast [--widths 1440,390] [--modes light,dark]] [--stress] <page.html>')
  process.exit(args.length ? 0 : 2)
}

let modes = ['hell', 'dunkel']
const pass = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--mode') { const m = args[++i]; modes = m === 'dark' ? ['dunkel'] : m === 'light' ? ['hell'] : modes }
  else if (args[i].startsWith('--mode=')) { const m = args[i].slice(7); modes = m === 'dark' ? ['dunkel'] : m === 'light' ? ['hell'] : modes }
  else if (args[i] === '--modes' && !pass.includes('--fast') && !pass.includes('--schnell')) { const m = (args[++i] || '').split(','); modes = ['light', 'dark'].filter(x => m.includes(x)).map(x => x === 'dark' ? 'dunkel' : 'hell'); if (!modes.length) modes = ['hell', 'dunkel'] }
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

const script = join(here, 'check.sh')
let worst = 0
for (const m of modes) {
  console.log(`\n=== ${m === 'dunkel' ? 'dark' : 'light'} mode ===`)
  const r = spawnSync('zsh', [script, ...pass], { stdio: 'inherit', env: { ...process.env, MODUS: m } })
  const code = r.status ?? 2
  worst = code === 2 || worst === 2 ? 2 : Math.max(worst, code)
}
console.log(worst === 0 ? '\nAll modes: No findings' : worst === 1 ? '\nFindings above – fix them and run again.' : '\nThe check did not finish – see the error above.')
process.exit(worst)
