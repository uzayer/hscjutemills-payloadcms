// Drives an isolated headless Chrome over CDP to report real horizontal overflow.
import { spawn } from 'node:child_process'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const [url, widthArg] = process.argv.slice(2)
const width = Number(widthArg)
const port = 9500 + (width % 300)
const profile = process.env.PROFILE

const chrome = spawn(CHROME, [
  '--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  `--user-data-dir=${profile}-${port}`, `--remote-debugging-port=${port}`,
  '--blink-settings=preferredColorScheme=1', `--window-size=${width},900`, 'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const listTargets = async () => {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`)
      const targets = await res.json()
      const page = targets.find((t) => t.type === 'page')
      if (page) return page
    } catch {}
    await sleep(250)
  }
  throw new Error('Chrome did not come up')
}

const page = await listTargets()
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))

let id = 0
const pending = new Map()
ws.onmessage = (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id) }
}
const send = (method, params = {}) =>
  new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })) })

await send('Page.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: true })
await send('Page.navigate', { url })
await sleep(4000)

const expression = `(() => {
  const doc = document.documentElement
  const vw = doc.clientWidth
  // An element wider than the viewport is only a bug if nothing above it scrolls.
  const inScroller = (el) => {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const ox = getComputedStyle(n).overflowX
      if (ox === 'auto' || ox === 'scroll' || ox === 'hidden') return true
    }
    return false
  }
  const offenders = []
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || inScroller(el)) continue
    if (r.right > vw + 1) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.getAttribute('class') || '').slice(0, 80),
        text: (el.textContent || '').trim().slice(0, 45),
        right: Math.round(r.right),
        width: Math.round(r.width),
      })
    }
  }
  const outermost = offenders.filter((o, i) =>
    !offenders.some((p, j) => j !== i && p.right >= o.right && p.width > o.width))
  // also report the widest tap targets that are too small
  const small = []
  for (const el of document.querySelectorAll('a, button')) {
    const r = el.getBoundingClientRect()
    if (r.width === 0) continue
    if (r.height < 32) small.push({ tag: el.tagName.toLowerCase(), h: Math.round(r.height), text: (el.textContent||'').trim().slice(0,32) })
  }
  return JSON.stringify({
    viewport: vw,
    scrollWidth: doc.scrollWidth,
    overflow: doc.scrollWidth - vw,
    offenders: outermost.slice(0, 6),
    smallTapTargets: small.slice(0, 8),
  }, null, 2)
})()`

const { result } = await send('Runtime.evaluate', { expression, returnByValue: true })
console.log(`\n=== ${url} @ ${width}px ===`)
console.log(result.result.value)
ws.close(); chrome.kill()
process.exit(0)
