// Device-emulated screenshot over CDP. --window-size alone is not real emulation.
import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const [url, widthArg, heightArg, out, clickSel] = process.argv.slice(2)
const width = Number(widthArg), height = Number(heightArg)
const port = 9700 + (width % 200)
const profile = process.env.PROFILE

const chrome = spawn(CHROME, ['--headless', '--disable-gpu', '--no-first-run',
  '--no-default-browser-check', `--user-data-dir=${profile}-shot-${port}`,
  `--remote-debugging-port=${port}`, '--blink-settings=preferredColorScheme=1',
  '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let page
for (let i = 0; i < 60 && !page; i++) {
  try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page') } catch {}
  if (!page) await sleep(250)
}
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0; const pending = new Map()
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) } }
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) })

await send('Page.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true })
await send('Page.navigate', { url })
await sleep(4500)
if (clickSel) {
  await send('Runtime.evaluate', { expression: `document.querySelector(${JSON.stringify(clickSel)})?.click()` })
  await sleep(600)
}
const { result } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })
writeFileSync(out, Buffer.from(result.data, 'base64'))
console.log('wrote', out)
ws.close(); chrome.kill(); process.exit(0)
