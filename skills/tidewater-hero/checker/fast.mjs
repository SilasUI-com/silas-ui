

import { writeFileSync } from 'node:fs'
const [PORT, START, JSONAUS, ...REST] = process.argv.slice(2)
const sleep = ms => new Promise(r => setTimeout(r, ms))
const url = p => 'file://' + p.split('/').map(encodeURIComponent).join('/')
let list
for (let i = 0; i < 80 && !list?.length; i++) { try { list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json() } catch {} if (!list?.length) await sleep(150) }
if (!list?.length) { console.log('ERROR: Chrome does not respond'); process.exit(2) }
const ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl)
await new Promise(r => ws.onopen = r)
let id = 0; const pend = {}
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id] } }
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result?.result?.value
await send('Page.enable')

await send('Emulation.setFocusEmulationEnabled', { enabled: true })
let rc = 0, mehrere = REST.length > 2
const jsons = []
for (let k = 0; k < REST.length; k += 2) {
  const huelle = REST[k], name = REST[k + 1], t0 = Date.now()
  await send('Page.navigate', { url: url(huelle) })
  let r = null
  while (Date.now() - t0 < 40000) {
    await sleep(150)
    r = await ev(`(() => { const o = document.getElementById('pruef-out'); if (!o || !o.getAttribute('data-fertig')) return null;
      const d = s => s ? new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))) : '';
      return { txt: d(o.getAttribute('data-b64')), json: d(o.getAttribute('data-json')), ms: o.getAttribute('data-ms'), n: +o.getAttribute('data-n'), f: +o.getAttribute('data-fehler') } })()`)
    if (r) break
  }
  if (mehrere) console.log(`== ${name}`)
  if (!r) { console.log('ERROR: no measurement received (time limit 40 s) – split the page, do not repeat'); rc = 2; continue }
  console.log(r.txt)
  console.log(`Check time ${((Date.now() - t0) / 1000).toFixed(1)} s, measurement ${r.ms || '?'} (fast: layout only, no M1–M7 motion)`)
  if (r.json) jsons.push({ seite: name, ...JSON.parse(r.json) })
  rc = Math.max(rc, r.f ? 2 : r.n ? 1 : 0)
}
await send('Page.navigate', { url: 'about:blank' })
if (mehrere) console.log(`Total ${(Date.now() / 1000 - +START).toFixed(1)} s for ${REST.length / 2} pages`)
if (JSONAUS) writeFileSync(JSONAUS, JSON.stringify(mehrere ? jsons : jsons[0] || {}))
ws.close()
process.exit(rc)
