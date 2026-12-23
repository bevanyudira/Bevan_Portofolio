// Memotret gambar sertifikat dari halaman resminya memakai Edge/Chrome tanpa jendela.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Buffer } from 'node:buffer'
import process from 'node:process'

const BROWSERS = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]

// Elemen sertifikat di tiap situs, beserta tanda bahwa gambarnya sudah selesai digambar.
const SOURCES = {
  Dicoding: {
    selector: '#js-certificate-canvas',
    ready: `el.width > 300 && el.getContext('2d').getImageData(0, 0, el.width, el.height).data.some((v, i) => i % 4 === 0 && v < 200)`,
    scale: 2,
  },
  Codepolitan: { selector: '[class*="SectionCertificate_card"]', ready: 'true', scale: 1 },
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const waitFor = async (check, message) => {
  for (let i = 0; i < 60; i++) {
    const value = await check().catch(() => null)
    if (value) return value
    await sleep(500)
  }
  throw new Error(message)
}

export async function openCamera() {
  const exe = BROWSERS.find((path) => path && existsSync(path))
  if (!exe) throw new Error('Edge/Chrome tidak ditemukan (bisa diatur lewat BROWSER_PATH)')
  if (!globalThis.WebSocket) throw new Error('Butuh Node 22 atau lebih baru')

  const profile = mkdtempSync(join(tmpdir(), 'sertif-'))
  const browser = spawn(exe, [
    '--headless=new',
    '--no-first-run',
    '--hide-scrollbars',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    'about:blank',
  ])
  const portFile = join(profile, 'DevToolsActivePort')
  const port = await waitFor(
    async () => readFileSync(portFile, 'utf8').split('\n')[0],
    'Browser tidak merespons',
  )
  const page = await waitFor(
    async () =>
      (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'),
    'Tab browser tidak ditemukan',
  )
  const socket = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((resolve) => (socket.onopen = resolve))

  let id = 0
  const pending = new Map()
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data)
    pending.get(message.id)?.(message.result)
  }
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      pending.set(++id, resolve)
      socket.send(JSON.stringify({ id, method, params }))
    })
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result
      .value

  await send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  })

  return {
    async capture(issuer, url, file) {
      const { selector, ready, scale } = SOURCES[issuer]
      const find = `document.querySelector('${selector}')`
      await send('Page.navigate', { url })
      await waitFor(
        () => evaluate(`(() => { const el = ${find}; return !!el && ${ready} })()`),
        `Gambar sertifikat tidak muncul di ${url}`,
      )
      // Tunggu latar dan huruf selesai dimuat, lalu sembunyikan tombol melayang.
      await sleep(5000)
      const box = await evaluate(`(async () => {
        await document.fonts.ready
        for (const node of document.querySelectorAll('body *'))
          if (['fixed', 'sticky'].includes(getComputedStyle(node).position))
            node.style.visibility = 'hidden'
        const rect = ${find}.getBoundingClientRect()
        return { x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height }
      })()`)
      const { data } = await send('Page.captureScreenshot', {
        format: 'webp',
        quality: 85,
        captureBeyondViewport: true,
        clip: { ...box, scale },
      })
      mkdirSync(new URL('.', file), { recursive: true })
      writeFileSync(file, Buffer.from(data, 'base64'))
    },
    async close() {
      const exited = new Promise((resolve) => browser.once('exit', resolve))
      send('Browser.close')
      await Promise.race([exited, sleep(5000)])
      socket.close()
      browser.kill()
      // Windows kadang masih mengunci folder profil; biarkan saja, itu folder sementara.
      try {
        rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 })
      } catch {
        console.log(`  folder sementara belum bisa dihapus: ${profile}`)
      }
    },
  }
}
