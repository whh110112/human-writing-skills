import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const studioDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(studioDir, '../..')
const entryJs = resolve(studioDir, 'src/app.js')
const stylesCss = resolve(studioDir, 'src/styles.css')
const outHtml = resolve(repoRoot, 'humanwriting/studio_app.html')

const bundled = await build({
  entryPoints: [entryJs],
  bundle: true,
  minify: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  write: false,
})

const jsCode = bundled.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const cssCode = readFileSync(stylesCss, 'utf8').replace(/<\/style/gi, '<\\/style')

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Human Writing Studio</title>
<style>${cssCode}</style>
</head>
<body>
<div id="app" class="studio-shell">
  <div class="card">Loading Human Writing Studio...</div>
</div>
<script>${jsCode}</script>
</body>
</html>
`

writeFileSync(outHtml, html, 'utf8')
console.log(`Built ${outHtml} (${Buffer.byteLength(html, 'utf8')} bytes)`)
