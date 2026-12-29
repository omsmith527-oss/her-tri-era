import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Puts the script and styles inside the HTML, so the post maker is one file that works anywhere. */
const singleFile: Plugin = {
  name: 'single-file',
  enforce: 'post',
  generateBundle(_, bundle) {
    const files = Object.values(bundle)
    const html = files.find((file) => file.fileName === 'maker.html')
    if (html?.type !== 'asset') throw new Error('maker.html was not built')
    let page = String(html.source).replace(/<script type="module"[^>]*><\/script>|<link rel="stylesheet"[^>]*>/g, '')
    for (const file of files) {
      if (file === html) continue
      if (file.type === 'chunk') {
        const code = file.code.replaceAll('</script', '<\\/script')
        page = page.replace('</body>', () => `<script type="module">${code}</script></body>`)
      } else if (file.fileName.endsWith('.css')) {
        page = page.replace('</head>', () => `<style>${file.source}</style></head>`)
      } else throw new Error(`Not inlined: ${file.fileName}`)
      delete bundle[file.fileName]
    }
    html.source = page
  },
}

export default defineConfig({
  plugins: [react(), singleFile],
  publicDir: false,
  build: {
    outDir: 'dist-maker',
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    modulePreload: false,
    rolldownOptions: { input: 'maker.html' },
  },
})
