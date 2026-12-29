// Saves every artboard as a PNG in exports/, at its exact size.
// Usage: npm run export [-- <artboard id> ...]
// Set CHROMIUM_PATH to use a particular browser; otherwise installed Chrome is used.
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 0 }, logLevel: 'error' })
await server.listen()
const base = server.resolvedUrls.local[0]
const { artboards } = await server.ssrLoadModule('/src/artboards/index.ts')

const wanted = process.argv.slice(2)
const unknown = wanted.filter((id) => !artboards.some((entry) => entry.id === id))
const selected = wanted.length ? artboards.filter((entry) => wanted.includes(entry.id)) : artboards

let browser
try {
  if (unknown.length) throw new Error(`Unknown artboard: ${unknown.join(', ')}`)
  const executablePath = process.env.CHROMIUM_PATH
  browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' })
  await mkdir('exports', { recursive: true })
  const page = await browser.newPage()
  for (const { id, width, height } of selected) {
    await page.setViewportSize({ width, height })
    await page.goto(`${base}?artboard=${id}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `exports/${id}.png` })
    console.log(`exports/${id}.png`)
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  await browser?.close()
  await server.close()
}
